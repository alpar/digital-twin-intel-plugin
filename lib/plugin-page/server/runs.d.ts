import { type RunStatus } from '../../automation/lib/run-status.js';
/** Human labels for the canonical run states (CapGen seven-state parity). */
export declare const RUN_STATE_LABELS: Readonly<Record<string, string>>;
export interface RunState {
    status: RunStatus;
    label: string;
}
/** One run row as written by the runner. Fields stay unknown until normalized. */
export interface RunLike {
    [key: string]: unknown;
    runId?: unknown;
    taskId?: unknown;
    title?: unknown;
    status?: unknown;
    startedAt?: unknown;
    finishedAt?: unknown;
    durationMs?: unknown;
    steps?: unknown;
    toolCalls?: unknown;
    errorCount?: unknown;
    trigger?: unknown;
    sessionId?: unknown;
    message?: unknown;
    errors?: unknown;
    waves?: unknown;
    roles?: unknown;
    runtime?: unknown;
    delivery?: unknown;
}
export type CanonRun = RunLike & {
    status: RunStatus;
};
export interface RunError {
    severity: string;
    message: string;
    code: string;
}
export interface RunRow {
    runId: string;
    taskId: string;
    title: string;
    status: string;
    startedAt: string;
    finishedAt: string;
    durationMs: number;
    steps: number;
    toolCalls: number;
    errorCount: number;
    trigger: string;
    sessionId: string;
    message: string;
    errors: RunError[];
    waves: unknown[];
    roles: unknown[];
    runtime: unknown;
    delivery?: unknown;
}
export interface RunFilterOptions {
    state?: unknown;
    days?: unknown;
    taskId?: unknown;
    now?: unknown;
}
export interface RunCounts {
    all: number;
    active: number;
    succeeded: number;
    failed: number;
}
export interface WaveRow {
    [key: string]: unknown;
    runId: string;
    wave: number;
    status: string;
    roles: unknown[];
}
export interface SchedulerState {
    lastFiredAt: Record<string, unknown>;
    leases: Record<string, unknown>;
}
export interface SummaryReport {
    date?: string;
    items?: number;
}
export interface SummaryTask {
    enabled?: boolean;
}
export interface RunSummary {
    reportCount: number;
    latestReport: string;
    latestReportItems: number;
    taskCount: number;
    enabledTasks: number;
    runCount: number;
    todayRuns: number;
    successCount: number;
    failureCount: number;
    totalErrors: number;
}
export interface HeatmapOptions {
    today?: unknown;
    year?: unknown;
    months?: unknown;
    days?: unknown;
    taskId?: unknown;
}
export interface HeatmapCell {
    date: string;
    weekday: number;
    future: boolean;
    total: number;
    success: number;
    failed: number;
    errors: number;
}
export interface HeatmapTotals {
    total: number;
    success: number;
    failed: number;
    errors: number;
}
export interface HealthTask {
    id?: unknown;
    title?: unknown;
    status?: unknown;
    nextRunAt?: unknown;
}
export interface RunHealthIssue {
    taskId: string;
    title: string;
    status: string;
    startedAt: string;
    errorCount: number;
}
export interface RunHealthNextRun {
    id: string;
    title: string;
    nextRunAt: string;
}
export interface RunHealth {
    counts: Record<string, number>;
    recentIssues: RunHealthIssue[];
    nextRuns: RunHealthNextRun[];
    total: number;
    active: number;
}
export interface Notice {
    level: 'error' | 'warn' | 'info';
    kind: string;
    taskId: string;
    title: string;
    detail: string;
}
/** Map a stored run to its canonical state plus a stable UI label. */
export declare function runStateOf(run: unknown): RunState;
/** Filter runs by canonical state and trigger window (days back from `now`). */
export declare function filterRuns(runs: unknown, options?: RunFilterOptions): CanonRun[];
/**
 * Per-state counts over a task/day window, for the Runs page filter chips.
 * State is the normalized canonical state, so aliases never split a bucket.
 */
export declare function runCounts(runs: unknown, options?: RunFilterOptions): RunCounts;
/** Detail projection for one run: every stored field, normalized once. */
export declare function runDetail(runs: unknown, key: unknown): CanonRun | undefined;
/**
 * Run history is append-only JSONL under the pipeline root: one line per
 * finished run. Malformed lines are skipped rather than failing the page.
 */
export declare function readRunHistory(runRoot: string, limit?: number): RunRow[];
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
export declare function readWaveHistory(runRoot: string, runKey: unknown): WaveRow[];
/**
 * Scheduler state the automation plugin persists to <runRoot>/scheduler.json
 * ({ lastFiredAt: {taskId: iso}, leases: {taskId: {runId, startedAt}} }). The
 * page shows this snapshot; it never drives the scheduler. Missing or torn
 * files read as empty maps so the status endpoint is always answerable.
 */
export declare function readSchedulerState(runRoot: string): SchedulerState;
/** Dashboard counters for the overview tab; every number is derived, never guessed. */
export declare function summarize(reports: readonly SummaryReport[], runs: unknown, tasks: readonly SummaryTask[]): RunSummary;
/**
 * Append one run record. The store is JSONL so a crash mid-write loses at most
 * the last line, and a reader that hits a partial line skips it.
 */
export declare function appendRun(runRoot: string, row: unknown): RunRow;
/**
 * Runs per calendar day for the trailing window. Every cell is counted from a
 * real run record; days with no record are zero, never interpolated.
 */
export declare function buildHeatmap(runs: unknown, options?: HeatmapOptions): HeatmapCell[];
/** Totals over a heatmap window: every number derives from the cells. */
export declare function summarizeHeatmap(cells: unknown): HeatmapTotals;
/**
 * Run health aggregate (CapGen healthOf parity): counts per canonical state,
 * the newest failures, and the next scheduled runs. Every number derives from
 * real records; a state with no rows is simply absent from the counts.
 */
export declare function buildRunHealth(runs: unknown, tasks: unknown, options?: Record<string, unknown>): RunHealth;
/**
 * Alerts derived from real run records and task state. Nothing here is
 * invented: an alert only exists when a record proves it. Ordered by severity
 * so the page can show the worst three without re-sorting.
 */
export declare function buildNotices(runs: unknown, tasks: unknown, options?: Record<string, unknown>): Notice[];
