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
import { buildRunPrompt } from './prompt.js'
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
  listTemplates,
  summarize,
  buildHeatmap,
  buildNotices,
  templateTiming,
  listMarkdownTemplates,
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
    return [...seen.values()]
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
        sendJson(res, 200, { reports: listReports(reportRoot).slice(0, maxReports), reportRoot })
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
        sendJson(res, 200, { tasks: filterDtiTasksDetailed(page?.items), total: page?.total ?? 0 })
        return
      }
      if (sub === '/runs' || sub === '/runs/') {
        const runs = readRunHistory(runRoot, maxRuns)
        const taskId = url.searchParams.get('taskId') || ''
        const filtered = taskId ? runs.filter(run => run.taskId === taskId) : runs
        sendJson(res, 200, { runs: filtered, total: filtered.length })
        return
      }
      if (sub === '/heatmap' || sub === '/heatmap/') {
        const days = Number(url.searchParams.get('days')) || 28
        const taskId = url.searchParams.get('taskId') || ''
        const runs = readRunHistory(runRoot, 500)
        sendJson(res, 200, { cells: buildHeatmap(runs, { days, taskId }), days, taskId })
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
      if (sub === '/templates' || sub === '/templates/') {
        sendJson(res, 200, { templates: listAllTemplates() })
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
        sendJson(res, 200, summarize(reports, runs, tasks))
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
        if (typeof body.prompt === 'string') patch.prompt = body.prompt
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
        const prompt = String(body.prompt ?? '').trim()
        const timing = body.timing
        if (!title || !prompt || !timing) {
          sendJson(res, 400, { error: 'invalid_request', reason: 'title, prompt and timing are required' })
          return
        }
        const result = await schedule.create({ title, prompt, timing, target: { kind: 'new_once' } }, actorSessionId)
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
        const instruction = template.body
          ? renderTemplateBody(template.body, vars)
          : (template.prompt || template.summary || template.title)

        // The order is wrapped in the same layered contract CapGen's runner
        // uses, so the unattended run knows its deadline and output shape.
        const prompt = buildRunPrompt({
          id: templateId,
          title: rawTitle,
          description: template.summary,
          instruction,
          // JSON templates carry no cadence, so derive the class from the rule
          // that was actually built; otherwise a weekly task gets daily guidance.
          category: template.cadence || timing.kind || 'daily',
          runId: vars.runId,
          now,
          timeZone: template.timeZone,
          timeoutMinutes: 60,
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