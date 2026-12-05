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
import { extractInstruction } from './prompt.js'
import { checkDailyReport } from '../automation/lib/report-gate.js'
import { stats as dedupStats } from '../automation/lib/dedup.js'
import { buildCard, send as sendFeishu } from '../automation/lib/feishu.js'
import { createTaskStore } from '../automation/lib/task-store.js'
import { createTaskService } from '../automation/lib/task-service.js'
import { createLauncher } from '../automation/lib/subagent-orchestrator.js'
import { createRunner } from '../automation/lib/runner.js'
import { runTaskInNewSession } from '../automation/lib/session-runner.js'
import { normalizeRunStatus } from '../automation/lib/run-status.js'
import { notConfigured } from '../automation/lib/errors.js'
import { getRuntimeConfig } from '../config/index.js'
import { defaultPipelineRoot } from '../lib/paths.js'
import { nextFireAt } from '../automation/lib/schedule-calc.js'

import { readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  listReports,
  readReport,
  resolveReportPath,
  renderReportHtml,
  reportDigest,
  reportPeriod,
  readOperationLog,
  listLogFiles,
  readRunHistory,
  readWaveHistory,
  readSchedulerState,
  filterRuns,
  runCounts,
  runDetail,
  listTemplates,
  summarize,
  buildHeatmap,
  summarizeHeatmap,
  buildNotices,
  buildRunHealth,
  templateTiming,
  listMarkdownTemplates,
  compareTemplates,
  renderTemplateBody,
  unresolvedPlaceholders,
  describeTrigger,
  appendRun as appendRunRecord,
} from './data.js'

export const name = 'dti-daily-page'

/** Sidebar row id, shared with the browser half. */
export const PANEL_ID = 'dti-daily'

/** URL prefix the browser half fetches; drift = the page never loads (test pins both). */
export const PAGE_ROUTE = '/dti-page'

