export declare const MODE_DUAL_WRITE = "dual-write";
export declare const MODE_OWN = "own";
export type SchedulerMode = typeof MODE_DUAL_WRITE | typeof MODE_OWN;
export interface SchedulerCounters {
    ticks: number;
    skipped: number;
    mismatches: number;
    fired: number;
    due: number;
    errors: number;
}
export interface SchedulerLease {
    [key: string]: unknown;
    runId?: unknown;
    startedAt?: unknown;
}
/** Mutable scheduler state, reused across ticks and optionally persisted. */
export interface SchedulerState {
    lastFiredAt: Record<string, unknown>;
    leases: Record<string, SchedulerLease>;
    ticking: boolean;
    counters: SchedulerCounters;
}
/** Dynamic state input; missing sections are repaired in place. */
export interface SchedulerStateInput {
    [key: string]: unknown;
    lastFiredAt?: Record<string, unknown>;
    leases?: Record<string, SchedulerLease>;
    ticking?: boolean;
    counters?: SchedulerCounters;
}
export interface SchedulerTask {
    [key: string]: unknown;
    id?: unknown;
    trigger?: unknown;
    carrierId?: unknown;
    state?: unknown;
    createdAt?: unknown;
    lastFiredAt?: unknown;
}
export interface SchedulerCarrier {
    [key: string]: unknown;
    id?: unknown;
    scheduledAt?: unknown;
}
/** One tick's summary; the skipped early-return carries only the first fields. */
export interface TickSummary {
    tickId: string | null;
    mode?: SchedulerMode;
    skipped: boolean;
    reason?: string;
    scanned?: number;
    compared?: number;
    matched?: number;
    mismatched?: number;
    due?: number;
    fired?: number;
    skippedRunning?: number;
    uncomparable?: number;
    errors?: number;
    startedAt?: string;
    finishedAt?: string;
    durationMs?: number;
}
export interface SchedulerStatus {
    mode: SchedulerMode;
    ticking: boolean;
    intervalMs: number;
    leaseMs: number;
    runningTaskIds: string[];
    counters: SchedulerCounters;
    lastTick: TickSummary | null;
}
export interface StartOptions {
    intervalMs?: unknown;
}
export interface RunTaskContext {
    tickId: string;
    runId: string;
    now: Date;
}
/** Everything the scheduler consumes from its caller; all services are injected. */
export interface SchedulerOptions {
    listTasks: () => unknown;
    listCarriers: () => unknown;
    nextFireAt: (trigger: unknown, from: Date) => unknown;
    isDue: (trigger: unknown, lastFiredAt: Date | null, now: Date) => unknown;
    log?: (level: string, message: string, detail?: unknown) => void;
    now?: () => Date;
    runTask?: (task: unknown, context: RunTaskContext) => unknown;
    isTaskBlocked?: (task: unknown) => unknown;
    mode?: unknown;
    state?: SchedulerStateInput;
    onStateChange?: (state: SchedulerState) => unknown;
    intervalMs?: unknown;
    leaseMs?: unknown;
}
export interface Scheduler {
    tick(): Promise<TickSummary>;
    status(): SchedulerStatus;
    start(startOptions?: StartOptions): SchedulerStatus;
    stop(): SchedulerStatus;
    readonly mode: SchedulerMode;
}
/**
 * Build a scheduler bound to the injected task/carrier/clock surface.
 * Returns { tick, status, start, stop, mode }.
 */
export declare function createScheduler(options?: SchedulerOptions): Scheduler;
