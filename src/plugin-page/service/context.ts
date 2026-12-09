/**
 * PageContext: everything the route services may touch, assembled once by
 * `createPageHandler`. Services receive this object instead of importing the
 * host plugin context, so they stay testable with a plain object.
 */
import { join } from 'node:path'
import type { IncomingMessage } from 'node:http'

import { createTaskStore, type TaskStore } from '../../automation/lib/task-store.js'
import { taskSettingsFromRuntime } from '../../config/index.js'
import { createTaskService, type TaskService } from '../../automation/lib/task-service.js'
import { normalizeRunStatus } from '../../automation/lib/run-status.js'
import { nextFireAt } from '../../automation/lib/schedule-calc.js'
import type { ResolvedTask, TaskTrigger } from '../../automation/lib/task-model.js'
import { openInDefaultBrowser } from '../open-path.js'
import {
  compareTemplates,
  describeTrigger,
  listMarkdownTemplates,
  listTemplates,
  listReports,
  appendRun as appendRunRecord,
  readRunHistory,
  type ReportRow,
  type TemplateRow,
} from '../server/index.js'

/** A page task row: the shape the Tasks tab has always rendered. */
export interface PageTaskRow {
  id: string
  title: string
  status: 'active' | 'paused'
  enabled: boolean
  running: boolean
  lastDeliveryStatus: string
  kind: string
  trigger: string
  scheduledAt: string
  nextRunAt: string
  time: string
  weekdays: number[]
  dayOfMonth: number | 'last' | undefined
  timeZone: string
  lastDelivery: { deliveredAt: string; status: string } | null
  createdAt: string
  updatedAt: string
  description: string
  instruction: string
  origin: string
  state: string
  category: string
  workspace: string
  workspaceTitle: string
  mode: string
  effectiveLimits: unknown
  sourceBuiltinId: string | undefined
  notifications: unknown
}

/** Minimal session-controller surface used by the cancel route. */
export interface SessionControllerLike {
  cancel?: (input: { sessionId: string }) => unknown
}

/** Result of the page authorizer: 401/403/undefined. */
export type AuthorizeFn = (req: IncomingMessage) => number | undefined

/** Options accepted by `createPageHandler`; unknown keys are ignored (legacy callers). */
export interface PageHandlerOptions {
  /** Workspace whose reports/runs/logs the page reads. */
  workspaceRoot?: unknown
  /** The host's `tasks` table (storage domain); shared with the automation plane. */
  taskTable?: unknown
  /** Awaited before the first table read, so an async domain open is visible. */
  taskReady?: unknown
  /** The host's `reports` index table; absent means the page scans instead. */
  reportTable?: unknown
  /** The host's `runs` table; absent means a directory of JSONL (tests). */
  runRoot?: unknown
  /** A `tasks.json` from an older build, imported once when the table is empty. */
  legacyTaskFile?: unknown
  bundledTemplateRoot?: unknown
  runTask?: (task: ResolvedTask) => unknown
  listWorkspaces?: () => unknown
  getWorkspaceTitle?: (id: string) => unknown
  listModes?: () => Promise<unknown> | unknown
  appendRun?: (row: unknown) => void
  authorize?: AuthorizeFn
  /** Open one host file in its default application; tests inject a stub. */
  openPath?: (filePath: string) => Promise<void> | void
  getSessionController?: () => SessionControllerLike | undefined
  getSchedulerStatus?: () => unknown
  [key: string]: unknown
}

/** One dispatched request; `body()` is lazy so read-only routes never buffer. */
export interface PageRequest {
  readonly method: 'GET' | 'POST'
  readonly url: URL
  readonly params: Readonly<Record<string, string>>
  body(): Promise<Record<string, unknown>>
  json(status: number, body: unknown): void
  html(status: number, body: string): void
}

export type PageHandler = (request: PageRequest) => Promise<void> | void
export type PageHandlers = Record<string, PageHandler>

