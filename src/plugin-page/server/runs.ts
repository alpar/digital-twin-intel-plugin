/**
 * Runs tab data: run state normalization, history/wave/scheduler reads,
 * heatmap and health/notice aggregates.
 *
 * Everything derives from records on disk; missing or torn files read as an
 * empty result so the status endpoint is always answerable.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { normalizeRunStatus, type RunStatus } from '../../automation/lib/run-status.js'

/** Human labels for the canonical run states (CapGen seven-state parity). */
export const RUN_STATE_LABELS: Readonly<Record<string, string>> = {
  queued: 'queued', starting: 'starting', running: 'running',
  succeeded: 'succeeded', failed: 'failed', canceled: 'canceled',
  timed_out: 'timed_out', blocked_requires_user: 'needs_user',
  unknown_after_restart: 'unknown', skipped_overlap: 'skipped',
  missed: 'missed', unknown: 'unknown',
}

export interface RunState {
  status: RunStatus
  label: string
}

/** One run row as written by the runner. Fields stay unknown until normalized. */
export interface RunLike {
  [key: string]: unknown
  runId?: unknown
  taskId?: unknown
  title?: unknown
  status?: unknown
  startedAt?: unknown
  finishedAt?: unknown
  durationMs?: unknown
  steps?: unknown
  toolCalls?: unknown
  errorCount?: unknown
  trigger?: unknown
  sessionId?: unknown
  message?: unknown
  errors?: unknown
  waves?: unknown
  roles?: unknown
  runtime?: unknown
  delivery?: unknown
}

export type CanonRun = RunLike & { status: RunStatus }

export interface RunError {
  severity: string
  message: string
  code: string
}

export interface RunRow {
  runId: string
  taskId: string
  title: string
  status: string
  startedAt: string
  finishedAt: string
  durationMs: number
  steps: number
  toolCalls: number
  errorCount: number
  trigger: string
  sessionId: string
  message: string
  errors: RunError[]
  waves: unknown[]
  roles: unknown[]
  runtime: unknown
  delivery?: unknown
}

export interface RunFilterOptions {
  state?: unknown
  days?: unknown
  taskId?: unknown
  now?: unknown
}

export interface RunCounts {
  all: number
  active: number
  succeeded: number
  failed: number
}

export interface WaveRow {
  [key: string]: unknown
  runId: string
  wave: number
  status: string
  roles: unknown[]
}

export interface SchedulerState {
  lastFiredAt: Record<string, unknown>
  leases: Record<string, unknown>
}

export interface SummaryReport {
  date?: string
  items?: number
}

export interface SummaryTask {
  enabled?: boolean
}

export interface RunSummary {
  reportCount: number
  latestReport: string
  latestReportItems: number
  taskCount: number
  enabledTasks: number
  runCount: number
  todayRuns: number
  successCount: number
  failureCount: number
  totalErrors: number
}

export interface HeatmapOptions {
  today?: unknown
  year?: unknown
  months?: unknown
  days?: unknown
  taskId?: unknown
}

export interface HeatmapCell {
  date: string
  weekday: number
  future: boolean
  total: number
  success: number
  failed: number
  errors: number
}

export interface HeatmapTotals {
  total: number
  success: number
  failed: number
  errors: number
}

export interface HealthTask {
  id?: unknown
  title?: unknown
  status?: unknown
  nextRunAt?: unknown
}

export interface RunHealthIssue {
  taskId: string
  title: string
  status: string
  startedAt: string
  errorCount: number
}

export interface RunHealthNextRun {
  id: string
  title: string
  nextRunAt: string
}

export interface RunHealth {
  counts: Record<string, number>
  recentIssues: RunHealthIssue[]
  nextRuns: RunHealthNextRun[]
  total: number
  active: number
}

export interface Notice {
  level: 'error' | 'warn' | 'info'
  kind: string
  taskId: string
  title: string
  detail: string
}

/** Map a stored run to its canonical state plus a stable UI label. */
export function runStateOf(run: unknown): RunState {
  const status = normalizeRunStatus((run as RunLike | null | undefined)?.status)
  return { status, label: RUN_STATE_LABELS[status] ?? 'unknown' }
}

/** Canonicalize status on incoming run rows so aliases never split a bucket. */
function canonRuns(runs: unknown): CanonRun[] {
  const rows = (Array.isArray(runs) ? runs : []) as unknown[]
  return rows.map(run => ({
    ...(run as RunLike),
    status: normalizeRunStatus((run as RunLike | null | undefined)?.status),
  }))
}

