/**
 * Host half of the Digital Twin Intel page bundle.
 *
 * Serves the page's data over the web server, mirroring the pattern CapGen uses
 * for its skill-doc route: register via `ctx.inject(['webServer'], ...)` rather
 * than probing `ctx.webServer`, because probing bets on mount order.
 *
 * The browser half lives in client.js and is declared through this package's
 * `dsh.client` field with `platform: 'web'`. Keeping the two apart matters: the
 * loader imports this entry in the Node process too, so a top-level `window`
 * reference fails the whole row with "window is not defined".
 */
import z from '@deepseek-ai/schemastery'
import { buildRunPrompt, extractInstruction } from './prompt.js'
import { checkDailyReport } from '../automation/lib/report-gate.js'
import { stats as dedupStats } from '../automation/lib/dedup.js'
import { buildCard, send as sendFeishu } from '../automation/lib/feishu.js'
import { createTaskStore } from '../automation/lib/task-store.js'
import { createTaskService } from '../automation/lib/task-service.js'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  listReports,
  readReport,
  readOperationLog,
  listLogFiles,
  filterDtiTasks,
  filterDtiTasksDetailed,
  readRunHistory,
  filterRuns,
  runDetail,
  listTemplates,
  summarize,
  buildHeatmap,
  buildNotices,
  buildRunHealth,
  templateTiming,
  listMarkdownTemplates,
  compareTemplates,
  renderTemplateBody,
  unresolvedPlaceholders,
  TASK_PREFIX,
  appendRun as appendRunRecord,
} from './data.js'

export const name = 'dti-daily-page'

/** Sidebar row id, shared with the browser half. */
export const PANEL_ID = 'dti-daily'

/** URL prefix the browser half fetches; drift = the page never loads (test pins both). */
export const PAGE_ROUTE = '/dti-page'

/** Resolved once: the same value feeds the schema default and the handler fallback. */
const DEFAULT_PIPELINE_ROOT = join(homedir(), '.dsh/automation/digital-twin-intel-pipeline')

/** Markdown templates shipped inside this package. */
export const BUNDLED_TEMPLATE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'automation', 'templates')

export const Config = z.object({
  pipelineRoot: z.string().default(DEFAULT_PIPELINE_ROOT).volatile(),
  scheduleFilter: z.string().default('[DTI] ').volatile(),
  maxReports: z.number().min(5).max(200).default(60).volatile(),
  maxRuns: z.number().min(5).max(500).default(40).volatile(),
  // One workspace has one bot, so the credential lives here and a task carries
  // only a boolean. `volatile` here is schemastery's stable-reference mode, not
  // a secrecy flag: the value is stored like any other field, so treat the
  // plugin config as secret-bearing.
  feishuWebhook: z.string().default('').volatile()
    .description('飞书机器人 webhook。留空则任务里的飞书开关无效。'),
  feishuTitlePrefix: z.string().default('数字孪生情报').volatile()
    .description('推送卡片标题前缀。'),
})

/** Read and parse a JSON body. Refuses oversized payloads before buffering them. */
const MAX_BODY_BYTES = 64 * 1024
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const declared = Number(req.headers?.['content-length'] ?? 0)
    if (declared > MAX_BODY_BYTES) {
      reject(Object.assign(new Error('body_too_large'), { status: 413 }))
      return
    }
    const chunks = []
    let size = 0
    req.on('data', chunk => {
      size += chunk.length
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('body_too_large'), { status: 413 }))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      if (chunks.length === 0) { resolve({}); return }
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))) }
      catch { reject(Object.assign(new Error('invalid_json'), { status: 400 })) }
    })
    req.on('error', error => reject(error))
  })
}

function sendJson(res, status, body) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(body))
}

/**
 * Authorizer: absent connection plane means no auth; a throwing or undefined
 * connection means reject. Fail closed — an authorizer that cannot answer must
 * not read as "no auth".
 */
function makeAuthorize(ctx) {
  return req => {
    let connection
    try {
      connection = ctx.get('connection')
    } catch {
      return 401
    }
    if (connection === undefined || connection === null) return undefined
    if (typeof connection.requestRejection !== 'function') return undefined
    return connection.requestRejection(req)
  }
}

