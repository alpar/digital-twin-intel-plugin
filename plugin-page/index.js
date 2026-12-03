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
import { homedir } from 'node:os'
import { join } from 'node:path'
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
} from './data.js'

export const name = 'dti-daily-page'

/** Sidebar row id, shared with the browser half. */
export const PANEL_ID = 'dti-daily'

/** URL prefix the browser half fetches; drift = the page never loads (test pins both). */
export const PAGE_ROUTE = '/dti-page'

/** Resolved once: the same value feeds the schema default and the handler fallback. */
const DEFAULT_PIPELINE_ROOT = join(homedir(), '.dsh/automation/digital-twin-intel-pipeline')

export const Config = z.object({
  pipelineRoot: z.string().default(DEFAULT_PIPELINE_ROOT).volatile(),
  scheduleFilter: z.string().default('[DTI] ').volatile(),
  maxReports: z.number().min(5).max(200).default(60).volatile(),
  maxRuns: z.number().min(5).max(500).default(40).volatile(),
})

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
  const authorize = options.authorize
  const reportRoot = join(pipelineRoot, 'reports')
  const logRoot = join(pipelineRoot, 'logs')
  const runRoot = join(pipelineRoot, 'runs')
  const templateRoot = join(pipelineRoot, 'templates')
  const maxRuns = Number(options.maxRuns) || 40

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
    if (req?.method !== 'GET') {
      sendJson(res, 405, { error: 'method_not_allowed' })
      return
    }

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
      if (sub === '/templates' || sub === '/templates/') {
        sendJson(res, 200, { templates: listTemplates(templateRoot) })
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
      if (sub === '/health' || sub === '/') {
        sendJson(res, 200, { ok: true, pipelineRoot, reportCount: listReports(reportRoot).length })
        return
      }
      sendJson(res, 404, { error: 'not_found', path: url.pathname })
    } catch (error) {
      sendJson(res, 500, { error: 'read_failed', reason: error && error.message ? error.message : String(error) })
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
          authorize,
          schedule: () => { try { return ctx.get('schedule') } catch { return undefined } },
        }),
      }),
      'dti-daily-page: report data route',
    )
  })
  ctx.logger?.info?.('dti-daily-page: host route active at ' + PAGE_ROUTE)
}
