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
    notifications?: unknown;
}
export interface RunHealthIssueError {
    /** The concrete failure text recorded for the run (already compacted). */
    message: string;
    code: string;
    tool?: string;
    call?: string;
}
export interface RunHealthIssue {
    taskId: string;
    title: string;
    status: string;
    startedAt: string;
    errorCount: number;
    /** The run's real failures, capped, so the rail can show detail not a count. */
    errors: RunHealthIssueError[];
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
    /** Chinese fallback; the page renders its own text from `kind` + the numbers. */
    detail: string;
    /** Failure count for `kind: 'failed'`, in the reader's language on the page. */
    errorCount?: number;
    /** Hours since the last run for `kind: 'stale'`. */
    hours?: number;
}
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
