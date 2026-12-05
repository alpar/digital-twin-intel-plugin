export type RoleStatus = 'succeeded' | 'failed' | 'blocked_requires_user' | 'timed_out';
/** One role as declared by a task; every field is normalized in `normalizeTask`. */
export interface TaskRoleInput {
    [key: string]: unknown;
    id?: unknown;
    wave?: unknown;
    output?: unknown;
    prompt?: unknown;
}
/** Dynamic task input accepted by `runOnce`. */
export interface RunnerTaskInput {
    [key: string]: unknown;
    taskId?: unknown;
    instruction?: unknown;
    title?: unknown;
    trigger?: unknown;
    roles?: unknown;
}
export interface NormalizedRole {
    id: string;
    wave: number;
    output?: string;
    prompt?: string;
}
export interface NormalizedTask {
    taskId: string;
    instruction: string;
    title: string;
    trigger: string;
    roles: NormalizedRole[];
}
/** Effective settings snapshot stamped on every run record. */
export interface RunnerRuntimeConfig {
    reportLimit: number;
    dedupWindowDays: number;
    pushEnabled: boolean;
    autoPublish: boolean;
    notifyOnFailure: boolean;
    pushChannels: string[];
    pushTimeoutMs: number;
    pushRetryCount: number;
    quietHoursStart: string;
    quietHoursEnd: string;
}
/** Arguments handed to the launcher for one role. */
export interface LauncherArgs {
    role: NormalizedRole;
    runId: string;
    taskId: string;
    instruction: string;
    cwd: string;
    outputPath?: string;
    signal: AbortSignal;
}
export type Launcher = (args: LauncherArgs) => unknown | Promise<unknown>;
/** Per-role row persisted in the run record. */
export interface RoleRow {
    [key: string]: unknown;
    id: string;
    wave: number;
    status: string;
    output?: string;
    message?: string;
    outputOk?: boolean;
}
export interface WaveRow {
    wave: number;
    status: string;
    roles: string[];
}
/** One persisted run-level record. */
export interface RunRecord {
    [key: string]: unknown;
    runId: string;
    taskId: string;
    title: string;
    status: string;
    trigger: string;
    startedAt: string;
    finishedAt: string;
    durationMs: number;
    roles: RoleRow[];
    waves: WaveRow[];
    errorCount: number;
    runtime: RunnerRuntimeConfig;
    message?: string;
    delivery?: unknown;
}
/** Run options; dynamic extras pass through untouched. */
export interface RunOptions {
    [key: string]: unknown;
    launcher?: Launcher;
    runsRoot?: string;
    runId?: string;
    timeoutMs?: number;
    ctx?: unknown;
    onComplete?: (record: RunRecord, runtime: RunnerRuntimeConfig) => unknown | Promise<unknown>;
}
/**
 * Execute a task's roles as ordered waves (S4). Roles are grouped by their
 * declared `wave` and run in ascending wave order; within a wave every role
 * runs in parallel. Appends one run-level line to runs.jsonl and returns the
 * record (also the persisted value). A task whose roles all share wave 1 keeps
 * the S2 single-wave behaviour and record shape.
 */
export declare function runOnce(task: unknown, options?: RunOptions): Promise<RunRecord>;
/**
 * Bind runner options once (launcher, runsRoot, timeoutMs) for production
 * wiring: the returned function merges per-call options over the bound ones.
 */
export declare function createRunner(options?: RunOptions): (task: unknown, runOptions?: RunOptions) => Promise<RunRecord>;
