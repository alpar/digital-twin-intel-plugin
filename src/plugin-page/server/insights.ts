/**
 * Board insights: run heatmap, run health and alerts. Every number derives
 * from real run records; days with no record are zero, never interpolated.
 */
import { canonRuns } from './run-model.js'
import { runStateOf } from './runs.js'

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
  notifications?: unknown
}

export interface RunHealthIssueError {
  /** The concrete failure text recorded for the run (already compacted). */
  message: string
  code: string
  tool?: string
  call?: string
}

export interface RunHealthIssue {
  taskId: string
  title: string
  status: string
  startedAt: string
  errorCount: number
  /** The run's real failures, capped, so the rail can show detail not a count. */
  errors: RunHealthIssueError[]
}

const ISSUE_ERROR_LIMIT = 5
const ISSUE_ERROR_CHARS = 1000

/** Pull the first few concrete failures off a run row for the rail's popover. */
function healthIssueErrors(run: { errors?: unknown; message?: unknown }): RunHealthIssueError[] {
  const raw = Array.isArray(run.errors) ? run.errors : []
  const out: RunHealthIssueError[] = []
  for (const item of raw) {
    const error = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>
    const message = String(error.message || '').trim()
    if (!message) continue
    out.push({
      message: message.length > ISSUE_ERROR_CHARS ? message.slice(0, ISSUE_ERROR_CHARS) + '…' : message,
      code: String(error.code || ''),
      ...(typeof error.tool === 'string' && error.tool ? { tool: error.tool } : {}),
      ...(typeof error.call === 'string' && error.call ? { call: error.call } : {}),
    })
    if (out.length >= ISSUE_ERROR_LIMIT) break
  }
  if (out.length === 0) {
    const fallback = String(run.message || '').trim()
    if (fallback) {
      out.push({
        message: fallback.length > ISSUE_ERROR_CHARS ? fallback.slice(0, ISSUE_ERROR_CHARS) + '…' : fallback,
        code: '',
      })
    }
  }
  return out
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
  /** Chinese fallback; the page renders its own text from `kind` + the numbers. */
  detail: string
  /** Failure count for `kind: 'failed'`, in the reader's language on the page. */
  errorCount?: number
  /** Hours since the last run for `kind: 'stale'`. */
  hours?: number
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
      errors: healthIssueErrors(run),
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
  const notifOf = (task: unknown): Record<string, unknown> => {
    const n = (task as { notifications?: unknown }).notifications
    return n && typeof n === 'object' ? n as Record<string, unknown> : {}
  }
  const isSuccessStatus = (status: unknown): boolean =>
    ['succeeded', 'success', 'passed', 'ok', 'done'].includes(String(status || '').toLowerCase())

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
    const notif = notifOf(task)
    if (notif.inApp === false) continue
    if (task.status === 'ended') {
      list.push({ level: 'warn', kind: 'ended', taskId: key, title, detail: '任务已结束，不再调度' })
      continue
    }
    if (last && last.status === 'failed' && notif.onFailure !== false) {
      list.push({ level: 'error', kind: 'failed', taskId: key, title, detail: '最近一次运行失败，错误 ' + last.errorCount + ' 条', errorCount: Number(last.errorCount) || 0 })
    }
    if (last && isSuccessStatus(last.status) && notif.onSuccess === true) {
      list.push({ level: 'info', kind: 'succeeded', taskId: key, title, detail: '最近一次运行成功' })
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
        list.push({ level: 'warn', kind: 'stale', taskId: key, title, detail: '已 ' + Math.floor(hours) + ' 小时未运行', hours: Math.floor(hours) })
      }
    }
  }

  // Tasks that have never run are a different signal from "stopped running".
  for (const task of taskRows) {
    const key = String(task?.id || '')
    if (!key || latest.has(key)) continue
    if (task.status !== 'active') continue
    if (notifOf(task).inApp === false) continue
    list.push({ level: 'info', kind: 'never', taskId: key, title: String(task?.title || key), detail: '尚未运行过' })
  }

  const order: Record<string, number> = { error: 0, warn: 1, info: 2 }
  return list.sort((a, b) => (order[a.level] ?? 9) - (order[b.level] ?? 9))
}

function pad2(value: number): string {
  const text = String(Number(value) || 0)
  return text.length >= 2 ? text : '0' + text
}