export function createPageHandler(options) {
  const pipelineRoot = String(options.pipelineRoot || '')
  const maxReports = Number(options.maxReports) || 60
  const scheduleSource = options.schedule
  // Resolve per request: the schedule service mounts after this plugin, so a
  // value captured at apply() time is permanently undefined.
  const resolveSchedule = () => (typeof scheduleSource === 'function' ? scheduleSource() : scheduleSource)
  const actorSessionId = options.actorSessionId
  const appendRun = options.appendRun || (() => {})
  const authorize = options.authorize
  const reportRoot = join(pipelineRoot, 'reports')
  const logRoot = join(pipelineRoot, 'logs')
  const runRoot = join(pipelineRoot, 'runs')
  const templateRoot = join(pipelineRoot, 'templates')
  // The plugin ships richer markdown templates; the pipeline root may hold the
  // user's own JSON ones. Both are listed, markdown winning on id clash.
  const bundledTemplateRoot = options.bundledTemplateRoot || ''
  const maxRuns = Number(options.maxRuns) || 40
  // Values substituted into a template body at creation time.
  const buildTemplateVars = (template, now) => {
    const date = new Date(now)
    const pad = value => String(value).padStart(2, '0')
    const ymd = date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate())
    const week = ymd.slice(0, 4) + '-W' + String(Math.ceil((date.getDate() + 3) / 7)).padStart(2, '0')
    return {
      date: ymd,
      week,
      month: ymd.slice(0, 7),
      runId: ymd + '-' + pad(date.getHours()) + pad(date.getMinutes()),
      pipelineRoot,
      reportRoot: join(pipelineRoot, 'reports'),
    }
  }
  // Merge bundled markdown templates with the pipeline's own JSON ones.
  const listAllTemplates = () => {
    const seen = new Map()
    for (const row of listTemplates(templateRoot)) seen.set(row.id, row)
    if (bundledTemplateRoot) {
      for (const row of listMarkdownTemplates(bundledTemplateRoot)) seen.set(row.id, row)
    }
    return [...seen.values()].sort(compareTemplates)
  }

  // CapGen-style task service: sidecar model joined with the host carrier.
  // Built lazily because the schedule service mounts after this plugin.
  let taskServicePromise
  const pageStore = createTaskStore({ root: pipelineRoot })
  const getTaskService = () => {
    if (taskServicePromise !== undefined) return taskServicePromise
    const schedule = resolveSchedule()
    if (!schedule || typeof schedule.list !== 'function') return Promise.resolve(undefined)
    taskServicePromise = (async () => {
      const definitions = new Map()
      for (const row of listAllTemplates()) {
        definitions.set(row.id, {
          category: row.category || row.cadence || 'daily',
          title: row.title,
          description: row.summary || '',
          instruction: row.body ? renderTemplateBody(row.body, buildTemplateVars(row, Date.now())) : (row.prompt || row.summary || row.title),
          trigger: {
            cadence: row.cadence || 'daily', time: row.time || '08:00',
            timeZone: row.timeZone || 'Asia/Shanghai', weekdays: row.weekdays || [],
          },
          limits: undefined, notifications: undefined,
        })
      }
      return createTaskService({
        store: pageStore, schedule, definitions,
        defaultCwd: pipelineRoot, profileName: 'desktop', settings: {},
      })
    })()
    return taskServicePromise
  }

  return async function handler(req, res) {
    if (typeof authorize === 'function') {
      let rejection
      try {
        rejection = authorize(req)
      } catch {
        rejection = 401
      }
      if (rejection !== undefined && rejection !== null) {
        sendJson(res, rejection === 401 ? 401 : 403, { error: rejection === 401 ? 'unauthorized' : 'forbidden' })
        return
      }
    }
    // Reads are GET; every write is POST so a stale link cannot mutate state.
    if (req?.method !== 'GET' && req?.method !== 'POST') {
      sendJson(res, 405, { error: 'method_not_allowed' })
      return
    }
    const isWrite = req.method === 'POST'

    let url
    try {
      url = new URL(req.url ?? '/', 'http://localhost')
    } catch {
      sendJson(res, 400, { error: 'bad_request' })
      return
    }
    const sub = url.pathname.startsWith(PAGE_ROUTE) ? url.pathname.slice(PAGE_ROUTE.length) : url.pathname

    try {
      if (sub === '/reports' || sub === '/reports/') {
        const all = listReports(reportRoot).slice(0, maxReports)
        const days = Number(url.searchParams.get('days')) || 0
        const offset = Math.max(0, Number(url.searchParams.get('offset')) || 0)
        const limit = Math.max(1, Math.min(120, Number(url.searchParams.get('limit')) || 20))
        let filtered = all
        if (days > 0) {
          const cutoff = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10)
          filtered = all.filter(report => String(report.date || '') >= cutoff)
        }
        const reports = filtered.slice(offset, offset + limit)
        sendJson(res, 200, {
          reports, reportRoot, total: filtered.length, offset, limit,
          hasMore: offset + reports.length < filtered.length,
        })
        return
      }
      if (sub === '/report') {
        const date = url.searchParams.get('date') || ''
        const text = readReport(reportRoot, date)
        if (text === undefined) {
          sendJson(res, 404, { error: 'report_not_found', date })
          return
        }
        sendJson(res, 200, { date, markdown: text })
        return
      }
      if (sub === '/tasks' || sub === '/tasks/') {
        const schedule = resolveSchedule()
        if (!schedule || typeof schedule.list !== 'function') {
          sendJson(res, 200, { tasks: [], unavailable: 'schedule service not mounted' })
          return
        }
        const page = await schedule.list({})
        const rows = filterDtiTasksDetailed(page?.items)
        // Overlay the CapGen-style model fields (origin/state/category/limits)
        // when the sidecar knows the task; legacy carriers keep the plain row.
        const svc = await getTaskService().catch(() => undefined)
        if (svc !== undefined) {
          const models = await svc.list().catch(() => [])
          const byCarrier = new Map(models.map(model => [String(model.carrierId), model]))
          for (const row of rows) {
            const model = byCarrier.get(String(row.id))
            if (model === undefined) continue
            row.origin = model.origin
            row.state = model.state
            row.category = model.category
            row.effectiveLimits = model.effectiveLimits
            row.modelId = model.id
            row.instruction = extractInstruction(row.prompt || '')
          }
        }
        sendJson(res, 200, { tasks: rows, total: page?.total ?? rows.length })
        return
      }
      if (sub === '/runs' || sub === '/runs/') {
        const all = readRunHistory(runRoot, maxRuns)
        const taskId = url.searchParams.get('taskId') || ''
        const state = url.searchParams.get('state') || 'all'
        const days = Number(url.searchParams.get('days')) || 0
        const filtered = filterRuns(all, { taskId, state, days })
        // Cursor paging over an already-ordered list: offset is a position, not
        // a timestamp, so a new run arriving mid-scroll cannot shift the window.
        const offset = Math.max(0, Number(url.searchParams.get('offset')) || 0)
        const limit = Math.max(1, Math.min(200, Number(url.searchParams.get('limit')) || 40))
        const runs = filtered.slice(offset, offset + limit)
        sendJson(res, 200, {
          runs, total: filtered.length, offset, limit,
          hasMore: offset + runs.length < filtered.length,
        })
        return
      }
      if (sub === '/run/detail' || sub === '/run/detail/') {
        const key = url.searchParams.get('key') || ''
        if (!key) { sendJson(res, 400, { error: 'invalid_request', reason: 'key is required' }); return }
        const detail = runDetail(readRunHistory(runRoot, maxRuns), key)
        if (!detail) { sendJson(res, 404, { error: 'run_not_found', key }); return }
        sendJson(res, 200, { run: detail })
        return
      }
      if (sub === '/run/history' || sub === '/run/history/') {
        // Saved deliveries carry the prompt that was actually sent, which the
        // run log cannot reconstruct. The host owns this page; we only proxy it.
        const schedule = resolveSchedule()
        if (!schedule || typeof schedule.history !== 'function') {
          sendJson(res, 503, { error: 'history_unavailable' })
          return
        }
        const id = url.searchParams.get('id') || ''
        if (!id) { sendJson(res, 400, { error: 'invalid_request', reason: 'id is required' }); return }
        const limit = Math.max(1, Math.min(100, Number(url.searchParams.get('limit')) || 20))
        const before = url.searchParams.get('before') || undefined
        try {
          const page = await schedule.history(before ? { id, limit, before } : { id, limit })
          sendJson(res, 200, page)
        } catch (error) {
          sendJson(res, 422, { error: 'history_failed', message: String(error?.message ?? error) })
        }
        return
      }
      if (sub === '/run/cancel' && isWrite) {
        // Cancellation is a write to a live session, not a run-record edit.
        const sessionController = (() => { try { return ctx.get('sessionController') } catch { return undefined } })()
        if (!sessionController || typeof sessionController.cancel !== 'function') {
          sendJson(res, 503, { error: 'cancel_unavailable' })
          return
        }
        const body = await readJsonBody(req)
        const sessionId = String(body.sessionId ?? '')
        if (!sessionId) { sendJson(res, 400, { error: 'invalid_request', reason: 'sessionId is required' }); return }
        try {
          const result = sessionController.cancel({ sessionId })
          sendJson(res, 200, { ok: true, result })
        } catch (error) {
          sendJson(res, 422, { error: 'cancel_failed', message: String(error?.message ?? error) })
        }
        return
      }
      if (sub === '/heatmap' || sub === '/heatmap/') {
        const days = Number(url.searchParams.get('days')) || 28
        const taskId = url.searchParams.get('taskId') || ''
        const runs = readRunHistory(runRoot, 500)
        sendJson(res, 200, { cells: buildHeatmap(runs, { days, taskId }), days, taskId })
        return
      }
      if (sub === '/task/prompt' || sub === '/task/prompt/') {
        // Preview of what a run would actually send: the stored order plus the
        // runtime contract. Read-only, so the form can show both without the
        // contract ever being saved.
        const id = url.searchParams.get('id') || ''
        const schedule = resolveSchedule()
        if (!schedule || typeof schedule.list !== 'function') {
          sendJson(res, 503, { error: 'schedule_unavailable' })
          return
        }
        const page = await schedule.list({})
        const task = filterDtiTasksDetailed(page?.items).find(row => row.id === id)
        if (!task) { sendJson(res, 404, { error: 'task_not_found', id }); return }
        const instruction = extractInstruction(task.prompt)
        const assembled = buildRunPrompt({
          id: task.id,
          title: task.title,
          instruction,
          category: task.kind || 'daily',
          timeZone: task.timeZone,
          timeoutMinutes: 60,
        })
        sendJson(res, 200, { id, instruction, assembled })
        return
      }
      if (sub === '/notices' || sub === '/notices/') {
        const runs = readRunHistory(runRoot, 500)
        let tasks = []
        const schedule = resolveSchedule()
        if (schedule && typeof schedule.list === 'function') {
          try {
            const page = await schedule.list({})
            tasks = filterDtiTasksDetailed(page?.items)
          } catch {
            tasks = []
          }
        }
        sendJson(res, 200, { notices: buildNotices(runs, tasks) })
        return
      }
      if (sub === '/report/verify' || sub === '/report/verify/') {
        // Observable checks live here, not in the prompt: a report that fails
        // these is not accepted, whatever the run claimed.
        const date = url.searchParams.get('date') || ''
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
          sendJson(res, 400, { error: 'invalid_request', reason: 'date must be YYYY-MM-DD' })
          return
        }
        // readReport already owns the path rule and the missing-file case.
        const markdown = readReport(reportRoot, date)
        if (markdown === undefined) {
          sendJson(res, 404, { error: 'report_not_found', date })
          return
        }
        sendJson(res, 200, { date, ...checkDailyReport(markdown) })
        return
      }
      if (sub === '/task/notifications' && isWrite) {
        // The task detail page owns only these switches; the webhook itself stays
        // in plugin config, so this endpoint never accepts a URL.
        const svc = await getTaskService()
        if (svc === undefined) { sendJson(res, 503, { error: 'schedule_unavailable' }); return }
        const body = await readJsonBody(req)
        const id = String(body.id ?? '')
        if (!id) { sendJson(res, 400, { error: 'invalid_request', reason: 'id is required' }); return }
        const incoming = body.notifications
        if (incoming === null || typeof incoming !== 'object') {
          sendJson(res, 400, { error: 'invalid_request', reason: 'notifications must be an object' })
          return
        }
        // Only the four known switches, and only booleans: anything else would
        // let the page smuggle a delivery target into the task record.
        const allowed = ['inApp', 'onFailure', 'onSuccess', 'feishu']
        const next = {}
        for (const key of allowed) {
          if (typeof incoming[key] === 'boolean') next[key] = incoming[key]
        }
        if (Object.keys(next).length === 0) {
          sendJson(res, 400, { error: 'invalid_request', reason: 'no known switch supplied' })
          return
        }
        try {
          const resolved = await svc.patch(id, { notifications: next })
          sendJson(res, 200, { id, notifications: resolved.notifications })
        } catch (error) {
          sendJson(res, 400, { error: 'patch_failed', reason: error instanceof Error ? error.message : String(error) })
        }
        return
      }
      if (sub === '/dedup/stats' || sub === '/dedup/stats/') {
        // The store is the record; the page only reports its size so the user can
        // see cross-run dedup is actually accumulating.
        sendJson(res, 200, dedupStats(pipelineRoot))
        return
      }
      if (sub === '/feishu/test' && isWrite) {
        // A configured webhook must be provable before a task relies on it.
        const payload = buildCard({
          title: String(options.feishuTitlePrefix || '数字孪生情报') + ' · 连通性测试',
          body: '这是一条来自插件配置页的测试消息。收到即表示 webhook 可用。',
        })
        const verdict = await sendFeishu(options.feishuWebhook, payload)
        sendJson(res, verdict.ok ? 200 : 502, verdict)
        return
      }
      if (sub === '/templates' || sub === '/templates/') {
        // A template is a task waiting to be added: once a task exists for it the
        // template leaves the list, and deleting that task puts it back. This is
        // what keeps the list from offering something the user already has.
        const all = listAllTemplates()
        let taken = new Set()
        const schedule = resolveSchedule()
        if (schedule && typeof schedule.list === 'function') {
          try {
            const page = await schedule.list({})
            for (const item of (page?.items || [])) {
              const marker = String(item?.sourceBuiltinId || '')
              if (marker) taken.add(marker)
              // Titles carry the template id for tasks created before the
              // marker existed, so fall back to the title prefix.
              const title = String(item?.title || '')
              const match = title.match(/^\[DTI\]\s*(.+?)(?:（副本）)?$/)
              if (match) {
                const hit = all.find(row => row.title === match[1])
                if (hit) taken.add(hit.id)
              }
            }
          } catch {}
        }
        sendJson(res, 200, {
          templates: all.filter(row => !taken.has(row.id)),
          total: all.length,
          added: taken.size,
        })
        return
      }
      if (sub === '/summary' || sub === '/summary/') {
        const reports = listReports(reportRoot).slice(0, maxReports)
        const runs = readRunHistory(runRoot, maxRuns)
        let tasks = []
        const schedule = resolveSchedule()
        if (schedule && typeof schedule.list === 'function') {
          try {
            const page = await schedule.list({})
            tasks = filterDtiTasksDetailed(page?.items)
          } catch {
            tasks = []
          }
        }
        sendJson(res, 200, {
          ...summarize(reports, runs, tasks),
          // One aggregate so the board does not fan out to four endpoints.
          health: buildRunHealth(runs, tasks),
          cards: reports.slice(0, 12).map(report => ({
            date: report.date, title: report.title, items: report.items, bytes: report.bytes,
          })),
          notices: buildNotices(runs, tasks),
        })
        return
      }
      if (sub === '/logs' || sub === '/logs/') {
        const log = readOperationLog(logRoot)
        sendJson(res, 200, { entries: log.entries, files: listLogFiles(logRoot), bytes: log.bytes })
        return
      }
      // ── writes ──────────────────────────────────────────────────────────────
      // Every write re-resolves the schedule service: it mounts after this plugin.
      if (sub === '/task/save' && isWrite) {
        const schedule = resolveSchedule()
        if (!schedule || typeof schedule.edit !== 'function') {
          sendJson(res, 503, { error: 'schedule_unavailable' })
          return
        }
        const body = await readJsonBody(req)
        const id = String(body.id ?? '')
        if (!id) { sendJson(res, 400, { error: 'invalid_request', reason: 'id is required' }); return }
        const patch = {}
        if (typeof body.title === 'string') patch.title = body.title
        // The form only edits the order. The contract is rebuilt here so a user
        // edit can never strip or corrupt it.
        if (typeof body.prompt === 'string') {
          const instruction = extractInstruction(body.prompt)
          patch.prompt = buildRunPrompt({
            id: String(body.id || ''),
            title: typeof body.title === 'string' ? body.title : '',
            instruction,
            category: String(body.category || body.kind || 'daily'),
            timeZone: String(body.timeZone || ''),
            timeoutMinutes: 60,
          })
        }
        if (body.timing && typeof body.timing === 'object') patch.timing = body.timing
        const result = await schedule.edit({
          id,
          action: 'update',
          patch,
          ...(body.expectedUpdatedAt ? { expectedUpdatedAt: body.expectedUpdatedAt } : {}),
        }, actorSessionId)
        sendJson(res, 200, { result })
        return
      }
      if (sub === '/task/copy-by-template' && isWrite) {
        // Copy a built-in template straight into an editable custom task without
        // first enabling it (CapGen's "copy as my task" from the template list).
        const svc = await getTaskService()
        if (svc === undefined) { sendJson(res, 503, { error: 'schedule_unavailable' }); return }
        const body = await readJsonBody(req)
        const templateId = String(body.templateId ?? '')
        const now = Date.now()
        const template = listAllTemplates().find(row => row.id === templateId)
        if (template === undefined) { sendJson(res, 404, { error: 'template_not_found', templateId }); return }
        const vars = buildTemplateVars(template, now)
        // Two layers: the short order the user may edit, and the execution logic
        // the template owns. The logic rides in the contract's background
        // section, so editing the order never destroys the procedure.
        const executionLogic = template.body
          ? renderTemplateBody(template.body, vars)
          : (template.prompt || '')
        const instruction = template.instruction
          || String(template.summary || template.title || '').trim()
        try {
          const created = await svc.create({
            title: String(template.title || '').slice(0, 40) + '（副本）',
            description: template.summary || '',
            instruction,
            category: template.category || template.cadence || 'daily',
            trigger: {
              cadence: template.cadence || 'daily', time: template.time || '08:00',
              timeZone: template.timeZone || 'Asia/Shanghai', weekdays: template.weekdays || [],
            },
          })
          const paused = await svc.setState(created.id, 'paused')
          sendJson(res, 200, { id: paused.id, carrierId: paused.carrierId, title: paused.title, origin: paused.origin, state: paused.state })
        } catch (error) {
          sendJson(res, 422, { error: error?.code || 'copy_failed', message: String(error?.message ?? error) })
        }
        return
      }
      if (sub === '/task/copy' && isWrite) {
        // CapGen copy-as-mine: a builtin becomes an editable, paused custom task.
        const svc = await getTaskService()
        if (svc === undefined) { sendJson(res, 503, { error: 'schedule_unavailable' }); return }
        const body = await readJsonBody(req)
        const id = String(body.id ?? '')
        if (!id) { sendJson(res, 400, { error: 'invalid_request', reason: 'id is required' }); return }
        try {
          const copied = await svc.copy(id)
          sendJson(res, 200, { id: copied.id, carrierId: copied.carrierId, title: copied.title, origin: copied.origin, state: copied.state })
        } catch (error) {
          sendJson(res, error?.code === 'NOT_FOUND' ? 404 : 422, { error: error?.code || 'copy_failed', message: String(error?.message ?? error) })
        }
        return
      }
      if (sub === '/task/hibernate' && isWrite) {
        // Restore a builtin to its dormant definition, clearing overrides.
        const svc = await getTaskService()
        if (svc === undefined) { sendJson(res, 503, { error: 'schedule_unavailable' }); return }
        const body = await readJsonBody(req)
        const id = String(body.id ?? '')
        if (!id) { sendJson(res, 400, { error: 'invalid_request', reason: 'id is required' }); return }
        try {
          const task = await svc.hibernate(id)
          sendJson(res, 200, { id: task.id, title: task.title, state: task.state })
        } catch (error) {
          sendJson(res, error?.code === 'NOT_FOUND' ? 404 : 422, { error: error?.code || 'hibernate_failed', message: String(error?.message ?? error) })
        }
        return
      }
      if (sub === '/task/action' && isWrite) {
        const schedule = resolveSchedule()
        if (!schedule || typeof schedule.edit !== 'function') {
          sendJson(res, 503, { error: 'schedule_unavailable' })
          return
        }
        const body = await readJsonBody(req)
        const id = String(body.id ?? '')
        const action = String(body.action ?? '')
        if (!id || !action) { sendJson(res, 400, { error: 'invalid_request', reason: 'id and action are required' }); return }
        if (action === 'run') {
          if (typeof schedule.run !== 'function') { sendJson(res, 503, { error: 'run_unavailable' }); return }
          const result = await schedule.run({ id }, actorSessionId)
          sendJson(res, 200, { result })
          return
        }
        if (action === 'duplicate') {
          // Copy the carrier prompt and cadence verbatim; only the title gets a
          // suffix so the copy is distinguishable in the list.
          if (typeof schedule.list !== 'function' || typeof schedule.create !== 'function') {
            sendJson(res, 503, { error: 'schedule_unavailable' })
            return
          }
          const listed = await schedule.list({})
          const items = Array.isArray(listed?.items) ? listed.items : []
          const source = items.find(item => String(item?.id ?? '') === id)
          if (!source) { sendJson(res, 404, { error: 'schedule_not_found', id }); return }
          const baseTitle = String(source.title ?? '').replace(/^\[DTI\]\s*/, '').replace(/\s*（副本）$/, '')
          const result = await schedule.create({
            title: TASK_PREFIX + baseTitle + '（副本）',
            prompt: String(source.prompt ?? ''),
            timing: source.timing,
            target: { kind: 'new_once' },
          }, actorSessionId)
          sendJson(res, 200, { result })
          return
        }
        if (action === 'pause' || action === 'resume' || action === 'delete') {
          const edit = action === 'delete'
            ? { id, action: 'delete' }
            : { id, action: 'update', patch: { active: action === 'resume' } }
          const result = await schedule.edit(edit, actorSessionId)
          sendJson(res, 200, { result })
          return
        }
        sendJson(res, 400, { error: 'unknown_action', action })
        return
      }
      if (sub === '/task/create' && isWrite) {
        const schedule = resolveSchedule()
        if (!schedule || typeof schedule.create !== 'function') {
          sendJson(res, 503, { error: 'schedule_unavailable' })
          return
        }
        const body = await readJsonBody(req)
        const title = String(body.title ?? '').trim()
        const timing = body.timing
        if (!title || !timing) {
          sendJson(res, 400, { error: 'invalid_request', reason: 'title and timing are required' })
          return
        }
        const instruction = String(body.instruction ?? '').trim()
        const legacyPrompt = String(body.prompt ?? '').trim()
        if (!instruction && !legacyPrompt) {
          sendJson(res, 400, { error: 'invalid_request', reason: 'instruction is required' })
          return
        }
        // A custom task stores the same layered contract as a template task:
        // the instruction is the only executable order, everything else is
        // plugin-owned. Legacy callers that already send a full prompt pass through.
        const prompt = legacyPrompt && !body.instruction
          ? legacyPrompt
          : buildRunPrompt({
              title: title.startsWith(TASK_PREFIX) ? title : TASK_PREFIX + title,
              description: String(body.description ?? ''),
              instruction,
              category: String(body.category || 'research'),
              runId: String(Date.now()),
              trigger: 'scheduled',
              profileName: String(options.profileName || 'desktop'),
              now: Date.now(),
              timeZone: String(body.timeZone || 'Asia/Shanghai'),
              timeoutMinutes: 60,
              idleMinutes: 5,
            })
        const carrierTitle = title.startsWith(TASK_PREFIX) ? title : TASK_PREFIX + title
        const result = await schedule.create({ title: carrierTitle, prompt, timing, target: { kind: 'new_once' } }, actorSessionId)
        sendJson(res, 200, { result })
        return
      }
      if (sub === '/task/from-template' && isWrite) {
        const schedule = resolveSchedule()
        if (!schedule || typeof schedule.create !== 'function') {
          sendJson(res, 503, { error: 'schedule_unavailable' })
          return
        }
        const body = await readJsonBody(req)
        const templateId = String(body.templateId ?? '')
        if (!templateId || !/^[\w.-]+$/.test(templateId)) {
          sendJson(res, 400, { error: 'invalid_request', reason: 'templateId is required' })
          return
        }
        // Re-read the template on the host: the timing must come from the file
        // the service is actually scheduled against, not from the browser.
        const template = listAllTemplates().find(row => row.id === templateId)
        if (!template) { sendJson(res, 404, { error: 'template_not_found', templateId }); return }
        // A listed row already carries a resolved timing; re-deriving from the
        // row object would lose its cadence and silently fall back to daily.
        const timing = template.timing || templateTiming(template, template.timeZone)
        if (!timing) { sendJson(res, 422, { error: 'template_has_no_timing', templateId }); return }
        const rawTitle = String(body.title ?? '').trim() || template.title

        // A markdown template carries a body with {{placeholders}}; render it
        // with the run's real values instead of shipping the raw placeholders.
        const now = Date.now()
        const vars = buildTemplateVars(template, now)
        // Two layers: the short order the user may edit, and the execution logic
        // the template owns. The logic goes into the contract's background
        // section, so editing the order never loses the procedure.
        const executionLogic = template.body
          ? renderTemplateBody(template.body, vars)
          : (template.prompt || '')
        const instruction = template.instruction
          || String(template.summary || template.title || '').trim()

        // The host delivers the prompt verbatim and offers no hook, so the
        // plugin assembles the contract here. The UI only ever shows the order.
        const prompt = buildRunPrompt({
          id: templateId,
          templateVersion: template.version,
          title: rawTitle,
          description: template.summary,
          instruction,
          context: executionLogic,
          // JSON templates carry no cadence, so derive the class from the rule
          // that was actually built; otherwise a weekly task gets daily guidance.
          category: template.cadence || timing.kind || 'daily',
          runId: vars.runId,
          occurrence: vars.runId,
          trigger: 'scheduled',
          profileName: String(options.profileName || 'desktop'),
          now,
          timeZone: template.timeZone,
          timeoutMinutes: 60,
          idleMinutes: 5,
        })
        const result = await schedule.create({
          title: rawTitle.startsWith(TASK_PREFIX) ? rawTitle : TASK_PREFIX + rawTitle,
          prompt,
          timing,
          target: { kind: 'new_once' },
        }, actorSessionId)
        sendJson(res, 200, { result, templateId, unresolved: unresolvedPlaceholders(prompt) })
        return
      }
      if (sub === '/runs/append' && isWrite) {
        const body = await readJsonBody(req)
        appendRun(runRoot, body)
        sendJson(res, 200, { ok: true })
        return
      }

      if (sub === '/health' || sub === '/') {
        sendJson(res, 200, { ok: true, pipelineRoot, reportCount: listReports(reportRoot).length })
        return
      }
      sendJson(res, 404, { error: 'not_found', path: url.pathname })
    } catch (error) {
      // Body errors carry their own status (400 invalid_json, 413 too large);
      // anything else is an unexpected failure and stays a 500.
      const status = Number(error?.status) || 500
      const code = status === 500 ? 'read_failed' : (error?.message || 'bad_request')
      sendJson(res, status, { error: code, reason: error && error.message ? error.message : String(error) })
    }
  }
}