/** The shared dependency slice every service factory receives. */
export interface PageContext {
  /**
   * The workspace the page reads run artifacts from. Reports, runs and logs are
   * workspace-owned, so this is one workspace, not a plugin-wide root.
   */
  readonly workspaceRoot: string
  readonly reportRoot: string
  /**
   * Every workspace that may own reports, derived from the task table.
   *
   * A run writes into its own workspace, so the board has to look across all of
   * them; a single directory no longer describes where reports live.
   */
  reportRoots(): Promise<string[]>
  /** Refresh the report index in the storage domain from the workspaces. */
  syncReportIndex(): Promise<void>
  /** The report index rows, newest first. */
  reportIndex(): Promise<ReportRow[]>
  /** Every workspace that may own run records, derived from the task table. */
  runRoots(): Promise<string[]>
  readonly logRoot: string
  readonly runRoot: string
  readonly templateRoot: string
  readonly bundledTemplateRoot: string
  readonly runScanLimit: number
  readonly profileName: string
  readonly taskStore: TaskStore
  getTaskService(): Promise<TaskService>
  listPageTasks(): Promise<PageTaskRow[]>
  /** Dormant builtin rows for the template catalog, task-shaped. */
  listPageTemplates(): Promise<PageTaskRow[]>
  listAllTemplates(): TemplateRow[]
  triggerFromTiming(timing: unknown, fallbackZone?: string): TaskTrigger | undefined
  listWorkspaces(): unknown[]
  getWorkspaceTitle(id: string): string
  listModes(): Promise<unknown[]>
  getSessionController(): SessionControllerLike | undefined
  /** Hand one rendered report file to the OS default browser. */
  openPath(filePath: string): Promise<void> | void
  getSchedulerStatus?(): unknown
  getDefaultSchedule?(): { daily: string; weekly: string }
  readonly defaultSchedule: { daily: string; weekly: string }
  appendRun(row: unknown): void
}

/** Human-readable trigger, reusing the page's one formatter. */
function triggerText(trigger: unknown): string {
  const t = trigger && typeof trigger === 'object' ? (trigger as Record<string, unknown>) : {}
  // "Last day" has no cron spelling, so writing 28 into the expression and
  // letting the formatter read it back would print a concrete 28th. Say it
  // directly instead.
  if (t.cadence === 'monthly' && t.dayOfMonth === 'last') {
    const time = String(t.time || '08:00').slice(0, 5)
    const zone = t.timeZone ? ' · ' + String(t.timeZone) : ''
    return '每月月末 ' + time + zone
  }
  const monthlyExpression = t.cadence === 'monthly'
    ? (String(t.time || '08:00').split(':').reverse().join(' ') + ' '
      + String(t.dayOfMonth || 1) + ' * *')
    : undefined
  return describeTrigger({
    kind: t.cadence === 'monthly' ? 'cron' : t.cadence,
    time: t.time,
    timeZone: t.timeZone,
    weekdays: t.weekdays,
    expression: monthlyExpression,
  }) || '—'
}

/** Convert the page's host timing union back into a DDI trigger. */
function convertTriggerFromTiming(timing: unknown, fallbackZone?: string): TaskTrigger | undefined {
  const t = timing && typeof timing === 'object' ? (timing as Record<string, unknown>) : undefined
  if (t === undefined) return undefined
  const blockOf = (value: unknown): Record<string, unknown> => (value && typeof value === 'object' ? value as Record<string, unknown> : {})
  const zoneOf = (block: Record<string, unknown>): string => String(block.time_zone || fallbackZone || 'Asia/Shanghai')
  const hhmm = (value: unknown): string => String(value || '').slice(0, 5)
  const weekly = blockOf(t.weekly)
  if (t.kind === 'weekly' && t.weekly) {
    return {
      cadence: 'weekly',
      time: hhmm(weekly.time),
      timeZone: zoneOf(weekly),
      weekdays: Array.isArray(weekly.weekdays) ? weekly.weekdays as number[] : [],
    }
  }
  const cron = blockOf(t.cron)
  if (t.kind === 'cron' && t.cron) {
    const parts = String(cron.expression || '').trim().split(/\s+/)
    const minute = Number(parts[0])
    const hour = Number(parts[1])
    const dom = parts[2]
    return {
      cadence: 'monthly',
      time: String(hour).padStart(2, '0') + ':' + String(minute).padStart(2, '0'),
      timeZone: zoneOf(cron),
      dayOfMonth: Number(dom) || 1,
    }
  }
  const daily = blockOf(t.daily)
  if (t.kind === 'daily' && t.daily) return { cadence: 'daily', time: hhmm(daily.time), timeZone: zoneOf(daily) }
  const at = blockOf(t.at)
  if (t.kind === 'at' && t.at) return { cadence: 'daily', time: hhmm(at.time), timeZone: zoneOf(at) }
  return undefined
}