/** Filter runs by canonical state and trigger window (days back from `now`). */
export function filterRuns(runs: unknown, options: RunFilterOptions = {}): CanonRun[] {
  const state = String(options.state || 'all')
  // days=0 means "all time"; only clamp when a positive window was requested.
  const requestedDays = Number(options.days) || 0
  const days = requestedDays > 0 ? Math.max(1, Math.min(120, requestedDays)) : 0
  const taskId = String(options.taskId || '')
  const now = options.now ? new Date(options.now as string | number | Date) : new Date()
  const cutoff = days > 0 ? now.getTime() - days * 86400000 : -Infinity
  return canonRuns(runs).filter(run => {
    if (taskId && String(run.taskId || '') !== taskId) return false
    const { status } = runStateOf(run)
    if (state !== 'all' && status !== state) return false
    const at = Date.parse(run.startedAt as string)
    if (days > 0 && Number.isFinite(at) && at < cutoff) return false
    return true
  })
}

/**
 * Per-state counts over a task/day window, for the Runs page filter chips.
 * State is the normalized canonical state, so aliases never split a bucket.
 */
export function runCounts(runs: unknown, options: RunFilterOptions = {}): RunCounts {
  const requestedDays = Number(options.days) || 0
  const days = requestedDays > 0 ? Math.max(1, Math.min(120, requestedDays)) : 0
  const taskId = String(options.taskId || '')
  const now = options.now ? new Date(options.now as string | number | Date) : new Date()
  const cutoff = days > 0 ? now.getTime() - days * 86400000 : -Infinity
  const counts: RunCounts = { all: 0, active: 0, succeeded: 0, failed: 0 }
  for (const run of canonRuns(runs)) {
    if (taskId && String(run.taskId || '') !== taskId) continue
    const at = Date.parse(run.startedAt as string)
    if (days > 0 && Number.isFinite(at) && at < cutoff) continue
    const { status } = runStateOf(run)
    counts.all += 1
    if (['queued', 'starting', 'running'].includes(status)) counts.active += 1
    else if (status === 'succeeded') counts.succeeded += 1
    else if (['failed', 'timed_out', 'canceled', 'blocked_requires_user', 'unknown_after_restart'].includes(status)) counts.failed += 1
  }
  return counts
}

/** Detail projection for one run: every stored field, normalized once. */
export function runDetail(runs: unknown, key: unknown): CanonRun | undefined {
  const rows = canonRuns(runs)
  return rows.find(run => String(run.sessionId || '') === key || String(run.taskId || '') === key)
}

/**
 * Run history is append-only JSONL under the pipeline root: one line per
 * finished run. Malformed lines are skipped rather than failing the page.
 */
export function readRunHistory(runRoot: string, limit = 40): RunRow[] {
  const full = join(runRoot, 'runs.jsonl')
  if (!existsSync(full)) return []
  let text = ''
  try {
    text = readFileSync(full, 'utf8')
  } catch {
    return []
  }
  // Same runId may appear several times: the store is append-only, so status
  // transitions (queued -> running -> terminal) each add a line for one run.
  // Keep only the LAST line per runId — that is the newest state — while rows
  // without a runId (legacy/manual) each keep their own slot and are never
  // collapsed together.
  const byRun = new Map<string, RunRow>()
  let lineNo = 0
  for (const line of text.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed) continue
    lineNo += 1
    let parsed: unknown
    try {
      parsed = JSON.parse(trimmed)
    } catch {
      continue
    }
    if (!parsed || typeof parsed !== 'object') continue
    const row = normalizeRun(parsed as RunLike)
    const key = row.runId ? 'run:' + row.runId : 'line:' + lineNo
    byRun.set(key, row)
  }
  const rows = [...byRun.values()]
  // Sort on the timestamp, not on file order: the writer is append-only today,
  // but a backfill or a manual edit would silently invert the list.
  rows.sort((a, b) => (a.startedAt < b.startedAt ? 1 : a.startedAt > b.startedAt ? -1 : 0))
  return rows.slice(0, Math.max(1, Number(limit) || 40))
}

