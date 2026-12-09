import { type RunStatus } from '../../automation/lib/run-status.js';
import { type CanonRun } from './run-model.js';
export type { CanonRun, RunLike } from './run-model.js';
/** Human labels for the canonical run states (CapGen seven-state parity). */
export declare const RUN_STATE_LABELS: Readonly<Record<string, string>>;
export interface RunState {
    status: RunStatus;
    label: string;
}
export interface RunError {
    /** ISO time the failure was observed. */
    at: string;
    /** turn / tool / timeout / storage / session / delivery. */
    phase: string;
    severity: string;
    message: string;
    code: string;
    tool?: string;
    callId?: string;
    /** What the failing call targeted (url / query / path). */
    call?: string;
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
export declare function readRunHistory(runRoot: string | {
    entries(): IterableIterator<[string, unknown]>;
}, limit?: number): RunRow[];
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
export declare function readRunHistoryAcross(roots: readonly string[], limit?: number): RunRow[];
export declare function readWaveHistory(runRoot: string | {
    get(key: string): unknown;
    entries(): IterableIterator<[string, unknown]>;
}, runKey: unknown): WaveRow[];
/**
 * Scheduler state the automation plugin persists to <runRoot>/scheduler.json
 * ({ lastFiredAt: {taskId: iso}, leases: {taskId: {runId, startedAt}} }). The
 * page shows this snapshot; it never drives the scheduler. Missing or torn
 * files read as empty maps so the status endpoint is always answerable.
 */
export declare function readSchedulerState(runRoot: string | {
    get(key: string): unknown;
}): SchedulerState;
/** Dashboard counters for the overview tab; every number is derived, never guessed. */
export declare function summarize(reports: readonly SummaryReport[], runs: unknown, tasks: readonly SummaryTask[]): RunSummary;
/**
 * Append one run record. The store is JSONL so a crash mid-write loses at most
 * the last line, and a reader that hits a partial line skips it.
 */
export declare function appendRun(runRoot: string, row: unknown): RunRow;