/** Resolve one local task into the row shape the page has always rendered. */
function toPageTask(svc: TaskService, model: ResolvedTask, workspaceTitle: string): Omit<PageTaskRow, 'lastDelivery' | 'lastDeliveryStatus'> {
  const next = nextFireAt(model.trigger, new Date())
  const status = model.state === 'active' ? 'active' : 'paused'
  return {
    id: model.id,
    title: model.title,
    status,
    enabled: status === 'active',
    running: false,
    kind: model.trigger?.cadence || 'daily',
    trigger: triggerText(model.trigger),
    scheduledAt: next ? next.toISOString() : '',
    nextRunAt: next ? next.toISOString() : '',
    time: model.trigger?.time || '',
    weekdays: model.trigger?.weekdays || [],
    dayOfMonth: model.trigger?.dayOfMonth,
    timeZone: model.trigger?.timeZone || '',
    createdAt: model.createdAt,
    updatedAt: model.updatedAt,
    description: model.description,
    // The stored order may sit on any of these fields depending on how the
    // task was created; the assembled prompt is no longer shipped with the row.
    instruction: (model.instruction
      || String((model as unknown as Record<string, unknown>).prompt || '')
      || String((model as unknown as Record<string, unknown>).summary || '')
      || model.title || ''),
    origin: model.origin,
    state: model.state,
    category: model.category,
    workspace: model.workspace || '',
    workspaceTitle: workspaceTitle || model.workspaceTitle || '',
    mode: model.mode || 'dsh-dti-intel',
    effectiveLimits: model.effectiveLimits,
    sourceBuiltinId: model.sourceBuiltinId,
    notifications: model.notifications,
  }
}

/** An isolated task table for callers that injected none (tests, minimal hosts). */
function memoryTaskTable(): {
  get(key: string): unknown
  put(key: string, value: unknown): Promise<void>
  delete(key: string): Promise<void>
  entries(): IterableIterator<[string, unknown]>
} {
  const rows = new Map<string, unknown>()
  return {
    get: key => rows.get(key),
    put: async (key, value) => { rows.set(key, value) },
    delete: async key => { rows.delete(key) },
    entries: () => rows.entries(),
  }
}

