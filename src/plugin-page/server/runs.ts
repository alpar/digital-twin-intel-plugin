/**
 * Runs tab data: run state normalization, history/wave/scheduler reads and the
 * dashboard summary. Heatmap/health/notice aggregates live in insights.ts.
 *
 * Everything derives from records on disk; missing or torn files read as an
 * empty result so the status endpoint is always answerable.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { normalizeRunStatus, type RunStatus } from '../../automation/lib/run-status.js'
import { canonRuns, type CanonRun, type RunLike } from './run-model.js'

export type { CanonRun, RunLike } from './run-model.js'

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

export interface RunError {
  /** ISO time the failure was observed. */
  at: string
  /** turn / tool / timeout / storage / session / delivery. */
  phase: string
  severity: string
  message: string
  code: string
  tool?: string
  callId?: string
  /** What the failing call targeted (url / query / path). */
  call?: string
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

/** Map a stored run to its canonical state plus a stable UI label. */
export function runStateOf(run: unknown): RunState {
  const status = normalizeRunStatus((run as RunLike | null | undefined)?.status)
  return { status, label: RUN_STATE_LABELS[status] ?? 'unknown' }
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
  // The UI's active/failed chips are buckets, not literal statuses: the
  // counts already use these buckets, so the filter must use the same ones or
  // "进行中 1" would open an empty list.
  const statusBucket: Record<string, readonly string[]> = {
    active: ['queued', 'starting', 'running'],
    failed: ['failed', 'timed_out', 'canceled', 'blocked_requires_user', 'unknown_after_restart'],
  }
  return canonRuns(runs).filter(run => {
    if (taskId && String(run.taskId || '') !== taskId) return false
    const { status } = runStateOf(run)
    if (state !== 'all') {
      const bucket = statusBucket[state]
      if (bucket === undefined ? status !== state : !bucket.includes(status)) return false
    }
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
/**
 * Parsed run history, cached against the file's mtime and size.
 *
 * One board request reads this log more than once (window, task rows, health),
 * and each read used to split and parse the whole file. The log is append-only,
 * so mtime+size is an exact change signal.
 */
interface RunHistoryCache {
  mtimeMs: number
  size: number
  rows: RunRow[]
}
const RUN_HISTORY_CACHE = new Map<string, RunHistoryCache>()

export function readRunHistory(runRoot: string | { entries(): IterableIterator<[string, unknown]> }, limit = 40): RunRow[] {
  // A table (the normal case) holds one row per run; a string root is a test
  // fixture reading a scratch JSONL file.
  if (typeof runRoot === 'object' && runRoot !== null && typeof runRoot.entries === 'function') {
    const rows: RunRow[] = []
    for (const [, value] of runRoot.entries()) {
      if (!value || typeof value !== 'object') continue
      rows.push(normalizeRun(value as RunLike))
    }
    rows.sort((a, b) => (a.startedAt < b.startedAt ? 1 : a.startedAt > b.startedAt ? -1 : 0))
    return rows.slice(0, Math.max(1, Number(limit) || 40))
  }
  const root = runRoot as string
  const full = join(root, 'runs.jsonl')
  let info
  try {
    info = statSync(full)
  } catch {
    return []
  }
  const cached = RUN_HISTORY_CACHE.get(full)
  if (cached !== undefined && cached.mtimeMs === info.mtimeMs && cached.size === info.size) {
    return cached.rows.slice(0, Math.max(1, Number(limit) || 40))
  }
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
  // Bound the cache; a profile keeps one pipeline in practice.
  if (RUN_HISTORY_CACHE.size > 8) RUN_HISTORY_CACHE.clear()
  RUN_HISTORY_CACHE.set(full, { mtimeMs: info.mtimeMs, size: info.size, rows })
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
            at: String(error.at || ''),
            phase: String(error.phase || ''),
            severity: String(error.severity || 'error'),
            message: String(error.message || ''),
            code: String(error.code || ''),
            ...(typeof error.tool === 'string' && error.tool.length > 0 ? { tool: error.tool } : {}),
            ...(typeof error.callId === 'string' && error.callId.length > 0 ? { callId: error.callId } : {}),
            ...(typeof error.call === 'string' && error.call.length > 0 ? { call: error.call } : {}),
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
/**
 * Run history across every workspace that owns run records.
 *
 * A run writes its `runs.jsonl` into its own workspace, so a single directory
 * can no longer describe the history. Rows are deduplicated by `runId`, newest
 * first, and the caller's limit applies to the merged result rather than to
 * each file separately.
 * @param roots - workspace roots that may hold runs.
 * @param limit - maximum rows to return.
 * @returns merged run rows, newest first.
 */
export function readRunHistoryAcross(roots: readonly string[], limit = 40): RunRow[] {
  const byRun = new Map<string, RunRow>()
  const bounded = Math.max(1, Number(limit) || 40)
  for (const root of roots) {
    if (!root) continue
    for (const row of readRunHistory(root, bounded)) {
      const key = String((row as { runId?: unknown }).runId || '')
      if (key.length === 0) continue
      const previous = byRun.get(key)
      if (previous === undefined) { byRun.set(key, row); continue }
      const at = String((row as { startedAt?: unknown }).startedAt || '')
      const before = String((previous as { startedAt?: unknown }).startedAt || '')
      if (at > before) byRun.set(key, row)
    }
  }
  return [...byRun.values()]
    .sort((a, b) => String((b as { startedAt?: unknown }).startedAt || '').localeCompare(String((a as { startedAt?: unknown }).startedAt || '')))
    .slice(0, bounded)
}

/**
 * Find one run's record in the table by runId, sessionId or taskId.
 * @param table - the run-record table.
 * @param key - any of those three identifiers.
 * @returns the matching record, or undefined.
 */
function resolveRunRow(
  table: { get(key: string): unknown; entries(): IterableIterator<[string, unknown]> },
  key: string,
): unknown {
  const direct = table.get(key)
  if (direct !== undefined) return direct
  for (const [, value] of table.entries()) {
    if (!value || typeof value !== 'object') continue
    const row = value as { runId?: unknown; sessionId?: unknown; taskId?: unknown }
    if (row.runId === key || row.sessionId === key || row.taskId === key) return value
  }
  return undefined
}

export function readWaveHistory(
  runRoot: string | { get(key: string): unknown; entries(): IterableIterator<[string, unknown]> },
  runKey: unknown,
): WaveRow[] {
  const key = String(runKey ?? '').trim()
  // A path segment, never a path: reject separators and dot segments outright.
  if (!key || key === '.' || key === '..' || key.includes('/') || key.includes('\\')) return []
  if (typeof runRoot === 'object' && runRoot !== null && typeof runRoot.get === 'function') {
    // The domain keeps a run's wave and agent layers inside its own record, so
    // there is no per-run directory to open.
    const row = resolveRunRow(runRoot, key)
    const waves = row && Array.isArray((row as { waves?: unknown[] }).waves)
      ? (row as { waves: unknown[] }).waves
      : []
    return waves.filter(w => w && typeof w === 'object') as WaveRow[]
  }
  const root = runRoot as string
  const candidates = [key]
  if (!existsSync(join(root, key, 'waves.jsonl'))) {
    // Directory is keyed by runId; a sessionId/taskId needs one lookup hop.
    const hit = readRunHistory(root, 500).find(run =>
      run.runId === key || run.sessionId === key || run.taskId === key)
    if (hit && hit.runId && hit.runId !== key) candidates.push(hit.runId)
  }
  for (const id of candidates) {
    const full = join(root, id, 'waves.jsonl')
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
export function readSchedulerState(runRoot: string | { get(key: string): unknown }): SchedulerState {
  if (typeof runRoot === 'object' && runRoot !== null && typeof runRoot.get === 'function') {
    // Scheduler watermarks live in the domain's own `scheduler` table; the run
    // table carries no scheduler document.
    const state = runRoot.get('state')
    if (!state || typeof state !== 'object') return { lastFiredAt: {}, leases: {} }
    const asMap = (value: unknown): Record<string, unknown> =>
      (value && typeof value === 'object' && !Array.isArray(value) ? value : {}) as Record<string, unknown>
    return {
      lastFiredAt: asMap((state as { lastFiredAt?: unknown }).lastFiredAt),
      leases: asMap((state as { leases?: unknown }).leases),
    }
  }
  const full = join(runRoot as string, 'scheduler.json')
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