function normalizeRun(row: RunLike): RunRow {
  return {
    runId: String(row.runId ?? ''),
    taskId: String(row.taskId ?? ''),
    title: String(row.title ?? ''),
    // Keep the raw status here — callers may rely on the original value. The
    // dashboard/heatmap/alerts normalize aliases at their entry (canonRuns), so
    // success/passed/succeeded still land in one bucket without rewriting storage.
    status: String(row.status ?? 'unknown'),
    startedAt: String(row.startedAt ?? ''),
    finishedAt: String(row.finishedAt ?? ''),
    durationMs: Number(row.durationMs ?? 0),
    steps: Number(row.steps ?? 0),
    toolCalls: Number(row.toolCalls ?? 0),
    errorCount: Number(row.errorCount ?? 0),
    trigger: String(row.trigger ?? ''),
    sessionId: String(row.sessionId ?? ''),
    message: String(row.message ?? ''),
    // Per-error detail (severity + message + code) the runner captures, so the
    // Runs page can expand a run into an error list instead of one summary line.
    errors: Array.isArray(row.errors)
      ? (row.errors as unknown[]).map(item => {
          const error = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>
          return {
            severity: String(error.severity || 'error'),
            message: String(error.message || ''),
            code: String(error.code || ''),
          }
        }).filter(item => item.message.length > 0)
      : [],
    // The runner records these richer fields; keep them for the expanded view
    // instead of throwing away useful execution facts in normalization.
    waves: Array.isArray(row.waves) ? row.waves as unknown[] : [],
    roles: Array.isArray(row.roles) ? row.roles as unknown[] : [],
    runtime: row.runtime && typeof row.runtime === 'object' ? row.runtime : {},
    delivery: row.delivery && typeof row.delivery === 'object' ? row.delivery : undefined,
  }
}

/**
 * Wave-level history for one run. The engine records each wave as a line in
 * <runRoot>/<runId>/waves.jsonl (append-only). The page only needs a read path
 * here; the runner owns the writes (see automation/lib/run-record.js).
 *
 * `runKey` may be a runId (the directory name), or a sessionId/taskId that
 * runs.jsonl can resolve back to a runId — the route does not force the caller
 * to know which. Missing, torn or traversal-shaped inputs read as an empty list
 * so the page degrades instead of throwing. Rows come back in wave order, which
 * is the order the runner executes them in.
 */
export function readWaveHistory(runRoot: string, runKey: unknown): WaveRow[] {
  const key = String(runKey ?? '').trim()
  // A path segment, never a path: reject separators and dot segments outright.
  if (!key || key === '.' || key === '..' || key.includes('/') || key.includes('\\')) return []
  const candidates = [key]
  if (!existsSync(join(runRoot, key, 'waves.jsonl'))) {
    // Directory is keyed by runId; a sessionId/taskId needs one lookup hop.
    const hit = readRunHistory(runRoot, 500).find(run =>
      run.runId === key || run.sessionId === key || run.taskId === key)
    if (hit && hit.runId && hit.runId !== key) candidates.push(hit.runId)
  }
  for (const id of candidates) {
    const full = join(runRoot, id, 'waves.jsonl')
    if (!existsSync(full)) continue
    let text = ''
    try {
      text = readFileSync(full, 'utf8')
    } catch {
      continue
    }
    const byWave = new Map<number, WaveRow>()
    for (const line of text.split('\n')) {
      const trimmed = line.trim()
      if (!trimmed) continue
      let parsed: unknown
      try {
        parsed = JSON.parse(trimmed)
      } catch {
        continue
      }
      if (!parsed || typeof parsed !== 'object') continue
      const record = parsed as Record<string, unknown>
      const row: WaveRow = {
        ...record,
        runId: String(record.runId ?? id),
        wave: Number(record.wave ?? 1),
        status: String(record.status ?? 'unknown'),
        roles: Array.isArray(record.roles) ? record.roles as unknown[] : [],
      }
      // The wave store is append-only: running -> succeeded is two lines for
      // one wave. The newest line is the state the page must show.
      byWave.set(row.wave, row)
    }
    return [...byWave.values()].sort((a, b) => Number(a.wave) - Number(b.wave))
  }
  return []
}

/**
 * Scheduler state the automation plugin persists to <runRoot>/scheduler.json
 * ({ lastFiredAt: {taskId: iso}, leases: {taskId: {runId, startedAt}} }). The
 * page shows this snapshot; it never drives the scheduler. Missing or torn
 * files read as empty maps so the status endpoint is always answerable.
 */
export function readSchedulerState(runRoot: string): SchedulerState {
  const full = join(runRoot, 'scheduler.json')
  if (!existsSync(full)) return { lastFiredAt: {}, leases: {} }
  let parsed: unknown
  try {
    parsed = JSON.parse(readFileSync(full, 'utf8'))
  } catch {
    return { lastFiredAt: {}, leases: {} }
  }
  const asMap = (value: unknown): Record<string, unknown> =>
    (value && typeof value === 'object' && !Array.isArray(value) ? value : {}) as Record<string, unknown>
  const record = (parsed && typeof parsed === 'object' ? parsed : {}) as Record<string, unknown>
  return { lastFiredAt: asMap(record.lastFiredAt), leases: asMap(record.leases) }
}