/** .volatile() fields resolve to a wrapper with get(); a bare read yields the wrapper itself. */
export function readSetting(settings, key, fallback) {
  const value = settings ? settings[key] : undefined
  const plain = value && typeof value.get === 'function' ? value.get() : value
  return plain === undefined || plain === null || plain === '' ? fallback : plain
}

export function apply(ctx, config) {
  const settings = config || {}
  const authorize = makeAuthorize(ctx)
  ctx.inject(['webServer'], webCtx => {
    webCtx.effect(
      () => webCtx.webServer.register({
        kind: 'prefix',
        path: PAGE_ROUTE,
        handler: createPageHandler({
          pipelineRoot: readSetting(settings, 'pipelineRoot', DEFAULT_PIPELINE_ROOT),
          maxReports: readSetting(settings, 'maxReports', 60),
          bundledTemplateRoot: BUNDLED_TEMPLATE_DIR,
          profileName: readSetting(settings, 'profileName', 'desktop'),
          authorize,
          schedule: () => { try { return ctx.get('schedule') } catch { return undefined } },
          appendRun: row => appendRunRecord(join(readSetting(settings, 'pipelineRoot', DEFAULT_PIPELINE_ROOT), 'runs'), row),
          actorSessionId: readSetting(settings, 'actorSessionId', undefined),
        }),
      }),
      'dti-daily-page: report data route',
    )
  })
  ctx.logger?.info?.('dti-daily-page: host route active at ' + PAGE_ROUTE)
}