/** Assemble the page context once; services never re-derive these paths. */
export function createPageContext(options: PageHandlerOptions): PageContext {
  const workspaceRoot = String(options.workspaceRoot || '')
  // Scan bound, not a page size: the Runs list pages by cursor, so the read
  // must be able to reach past the first page. CapGen reads 2 000 rows for the
  // same reason. A 40-row scan made "load more" unreachable — page one was the
  // whole history.
  const runScanLimit = 2000
  const profileName = String(options.profileName || 'desktop')
  const defaultSchedule = typeof options.getDefaultSchedule === 'function'
    ? options.getDefaultSchedule()
    : { daily: '08:00', weekly: 'MON 09:00' }
  const reportRoot = join(workspaceRoot, 'reports')
  const logRoot = join(workspaceRoot, 'logs')
  // Run records are persistent data and live in the storage domain; `runRoot`
  // is that table (a test fixture may still pass a directory).
  const runRoot = (options.runRoot as never) ?? join(workspaceRoot, 'runs')
  const templateRoot = join(workspaceRoot, 'templates')
  const bundledTemplateRoot = String(options.bundledTemplateRoot || '')
  const listWorkspaces = typeof options.listWorkspaces === 'function' ? options.listWorkspaces : () => []
  const getWorkspaceTitleOption = typeof options.getWorkspaceTitle === 'function' ? options.getWorkspaceTitle : undefined
  const listModesOption = typeof options.listModes === 'function' ? options.listModes : async () => []
  const appendRunOption = typeof options.appendRun === 'function'
    ? options.appendRun
    : (row: unknown): void => { appendRunRecord(runRoot, row) }
  const getSessionController = typeof options.getSessionController === 'function'
    ? options.getSessionController
    : () => undefined
  const openPathOption = typeof options.openPath === 'function'
    ? options.openPath
    : openInDefaultBrowser

  // Merge bundled markdown templates with the pipeline's own JSON ones.
  const listAllTemplates = (): TemplateRow[] => {
    const seen = new Map<string, TemplateRow>()
    for (const row of listTemplates(templateRoot)) seen.set(row.id, row)
    if (bundledTemplateRoot) {
      for (const row of listMarkdownTemplates(bundledTemplateRoot)) seen.set(row.id, row)
    }
    return [...seen.values()].sort(compareTemplates)
  }

  /**
   * Distinct workspace paths that may hold reports.
   *
   * The default workspace is always included so a fresh install still shows the
   * reports an older build left behind in it; task workspaces are added by id
   * and by path, because a row may carry either.
   */
  async function workspaceRoots(): Promise<string[]> {
    const roots = new Set<string>()
    if (reportRoot) roots.add(reportRoot)
    const known = new Map<string, string>()
    for (const row of listWorkspaces() as Array<Record<string, unknown>>) {
      if (row && row.id !== undefined) known.set(String(row.id), String(row.path || ''))
    }
    try {
      const tasks = await (await getTaskService()).list()
      for (const task of tasks) {
        const wanted = String(task.workspace || '')
        const byId = wanted ? known.get(wanted) : ''
        if (byId) { roots.add(byId); continue }
        if (wanted && wanted.startsWith('/')) roots.add(wanted)
      }
    } catch { /* a read failure must not empty the page */ }
    return [...roots]
  }

  async function runRoots(): Promise<string[]> {
    return (await workspaceRoots()).map(root => join(root, 'runs'))
  }

  const reportTable = options.reportTable as
    | { get(key: string): unknown; put(key: string, value: unknown): Promise<void>; entries(): IterableIterator<[string, unknown]> }
    | undefined

  /**
   * Rebuild the report index from every workspace that owns reports.
   *
   * A report body is produced by the run's agent inside its own workspace; the
   * index row records where it is and what it says, so the board can list it
   * without scanning a filesystem on every request.
   */
  async function syncReportIndex(): Promise<void> {
    if (reportTable === undefined) return
    if (typeof options.taskReady === 'function') await (options.taskReady as () => Promise<void>)()
    const roots = await reportRoots()
    for (const root of roots) {
      for (const row of listReports(join(root, 'reports'))) {
        const existing = reportTable.get(row.key) as Record<string, unknown> | undefined
        // Only rewrite when the body changed; the index is read far more often
        // than it is written.
        if (existing !== undefined && existing.createdAt === row.createdAt && existing.bytes === row.bytes) continue
        await reportTable.put(row.key, {
          key: row.key,
          date: row.date,
          title: row.title,
          summary: row.summary,
          category: row.category,
          createdAt: row.createdAt,
          bytes: row.bytes,
          workspacePath: root,
          file: row.file,
        })
      }
    }
  }

  /** Index rows, newest first. Falls back to a live scan when no table is bound. */
  async function reportIndex(): Promise<ReportRow[]> {
    if (reportTable === undefined) {
      // `reportRoots()` answers workspace roots; each one's reports live in its
      // own `reports/` subdirectory.
      const rows: ReportRow[] = []
      for (const root of await reportRoots()) {
        // Carry the owning workspace on the row: the opener needs it to find
        // the body again, and a scan result otherwise has no way back.
        for (const row of listReports(join(root, 'reports'))) rows.push({ ...row, workspacePath: root })
      }
      return rows.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
    }
    await syncReportIndex()
    const indexed = [...reportTable.entries()]
      .map(([, value]) => (value && typeof value === 'object' ? value as ReportRow : undefined))
      .filter((row): row is ReportRow => row !== undefined)
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
    if (indexed.length > 0) return indexed
    // An index that has never been populated (first boot after upgrade, or a
    // host whose domain is read-only) still has to show the reports the
    // workspaces already hold.
    const scanned: ReportRow[] = []
    for (const root of await reportRoots()) {
      for (const row of listReports(join(root, 'reports'))) scanned.push({ ...row, workspacePath: root })
    }
    return scanned.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
  }

  async function reportRoots(): Promise<string[]> {
    // Workspace roots, not report directories: each workspace owns `reports/`.
    const roots = new Set<string>()
    if (workspaceRoot) roots.add(workspaceRoot)
    const known = new Map<string, string>()
    for (const row of listWorkspaces() as Array<Record<string, unknown>>) {
      if (row && row.id !== undefined) known.set(String(row.id), String(row.path || ''))
    }
    try {
      const tasks = await (await getTaskService()).list()
      for (const task of tasks) {
        const wanted = String(task.workspace || '')
        const byId = wanted ? known.get(wanted) : ''
        if (byId) { if (byId) roots.add(byId); continue }
        if (wanted && wanted.startsWith('/')) roots.add(wanted)
      }
    } catch { /* a read failure must not empty the board */ }
    return [...roots]
  }

  // The local task table is the single source of truth (S7).
  let taskServicePromise: Promise<TaskService> | undefined
  // The task table is host-owned data, shared with the automation plane: one
  // domain, so the page and the scheduler can never disagree about it. A caller
  // that injected no table (a test fixture, a minimal host) gets an isolated
  // in-memory table rather than reaching into the live one.
  // Warm the domain open at construction: the first request would otherwise
  // read run records before the async open settled and answer an empty list.
  if (typeof options.taskReady === 'function') void (options.taskReady as () => Promise<void>)().catch(() => {})
  const fallbackTable = memoryTaskTable()
  const taskStore = createTaskStore({
    table: () => ((options.taskTable as never) ?? fallbackTable),
    ready: typeof options.taskReady === 'function' ? options.taskReady as () => Promise<void> : undefined,
    // A workspace-local `tasks.json` is the per-workspace upgrade source; an
    // explicit option wins so a caller can point at the old fixed root.
    legacyFile: options.legacyTaskFile ?? (workspaceRoot ? join(workspaceRoot, 'tasks.json') : undefined),
  })
  const getTaskService = (): Promise<TaskService> => {
    if (taskServicePromise !== undefined) return taskServicePromise
    taskServicePromise = (async () => {
      // One-time upgrade: a workspace that still holds an old `tasks.json` gets
      // its rows imported before the first read. Idempotent, so a restart is safe.
      await taskStore.importLegacy()
      const definitions = new Map<string, unknown>()
      for (const row of listAllTemplates()) {
        const meta = row as TemplateRow & { roles?: unknown }
        definitions.set(row.id, {
          // The shipped revision, so a task can tell its definition is stale.
          version: Number.isFinite(Number(row.version)) ? Number(row.version) : 1,
          category: row.category || row.cadence || 'daily',
          title: row.title,
          description: row.summary || '',
          // The instruction is the authored order, never the rendered body.
          // The body carries {{date}}/{{runId}}; baking it here showed a template
          // a run prompt with today's date and a run id.
          instruction: row.instruction || row.prompt || row.summary || row.title,
          // The plugin-owned scaffolding lives on the definition, not copied
          // into every task: prompt-builder renders its placeholders per run,
          // and a template fix reaches every task that never edited it.
          ...(row.body && String(row.body).trim() ? { context: String(row.body).trim() } : {}),
          ...(row.output && String(row.output).trim() ? { output: String(row.output).trim() } : {}),
          trigger: {
            cadence: row.cadence || 'daily',
            time: row.time || (row.cadence === 'weekly'
              ? (String(defaultSchedule.weekly).split(' ').pop() || '09:00')
              : defaultSchedule.daily),
            timeZone: row.timeZone || 'Asia/Shanghai',
            weekdays: row.weekdays || [],
            // A monthly definition without its day silently fires on the 1st.
            ...(row.cadence === 'monthly' && row.dayOfMonth !== undefined ? { dayOfMonth: row.dayOfMonth } : {}),
          },
          roles: meta.roles,
          limits: undefined,
          notifications: undefined,
        })
      }
      return createTaskService({
        store: taskStore,
        definitions,
        profileName: 'desktop',
        settings: taskSettingsFromRuntime(),
        runTask: options.runTask,
      })
    })()
    return taskServicePromise
  }

  const listPageTasks = async (): Promise<PageTaskRow[]> => {
    const svc = await getTaskService()
    const models = await svc.list()
    const runs = readRunHistory(runRoot, 500)
    const activeTaskIds = new Set(
      runs
        .filter(run => normalizeRunStatus(run.status) === 'running')
        .map(run => String(run.taskId || '')),
    )
    // Most recent run per task; readRunHistory is already sorted and deduped.
    const lastRunByTask = new Map<string, (typeof runs)[number]>()
    for (const run of runs) {
      const id = String(run.taskId || '')
      if (id && !lastRunByTask.has(id)) lastRunByTask.set(id, run)
    }
    const rows: PageTaskRow[] = []
    for (const model of models) {
      if (model.state === 'dormant') continue
      try {
        const lastRun = lastRunByTask.get(String(model.id))
        const workspaceTitle = getWorkspaceTitleOption !== undefined ? String(getWorkspaceTitleOption(model.workspace) || '') : ''
        rows.push({
          ...toPageTask(svc, model, workspaceTitle),
          lastDelivery: lastRun ? { deliveredAt: lastRun.startedAt, status: String(lastRun.status) } : null,
          lastDeliveryStatus: lastRun ? String(lastRun.status) : '',
          running: activeTaskIds.has(String(model.id)),
        })
      } catch {
        /* one malformed task must not take down the whole home page */
      }
    }
    return rows
  }

  /**
   * The template catalog is the dormant slice of the same task table. Rows are
   * resolved exactly like live tasks, so the one detail view renders them too.
   */
  const listPageTemplates = async (): Promise<PageTaskRow[]> => {
    const svc = await getTaskService()
    const models = await svc.listTemplates()
    return models.map(model => ({
      ...toPageTask(svc, model, ''),
      lastDelivery: null,
      lastDeliveryStatus: '',
      running: false,
    }))
  }

  return {
    workspaceRoot,
    reportRoot,
    reportRoots,
    syncReportIndex,
    reportIndex,
    runRoots,
    logRoot,
    runRoot,
    templateRoot,
    bundledTemplateRoot,
    runScanLimit,
    profileName,
    defaultSchedule,
    taskStore,
    getTaskService,
    listPageTasks,
    listPageTemplates,
    listAllTemplates,
    triggerFromTiming: convertTriggerFromTiming,
    listWorkspaces: (): unknown[] => {
      let workspaces: unknown = []
      try { workspaces = listWorkspaces() } catch { workspaces = [] }
      return Array.isArray(workspaces) ? workspaces : []
    },
    getWorkspaceTitle: (id: string): string => {
      if (getWorkspaceTitleOption === undefined) return ''
      try { return String(getWorkspaceTitleOption(id) || '') } catch { return '' }
    },
    listModes: async (): Promise<unknown[]> => {
      let modes: unknown = []
      try { modes = await listModesOption() } catch { modes = [] }
      return Array.isArray(modes) ? modes : []
    },
    getSessionController,
    openPath: (filePath: string) => openPathOption(filePath),
    ...(typeof options.getSchedulerStatus === 'function' ? { getSchedulerStatus: options.getSchedulerStatus } : {}),
    appendRun: (row: unknown): void => { appendRunOption(row) },
  }
}