/** Dashboard counters for the overview tab; every number is derived, never guessed. */
export function summarize(reports: readonly SummaryReport[], runs: unknown, tasks: readonly SummaryTask[]): RunSummary {
  const rows = canonRuns(runs)
  const today = new Date().toISOString().slice(0, 10)
  const todayRuns = rows.filter(run => String(run.startedAt ?? '').slice(0, 10) === today)
  const ok = rows.filter(run => run.status === 'succeeded').length
  return {
    reportCount: reports.length,
    latestReport: (reports[0]?.date ?? '') as string,
    latestReportItems: (reports[0]?.items ?? 0) as number,
    taskCount: tasks.length,
    enabledTasks: tasks.filter(task => task.enabled).length,
    runCount: rows.length,
    todayRuns: todayRuns.length,
    successCount: ok,
    failureCount: rows.filter(run => run.status === 'failed').length,
    totalErrors: rows.reduce((sum, run) => sum + (Number(run.errorCount) || 0), 0),
  }
}

/**
 * Append one run record. The store is JSONL so a crash mid-write loses at most
 * the last line, and a reader that hits a partial line skips it.
 */
export function appendRun(runRoot: string, row: unknown): RunRow {
  const payload = normalizeRun((row && typeof row === 'object' ? row : {}) as RunLike)
  const target = join(runRoot, 'runs.jsonl')
  mkdirSync(runRoot, { recursive: true })
  appendFileSync(target, JSON.stringify(payload) + '\n', 'utf8')
  return payload
}

/**
 * Runs per calendar day for the trailing window. Every cell is counted from a
 * real run record; days with no record are zero, never interpolated.
 */
export function buildHeatmap(runs: unknown, options: HeatmapOptions = {}): HeatmapCell[] {
  const today = options.today ? new Date(options.today as string | number | Date) : new Date()
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  // Three windows, in priority order: a whole calendar year (Jan 1 → Dec 31),
  // a trailing month count, or a trailing day count. Days after today are
  // zero-filled and flagged `future` so the whole year keeps its shape.
  const yearMode = Boolean(options.year)
  const months = Number(options.months)
  let start: Date
  let stop = end
  if (yearMode) {
    start = new Date(end.getFullYear(), 0, 1)
    stop = new Date(end.getFullYear(), 11, 31)
  } else if (months > 0) {
    // The last `months` months, ending on the current month: start on the first
    // of the month `months` back (Dec 2025 → Dec 2026 for a 12-month view, as
    // the reference calendar shows both endpoint months).
    const span = Math.max(1, Math.min(24, months))
    start = new Date(end.getFullYear(), end.getMonth() - span, 1)
  } else {
    const days = Math.max(1, Math.min(400, Number(options.days) || 28))
    start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - (days - 1))
  }
  const cells: HeatmapCell[] = []
  const byDate = new Map<string, HeatmapTotals>()
  const taskId = String(options.taskId || '')
  for (const run of canonRuns(runs)) {
    // Filtering here (not in the caller) keeps the zero-fill window identical
    // whether or not a task is selected.
    if (taskId && String(run?.taskId || '') !== taskId) continue
    const date = String(run?.startedAt || '').slice(0, 10)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue
    const bucket = byDate.get(date) || { total: 0, success: 0, failed: 0, errors: 0 }
    bucket.total += 1
    if (run.status === 'succeeded') bucket.success += 1
    else if (run.status === 'failed') bucket.failed += 1
    bucket.errors += Number(run.errorCount) || 0
    byDate.set(date, bucket)
  }
  for (let day = new Date(start); day.getTime() <= stop.getTime(); day.setDate(day.getDate() + 1)) {
    const date = day.getFullYear() + '-' + pad2(day.getMonth() + 1) + '-' + pad2(day.getDate())
    const bucket = byDate.get(date) || { total: 0, success: 0, failed: 0, errors: 0 }
    cells.push({ date, weekday: day.getDay(), future: day.getTime() > end.getTime(), ...bucket })
  }
  return cells
}

/** Totals over a heatmap window: every number derives from the cells. */
export function summarizeHeatmap(cells: unknown): HeatmapTotals {
  const rows = (Array.isArray(cells) ? cells : []) as HeatmapCell[]
  return rows.reduce((acc, cell) => {
    acc.total += Number(cell.total) || 0
    acc.success += Number(cell.success) || 0
    acc.failed += Number(cell.failed) || 0
    acc.errors += Number(cell.errors) || 0
    return acc
  }, { total: 0, success: 0, failed: 0, errors: 0 })
}

/**
 * Run health aggregate (CapGen healthOf parity): counts per canonical state,
 * the newest failures, and the next scheduled runs. Every number derives from
 * real records; a state with no rows is simply absent from the counts.
 */