/** Resolved once: the same value feeds the schema default and the handler fallback. */
const DEFAULT_PIPELINE_ROOT = defaultPipelineRoot()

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
  const runTask = typeof options.runTask === 'function' ? options.runTask : undefined
  const listWorkspaces = typeof options.listWorkspaces === 'function' ? options.listWorkspaces : () => []
  const getWorkspaceTitle = typeof options.getWorkspaceTitle === 'function' ? options.getWorkspaceTitle : undefined
  const listModes = typeof options.listModes === 'function' ? options.listModes : async () => []
  const actorSessionId = options.actorSessionId
  const appendRun = options.appendRun || (() => {})
  const authorize = options.authorize
  const getSessionController = typeof options.getSessionController === 'function'
    ? options.getSessionController
    : () => undefined
  // Optional live scheduler snapshot (set by apply when the automation plugin's
  // scheduler is reachable on this ctx). Absent in tests and most headless
  // runs; /scheduler/status then reports the persisted file snapshot instead.
  const getSchedulerStatus = typeof options.getSchedulerStatus === 'function' ? options.getSchedulerStatus : undefined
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

  // The local task table is the single source of truth (S7). The host schedule
  // no longer gates service construction: a headless start still has tasks.
  let taskServicePromise
  const pageStore = createTaskStore({ root: pipelineRoot })
  const getTaskService = () => {
    if (taskServicePromise !== undefined) return taskServicePromise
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
          roles: row.roles,
          limits: undefined, notifications: undefined,
        })
      }
      return createTaskService({
        store: pageStore, definitions,
        defaultCwd: pipelineRoot, profileName: 'desktop', settings: {},
        runTask,
      })
    })()
    return taskServicePromise
  }

  /** Human-readable trigger, reusing the page's one formatter. */
  function triggerText(trigger) {
    const t = trigger && typeof trigger === 'object' ? trigger : {}
    const monthlyExpression = t.cadence === 'monthly'
      ? (String(t.time || '08:00').split(':').reverse().join(' ') + ' '
        + (t.dayOfMonth === 'last' ? '28' : String(t.dayOfMonth || 1)) + ' * *')
      : undefined
    return describeTrigger({
      kind: t.cadence === 'monthly' ? 'cron' : t.cadence,
      time: t.time,
      timeZone: t.timeZone,
      weekdays: t.weekdays,
      expression: monthlyExpression,
    }) || '—'
  }

  /** Convert the page's host timing union back into a DTI trigger. */
  function triggerFromTiming(timing, fallbackZone) {
    const t = timing && typeof timing === 'object' ? timing : undefined
    if (t === undefined) return undefined
    const zoneOf = block => String(block?.time_zone || fallbackZone || 'Asia/Shanghai')
    const hhmm = value => String(value || '').slice(0, 5)
    if (t.kind === 'weekly' && t.weekly) {
      return {
        cadence: 'weekly', time: hhmm(t.weekly.time), timeZone: zoneOf(t.weekly),
        weekdays: Array.isArray(t.weekly.weekdays) ? t.weekly.weekdays : [],
      }
    }
    if (t.kind === 'cron' && t.cron) {
      const parts = String(t.cron.expression || '').trim().split(/\s+/)
      const minute = Number(parts[0])
      const hour = Number(parts[1])
      const dom = parts[2]
      return {
        cadence: 'monthly',
        time: String(hour).padStart(2, '0') + ':' + String(minute).padStart(2, '0'),
        timeZone: zoneOf(t.cron),
        dayOfMonth: dom === '28' ? 'last' : Number(dom) || 1,
      }
    }
    if (t.kind === 'daily' && t.daily) return { cadence: 'daily', time: hhmm(t.daily.time), timeZone: zoneOf(t.daily) }
    if (t.kind === 'at' && t.at) return { cadence: 'daily', time: hhmm(t.at.time), timeZone: zoneOf(t.at) }
    return undefined
  }

  /** Resolve one local task into the row shape the page has always rendered. */
  function toPageTask(svc, model, workspaceTitle) {
    const next = nextFireAt(model.trigger, new Date())
    const status = model.state === 'active' ? 'active' : 'paused'
    return {
      id: model.id,
      title: model.title,
      status,
      enabled: status === 'active',
      running: false,
      lastDeliveryStatus: '',
      kind: model.trigger?.cadence || 'daily',
      trigger: triggerText(model.trigger),
      scheduledAt: next ? next.toISOString() : '',
      nextRunAt: next ? next.toISOString() : '',
      time: model.trigger?.time || '',
      weekdays: model.trigger?.weekdays || [],
      timeZone: model.trigger?.timeZone || '',
      lastDelivery: null,
      createdAt: model.createdAt,
      updatedAt: model.updatedAt,
      prompt: svc.promptFor(model),
      description: model.description,
      instruction: model.instruction,
      origin: model.origin,
      state: model.state,
      category: model.category,
      workspace: model.workspace || '',
      workspaceTitle: workspaceTitle || model.workspaceTitle || '',
      mode: model.mode || '',
      effectiveLimits: model.effectiveLimits,
      sourceBuiltinId: model.sourceBuiltinId,
      notifications: model.notifications,
    }
  }

  async function listPageTasks() {
    const svc = await getTaskService()
    const models = await svc.list()
    const runs = readRunHistory(runRoot, 500)
    const activeTaskIds = new Set(
      runs
        .filter(run => normalizeRunStatus(run.status) === 'running')
        .map(run => String(run.taskId || '')),
    )
    // Most recent run per task, used by the task list's "最近运行" column and
    // the detail "最近结果". readRunHistory is already sorted by startedAt desc
    // and deduped to the last line per runId, so the first hit wins.
    const lastRunByTask = new Map()
    for (const run of runs) {
      const id = String(run.taskId || '')
      if (id && !lastRunByTask.has(id)) lastRunByTask.set(id, run)
    }
    // A hibernated builtin is back to its template definition: it must vanish
    // from the task list, not linger as a paused task. The template catalog is
    // the place it reappears.
    const rows = []
    for (const model of models) {
      if (model.state === 'dormant') continue
      try {
        const lastRun = lastRunByTask.get(String(model.id))
        rows.push({
          ...toPageTask(
            svc,
            model,
            typeof getWorkspaceTitle === 'function' ? getWorkspaceTitle(model.workspace) : '',
          ),
          lastDelivery: lastRun
            ? { deliveredAt: lastRun.startedAt, status: String(lastRun.status) }
            : null,
          lastDeliveryStatus: lastRun ? String(lastRun.status) : '',
          running: activeTaskIds.has(String(model.id)),
        })
      } catch { /* one malformed task must not take down the whole home page */ }
    }
    return rows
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
        const all = listReports(reportRoot)
        const days = Number(url.searchParams.get('days')) || 0
        const offset = Math.max(0, Number(url.searchParams.get('offset')) || 0)
        const limit = Math.max(1, Math.min(120, Number(url.searchParams.get('limit')) || 20))
        let filtered = all
        if (days > 0) {
          // Weekly/monthly keys are not calendar dates; filter by real mtime
          // so every report kind obeys the same window.
          const cutoff = Date.now() - days * 86400000
          filtered = all.filter(report => {
            const at = Date.parse(report.createdAt)
            return Number.isFinite(at) ? at >= cutoff : String(report.date || '') >= new Date(cutoff).toISOString().slice(0, 10)
          })
        }
        const capped = filtered.slice(0, maxReports)
        const reports = capped.slice(offset, offset + limit)
        sendJson(res, 200, {
          reports, reportRoot, total: capped.length, offset, limit,
          hasMore: offset + reports.length < capped.length,
        })
        return
      }
      if (sub === '/report/html') {
        const date = url.searchParams.get('date') || ''
        const file = resolveReportPath(reportRoot, date)
        if (!file) {
          res.statusCode = 404
          res.setHeader('content-type', 'text/html; charset=utf-8')
          res.end('<!doctype html><meta charset="utf-8"><h1>报告不存在</h1>')
          return
        }
        // Prefer a sibling HTML produced by the writer (answer-me-with-html);
        // fall back to the plugin's own styled render so the board always has one.
        const htmlFile = file.replace(/\.md$/, '.html')
        let html
        if (existsSync(htmlFile)) {
          html = readFileSync(htmlFile, 'utf8')
        } else {
          const md = readFileSync(file, 'utf8')
          const digest = reportDigest(md)
          html = renderReportHtml({ title: digest.title, markdown: md, date: reportPeriod(date) || date })
        }
        res.statusCode = 200
        res.setHeader('content-type', 'text/html; charset=utf-8')
        res.end(html)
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
        // S7: the local task table is the list. No host carrier join remains.
        // A single unreadable row should degrade this tab, not the home page.
        let tasks = []
        let taskError = false
        try { tasks = await listPageTasks() } catch { taskError = true }
        sendJson(res, 200, { tasks, total: tasks.length, unavailable: taskError })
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
        // Counts ignore the state filter so every chip shows its own total.
        const counts = runCounts(all, { taskId, days })
        sendJson(res, 200, {
          runs, total: filtered.length, offset, limit, counts,
          hasMore: offset + runs.length < filtered.length,
        })
        return
      }
      // Wave detail for one run: `:id` is a runId, or a sessionId/taskId the run
      // log can resolve back to a runId. Always answers with a `waves` array
      // (empty when the run has no wave layer yet) so the page needs no null
      // check. Reads are GET; a POST here falls through to 404 like other reads.
      const wavesMatch = sub.match(/^\/runs\/([^/]+)\/waves\/?$/)
      if (wavesMatch && !isWrite) {
        let runKey = wavesMatch[1]
        try { runKey = decodeURIComponent(runKey) } catch { /* keep the raw segment on a bad escape */ }
        const waves = readWaveHistory(runRoot, runKey)
        sendJson(res, 200, { runId: runKey, waves, total: waves.length })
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
        // Run history now comes from the engine's own runs.jsonl: the host
        // delivery log is not part of the execution path anymore.
        const id = url.searchParams.get('id') || ''
        if (!id) { sendJson(res, 400, { error: 'invalid_request', reason: 'id is required' }); return }
        const limit = Math.max(1, Math.min(100, Number(url.searchParams.get('limit')) || 20))
        const items = readRunHistory(runRoot, 500)
          .filter(run => String(run.taskId || '') === id)
          .slice(0, limit)
        sendJson(res, 200, { items, total: items.length })
        return
      }
      if (sub === '/run/cancel' && isWrite) {
        // Cancellation is a write to a live session, not a run-record edit.
        const sessionController = (() => { try { return getSessionController() } catch { return undefined } })()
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
        const year = ['1', 'true', 'yes'].includes(String(url.searchParams.get('year') || ''))
        const months = Number(url.searchParams.get('months')) || 0
        const days = Number(url.searchParams.get('days')) || 28
        const taskId = url.searchParams.get('taskId') || ''
        // A full-year window can hold far more rows than the old 31-day strip;
        // read enough history that the year view is complete, not truncated.
        const runs = readRunHistory(runRoot, year || months > 0 ? 4000 : 500)
        const cells = buildHeatmap(runs, { year, months, days, taskId })
        const summary = summarizeHeatmap(cells)
        sendJson(res, 200, {
          cells, summary, year, months, days, taskId,
          range: cells.length > 0 ? { start: cells[0].date, end: cells[cells.length - 1].date } : null,
        })
        return
      }
      if (sub === '/scheduler/status' || sub === '/scheduler/status/') {
        // Read-only scheduler snapshot. Prefer a live scheduler.status() when one
        // is wired on this ctx; otherwise fall back to what the automation layer
        // persisted (runs/scheduler.json) plus the local task table. Either way
        // every field below is present so the page can render without null checks.
        const tasks = await listPageTasks()
        const persisted = readSchedulerState(runRoot)
        let live
        if (getSchedulerStatus) {
          try { live = getSchedulerStatus() } catch { live = undefined }
        }
        if (live && typeof live !== 'object') live = undefined
        const leases = Object.entries(persisted.leases).map(([taskId, lease]) => ({
          taskId,
          runId: String(lease?.runId ?? ''),
          startedAt: String(lease?.startedAt ?? ''),
        }))
        const activeTasks = tasks.filter(row => row.status === 'active')
        const upcoming = activeTasks.map(row => row.nextRunAt).filter(Boolean).sort()
        const finiteOr = value => (Number.isFinite(Number(value)) ? Number(value) : null)
        sendJson(res, 200, {
          ok: true,
          mode: live && typeof live.mode === 'string' ? live.mode : 'unknown',
          source: live ? 'live' : 'file',
          running: live && typeof live.running === 'boolean' ? live.running : null,
          ticking: live ? Boolean(live.ticking) : false,
          intervalMs: live ? finiteOr(live.intervalMs) : null,
          leaseMs: live ? finiteOr(live.leaseMs) : null,
          taskCount: tasks.length,
          activeCount: activeTasks.length,
          pausedCount: tasks.length - activeTasks.length,
          nextRunAt: upcoming[0] || '',
          lastFiredAt: persisted.lastFiredAt,
          leases,
          generatedAt: new Date().toISOString(),
        })
        return
      }
      if (sub === '/task/prompt' || sub === '/task/prompt/') {
        // Preview of what a run would actually send: the stored order plus the
        // runtime contract. Read-only, so the form can show both without the
        // contract ever being saved.
        const id = url.searchParams.get('id') || ''
        const svc = await getTaskService()
        const task = await svc.get(id)
        if (!task) { sendJson(res, 404, { error: 'task_not_found', id }); return }
        sendJson(res, 200, { id, instruction: task.instruction, assembled: svc.promptFor(task) })
        return
      }
      if (sub === '/notices' || sub === '/notices/') {
        const runs = readRunHistory(runRoot, 500)
        const tasks = await listPageTasks()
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
        const runtime = getRuntimeConfig()
        const webhook = options.feishuWebhook || runtime.feishuWebhook
        const payload = buildCard({
          title: String(options.feishuTitlePrefix || runtime.feishuTitlePrefix || '数字孪生情报') + ' · 连通性测试',
          body: '这是一条来自插件配置页的测试消息。收到即表示 webhook 可用。',
        })
        const verdict = await sendFeishu(webhook, payload, { config: runtime })
        if (verdict.ok) sendJson(res, 200, verdict)
        else sendJson(res, 400, {
          ...verdict,
          error: verdict.code,
          message: verdict.detail || '飞书测试推送失败',
        })
        return
      }
      if (sub === '/templates' || sub === '/templates/') {
        // A template is a task waiting to be added: once a task exists for it the
        // template leaves the list, and deleting that task puts it back. This is
        // what keeps the list from offering something the user already has.
        const all = listAllTemplates()
        const tasks = await listPageTasks()
        const taken = new Set()
        for (const item of tasks) {
          const marker = String(item.sourceBuiltinId || '')
          if (marker) taken.add(marker)
          // Titles carry the template name; tolerate the copy suffix and the
          // legacy [DTI] prefix from rows created before S7.
          const title = String(item.title || '').replace(/^\[DTI\]\s*/, '').replace(/（副本）$/, '')
          const hit = all.find(row => row.title === title)
          if (hit) taken.add(hit.id)
        }
        sendJson(res, 200, {
          templates: all.filter(row => !taken.has(row.id)),
          total: all.length,
          added: taken.size,
        })
        return
      }
      if (sub === '/workspaces' || sub === '/workspaces/') {
        let workspaces = []
        try { workspaces = listWorkspaces() } catch { workspaces = [] }
        sendJson(res, 200, { workspaces: Array.isArray(workspaces) ? workspaces : [] })
        return
      }
      if (sub === '/modes' || sub === '/modes/') {
        let modes = []
        try { modes = await listModes() } catch { modes = [] }
        sendJson(res, 200, { modes: Array.isArray(modes) ? modes : [] })
        return
      }
      if (sub === '/summary' || sub === '/summary/') {
        const days = Number(url.searchParams.get('days')) || 0
        let reports = listReports(reportRoot)
        let runs = readRunHistory(runRoot, maxRuns)
        if (days > 0) {
          // Same window rule as /reports: report files by mtime, runs by start.
          const cutoff = Date.now() - days * 86400000
          const isoCut = new Date(cutoff).toISOString().slice(0, 10)
          reports = reports.filter(report => {
            const at = Date.parse(report.createdAt)
            return Number.isFinite(at) ? at >= cutoff : String(report.date || '') >= isoCut
          })
          runs = runs.filter(run => {
            const at = Date.parse(run.startedAt)
            return Number.isFinite(at) ? at >= cutoff : false
          })
        }
        reports = reports.slice(0, maxReports)
        let tasks = []
        try { tasks = await listPageTasks() } catch { tasks = [] }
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
        const body = await readJsonBody(req)
        const id = String(body.id ?? '')
        if (!id) { sendJson(res, 400, { error: 'invalid_request', reason: 'id is required' }); return }
        const wire = {}
        if (typeof body.title === 'string') wire.title = body.title.trim()
        // The form only edits the order. The contract is rebuilt from the
        // stored fields on every read/run, so an edit cannot strip it.
        if (typeof body.prompt === 'string') wire.instruction = extractInstruction(body.prompt).trim()
        if (typeof body.description === 'string') wire.description = body.description
        if (typeof body.category === 'string') wire.category = body.category
        if (typeof body.workspace === 'string') wire.workspace = body.workspace.trim()
        if (typeof body.workspaceTitle === 'string') wire.workspaceTitle = body.workspaceTitle.trim()
        if (typeof body.mode === 'string') wire.mode = body.mode.trim()
        const trigger = triggerFromTiming(body.timing, body.timeZone)
          || (body.trigger && typeof body.trigger === 'object' ? body.trigger : undefined)
        if (trigger !== undefined) wire.trigger = trigger
        if (body.notifications && typeof body.notifications === 'object') wire.notifications = body.notifications
        if (body.limits && typeof body.limits === 'object') wire.limits = body.limits
        try {
          const result = await (await getTaskService()).patch(id, wire)
          sendJson(res, 200, { result })
        } catch (error) {
          const status = error?.code === 'NOT_FOUND' ? 404 : (error?.code === 'INVALID_INPUT' ? 400 : 422)
          sendJson(res, status, { error: error?.code || 'save_failed', message: String(error?.message ?? error) })
        }
        return
      }
      if (sub === '/task/create' && isWrite) {
        // Custom task creation from the "new task" modal. This is distinct from
        // template activation: the user typed the title and instruction.
        const body = await readJsonBody(req)
        try {
          const result = await (await getTaskService()).create({
            title: String(body.title ?? '').trim(),
            description: String(body.description ?? '').trim(),
            instruction: String(body.instruction ?? '').trim(),
            category: String(body.category ?? 'research'),
            workspace: String(body.workspace ?? '').trim(),
            workspaceTitle: String(body.workspaceTitle ?? '').trim(),
            mode: String(body.mode ?? '').trim(),
            trigger: body.trigger,
            notifications: body.notifications,
            limits: body.limits,
          })
          sendJson(res, 200, { task: result })
        } catch (error) {
          const status = error?.code === 'INVALID_INPUT' ? 400 : 422
          sendJson(res, status, { error: error?.code || 'create_failed', message: String(error?.message ?? error) })
        }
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
      if (sub === '/task/sync' && isWrite) {
        // Re-apply the current template to a builtin task, keeping its state.
        const svc = await getTaskService()
        if (svc === undefined) { sendJson(res, 503, { error: 'schedule_unavailable' }); return }
        const body = await readJsonBody(req)
        const id = String(body.id ?? '')
        if (!id) { sendJson(res, 400, { error: 'invalid_request', reason: 'id is required' }); return }
        try {
          const task = await svc.syncTemplate(id)
          sendJson(res, 200, { id: task.id, title: task.title, state: task.state })
        } catch (error) {
          sendJson(res, error?.code === 'NOT_FOUND' ? 404 : 422, { error: error?.code || 'sync_failed', message: String(error?.message ?? error) })
        }
        return
      }
      if (sub === '/task/action' && isWrite) {
        const body = await readJsonBody(req)
        const id = String(body.id ?? '')
        const action = String(body.action ?? '')
        if (!id || !action) { sendJson(res, 400, { error: 'invalid_request', reason: 'id and action are required' }); return }
        const svc = await getTaskService()
        try {
          if (action === 'run') {
            const result = await svc.run(id)
            sendJson(res, 200, { result })
            return
          }
          if (action === 'duplicate') {
            // Copy the stored task fields; only the title gets a suffix so the
            // copy is distinguishable. The duplicate starts paused.
            const source = await svc.get(id)
            if (!source) { sendJson(res, 404, { error: 'task_not_found', id }); return }
            const result = await svc.create({
              title: String(source.title || '').replace(/（副本）$/, '') + '（副本）',
              description: source.description,
              instruction: source.instruction,
              category: source.category,
              workspace: source.workspace,
              workspaceTitle: source.workspaceTitle,
              mode: source.mode,
              trigger: source.trigger,
              notifications: source.notifications,
              limits: source.limits,
            })
            const paused = await svc.setState(result.id, 'paused')
            sendJson(res, 200, { result: paused })
            return
          }
          if (action === 'pause' || action === 'resume') {
            const result = await svc.setState(id, action === 'resume' ? 'active' : 'paused')
            sendJson(res, 200, { result })
            return
          }
          if (action === 'delete') {
            const result = await svc.remove(id)
            sendJson(res, 200, { result })
            return
          }
          sendJson(res, 400, { error: 'unknown_action', action })
        } catch (error) {
          const status = error?.code === 'NOT_FOUND' ? 404
            : (error?.code === 'UPSTREAM' ? 503 : 422)
          sendJson(res, status, { error: error?.code || 'action_failed', message: String(error?.message ?? error) })
        }
        return
      }
      if (sub === '/task/from-template' && isWrite) {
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
        // The template card is an entry point, not a submit button. The detail
        // screen may override title/description/instruction/category/trigger;
        // keep the template body as the immutable execution context.
        const rawTitle = String(body.title ?? '').trim() || template.title

        // A markdown template carries a body with {{placeholders}}; render it
        // with the run's real values instead of shipping the raw placeholders.
        const now = Date.now()
        const vars = buildTemplateVars(template, now)
        // Two layers: the short order the user may edit, and the execution logic
        // the template owns. The logic rides as the background section, so
        // editing the order never destroys the procedure.
        const executionLogic = template.body
          ? renderTemplateBody(template.body, vars)
          : (template.prompt || '')
        const instruction = String(body.instruction ?? '').trim()
          || template.instruction
          || String(template.summary || template.title || '').trim()
        // The class follows the rule actually derived: a JSON weekly template
        // must not fall back to the daily guidance just because it has no
        // `cadence` field.
        const timingKind = timing.kind === 'cron' ? 'monthly' : timing.kind
        // `template.category` is a display label in markdown frontmatter, not
        // the DTI category code; the cadence is the only safe code source here.
        const category = String(body.category ?? '').trim() || template.cadence || timingKind || 'daily'
        const overrideTrigger = body.trigger && typeof body.trigger === 'object' ? body.trigger : undefined
        try {
          const svc = await getTaskService()
          const created = await svc.enableTemplate(templateId)
          const trigger = overrideTrigger || triggerFromTiming(timing, template.timeZone)
          const description = body.description !== undefined
            ? String(body.description).trim().slice(0, 500)
            : (template.summary ? String(template.summary).slice(0, 500) : '')
          const patched = await svc.patch(created.id, {
            title: rawTitle,
            instruction,
            category,
            ...(body.workspace !== undefined ? { workspace: String(body.workspace).trim() } : {}),
            ...(body.workspaceTitle !== undefined ? { workspaceTitle: String(body.workspaceTitle).trim() } : {}),
            ...(description ? { description } : {}),
            ...(trigger ? { trigger } : {}),
          })
          // Template body and revision are prompt context, not editable order:
          // they live outside the 500-char description and outside the order.
          await pageStore.patch(patched.id, row => ({
            ...row,
            context: executionLogic || undefined,
            templateVersion: Number(template.version) || 1,
          }))
          const result = await svc.get(patched.id)
          sendJson(res, 200, { result, templateId, unresolved: unresolvedPlaceholders(executionLogic || '') })
        } catch (error) {
          const status = error?.code === 'NOT_FOUND' ? 404 : 422
          sendJson(res, status, { error: error?.code || 'template_create_failed', message: String(error?.message ?? error) })
        }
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

/**
 * Execution seam for the page's "run now" action. Binds the live subagent
 * services lazily; when the host cannot supply them the action reports 503
 * rather than pretending a run started.
 */
function buildPageRunTask(ctx, pipelineRoot, explicitProvider) {
  return async task => {
    let sessionController
    try { sessionController = ctx.get('sessionController') } catch { sessionController = undefined }
    if (sessionController && typeof sessionController.create === 'function' && typeof sessionController.prompt === 'function') {
      return runTaskInNewSession(ctx, task, {
        runRoot: join(pipelineRoot, 'runs'),
        pipelineRoot,
        fallbackCwd: pipelineRoot,
        runtime: getRuntimeConfig(),
        trigger: 'manual',
        profileName: 'desktop',
      })
    }
    const templates = []
    for (const row of listTemplates(join(pipelineRoot, 'templates'))) templates.push(row)
    for (const row of listMarkdownTemplates(BUNDLED_TEMPLATE_DIR)) {
      if (!templates.some(existing => existing.id === row.id)) templates.push(row)
    }
    const template = templates.find(item => item.id === (task.sourceBuiltinId || task.id))
    const roles = Array.isArray(template?.roles) && template.roles.length > 0
      ? template.roles
      : [{ id: 'main', wave: 1 }]
    let subagents
    try { subagents = ctx.get('subagents') } catch { subagents = undefined }
    if (!subagents || typeof subagents.startActivation !== 'function') {
      throw notConfigured('ctx.subagents.startActivation is required for page-triggered runs')
    }
    let provider = explicitProvider
    const providers = subagents.providers
    if (!provider && providers instanceof Map && providers.size > 0) provider = [...providers.keys()][0]
    if (!provider && providers && typeof providers === 'object') provider = Object.keys(providers)[0]
    if (!provider) throw notConfigured('no subagent provider is registered')
    let agents
    try { agents = ctx.get('agents') } catch { agents = undefined }
    let parent
    if (typeof agents?.currentInitiator === 'function') {
      try { parent = agents.currentInitiator() } catch { parent = undefined }
    }
    if (parent === undefined && typeof agents?.list === 'function') {
      try { parent = agents.list()[0] } catch { parent = undefined }
    }
    if (parent === undefined) throw notConfigured('no initiating agent is available for a page-triggered run')
    const launcher = createLauncher({ subagents, provider, parent, cwd: pipelineRoot })
    const runner = createRunner({ launcher, runsRoot: join(pipelineRoot, 'runs'), ctx: { config: getRuntimeConfig() } })
    return runner({
      taskId: task.id,
      title: task.title,
      instruction: task.instruction,
      trigger: task.trigger,
      roles,
    })
  }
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
          runTask: buildPageRunTask(ctx, readSetting(settings, 'pipelineRoot', DEFAULT_PIPELINE_ROOT), readSetting(settings, 'subagentProvider', '')),
          getSessionController: () => {
            try { return ctx.get('sessionController') } catch { return undefined }
          },
          listModes: async () => {
            try {
              const registry = ctx.get('agentPresets')
              if (!registry || typeof registry.list !== 'function') return []
              return (await registry.list()).map(preset => ({
                id: String(preset.id || ''),
                title: String(preset.name || preset.id || ''),
                description: String(preset.description || ''),
              })).filter(preset => preset.id)
            } catch { return [] }
          },
          listWorkspaces: () => {
            try {
              const registry = ctx.get('workspaceRegistry')
              return registry && typeof registry.list === 'function'
                ? registry.list().map(workspace => ({ id: String(workspace.id), title: String(workspace.title || workspace.path || ''), path: String(workspace.path || '') }))
                : []
            } catch { return [] }
          },
          getWorkspaceTitle: id => {
            try {
              const registry = ctx.get('workspaceRegistry')
              const workspace = registry && typeof registry.get === 'function' ? registry.get(id) : undefined
              return workspace && workspace.title ? String(workspace.title) : ''
            } catch { return '' }
          },
          appendRun: row => appendRunRecord(join(readSetting(settings, 'pipelineRoot', DEFAULT_PIPELINE_ROOT), 'runs'), row),
          actorSessionId: readSetting(settings, 'actorSessionId', undefined),
          getSchedulerStatus: () => {
            try {
              const scheduler = ctx.dtiScheduler
              return scheduler && typeof scheduler.status === 'function' ? scheduler.status() : undefined
            } catch { return undefined }
          },
        }),
      }),
      'dti-daily-page: report data route',
    )
  })
  ctx.logger?.info?.('dti-daily-page: host route active at ' + PAGE_ROUTE)
}