export function buildRunHealth(runs: unknown, tasks: unknown, options: Record<string, unknown> = {}): RunHealth {
  const rows = canonRuns(runs)
  const taskRows = (Array.isArray(tasks) ? tasks : []) as HealthTask[]
  const counts: Record<string, number> = {}
  for (const run of rows) {
    const { status } = runStateOf(run)
    counts[status] = (counts[status] || 0) + 1
  }
  const failedStates = ['failed', 'timed_out', 'blocked_requires_user', 'unknown_after_restart']
  // Runs outlive the task table. A stale demo/deleted task must not keep the
  // board banner red forever; only failures belonging to a current task count.
  const taskIds = new Set(taskRows.map(task => String(task.id || '')))
  const recentIssues = rows
    .filter(run => taskIds.has(String(run.taskId || '')))
    .filter(run => failedStates.includes(runStateOf(run).status))
    .slice(0, 5)
    .map(run => ({
      taskId: String(run.taskId || ''),
      title: String(run.title || run.taskId || ''),
      status: runStateOf(run).status,
      startedAt: String(run.startedAt || ''),
      errorCount: Number(run.errorCount) || 0,
    }))
  const nextRuns = taskRows
    .filter(task => task.status === 'active' && task.nextRunAt)
    .sort((a, b) => String(a.nextRunAt).localeCompare(String(b.nextRunAt)))
    .slice(0, 3)
    .map(task => ({ id: String(task.id || ''), title: String(task.title || ''), nextRunAt: String(task.nextRunAt) }))
  return { counts, recentIssues, nextRuns, total: rows.length, active: counts.running || 0 }
}

/**
 * Alerts derived from real run records and task state. Nothing here is
 * invented: an alert only exists when a record proves it. Ordered by severity
 * so the page can show the worst three without re-sorting.
 */
export function buildNotices(runs: unknown, tasks: unknown, options: Record<string, unknown> = {}): Notice[] {
  const list: Notice[] = []
  const runRows = canonRuns(runs)
  const taskRows = (Array.isArray(tasks) ? tasks : []) as HealthTask[]
  const staleHours = Math.max(1, Number(options.staleHours) || 48)
  const now = options.now ? new Date(options.now as string | number | Date) : new Date()

  // Newest run per task, so a single failure does not repeat in the list.
  const latest = new Map<string, { startedAt: string; status: string; errorCount: number }>()
  for (const run of runRows) {
    const key = String(run?.taskId || '')
    if (!key) continue
    const at = String(run?.startedAt || '')
    const prev = latest.get(key)
    if (!prev || at > prev.startedAt) latest.set(key, { startedAt: at, status: run.status, errorCount: Number(run.errorCount) || 0 })
  }

  for (const task of taskRows) {
    const title = String(task?.title || task?.id || '')
    const key = String(task?.id || '')
    const last = latest.get(key)
    if (task.status === 'ended') {
      list.push({ level: 'warn', kind: 'ended', taskId: key, title, detail: '任务已结束，不再调度' })
      continue
    }
    if (last && last.status === 'failed') {
      list.push({ level: 'error', kind: 'failed', taskId: key, title, detail: '最近一次运行失败，错误 ' + last.errorCount + ' 条' })
    }
    // A paused task is only worth surfacing when it was never paused on purpose
    // — the page cannot know intent, so it states the fact and lets the user judge.
    if (task.status === 'paused') {
      list.push({ level: 'info', kind: 'paused', taskId: key, title, detail: '任务已暂停，不会按计划触发' })
    }
    if (last && last.startedAt) {
      const started = new Date(last.startedAt)
      const hours = (now.getTime() - started.getTime()) / 3600000
      if (Number.isFinite(hours) && hours >= staleHours) {
        list.push({ level: 'warn', kind: 'stale', taskId: key, title, detail: '已 ' + Math.floor(hours) + ' 小时未运行' })
      }
    }
  }

  // Tasks that have never run are a different signal from "stopped running".
  for (const task of taskRows) {
    const key = String(task?.id || '')
    if (!key || latest.has(key)) continue
    if (task.status !== 'active') continue
    list.push({ level: 'info', kind: 'never', taskId: key, title: String(task?.title || key), detail: '尚未运行过' })
  }

  const order: Record<string, number> = { error: 0, warn: 1, info: 2 }
  return list.sort((a, b) => (order[a.level] ?? 9) - (order[b.level] ?? 9))
}

function pad2(value: number): string {
  const text = String(Number(value) || 0)
  return text.length >= 2 ? text : '0' + text
}
