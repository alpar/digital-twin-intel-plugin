/** Minimal shape of the scheduler's persisted state, shared by both surfaces. */
export interface SchedulerStateLike {
    [key: string]: unknown;
    lastFiredAt?: Record<string, unknown>;
}
/** Process-wide run state shared by every execution surface. */
export interface TaskRunState {
    active: Map<string, string>;
    lastFinishedAt: Map<string, string>;
    schedulerState: SchedulerStateLike | undefined;
}
/**
 * Process-wide run state shared by every execution surface (the page's manual
 * run and the task scheduler) because both import this module once per host.
 * `active` is the single-flight guard: one task can never be started twice in
 * the same process, even if a scheduled catch-up fires while a manual run is
 * still alive. `lastFinishedAt` lets the scheduler treat a manual run as the
 * day's fire so it does not catch up behind it.
 */
export declare const taskRunState: TaskRunState;
/** Share the scheduler's in-memory state so a manual run advances it too. */
export declare function bindSchedulerState(state: unknown): void;
/** Whether a task currently owns a live run in this process. */
export declare function isTaskRunning(taskId: unknown): boolean;
/** A stored task row; every field is normalized at the point of use. */
export interface TaskRecord {
    [key: string]: unknown;
    id?: unknown;
    title?: unknown;
    instruction?: unknown;
    description?: unknown;
    category?: unknown;
    mode?: unknown;
    workspace?: unknown;
    workspaceTitle?: unknown;
    context?: unknown;
    templateVersion?: unknown;
    trigger?: unknown;
    timeZone?: unknown;
    limits?: unknown;
    effectiveLimits?: unknown;
    notifications?: unknown;
}
export interface WorkspaceInfo {
    id: string;
    title: string;
    path: string;
}
export interface SessionLike {
    [key: string]: unknown;
    snapshotEvents?: (from: number) => unknown;
}
export interface AgentLike {
    [key: string]: unknown;
    id?: unknown;
    session?: SessionLike;
    whenIdle?: () => Promise<unknown>;
}
/** Minimal session-controller contract used by this module. */
export interface SessionControllerLike {
    create: (request: Record<string, unknown>) => Promise<unknown>;
    prompt: (request: Record<string, unknown>, signal: AbortSignal) => Promise<unknown>;
    rename: (request: Record<string, unknown>) => Promise<unknown>;
    resolveAgent: (sessionId: string) => Promise<unknown>;
}
/** Minimal host context: service lookup plus the one event subscription we need. */
export interface DshContext {
    [key: string]: unknown;
    get?: (name: string) => unknown;
    on?: (event: string, handler: (payload: unknown) => void) => unknown;
}
export interface RunTaskOptions {
    [key: string]: unknown;
    runRoot?: string;
    pipelineRoot?: string;
    fallbackCwd?: string;
    runtime?: RuntimeLike;
    trigger?: unknown;
    agentPreset?: string;
    profileName?: string;
    signal?: AbortSignal;
}
/** Runtime config snapshot consumed by delivery; values are normalized where read. */
export interface RuntimeLike {
    pushEnabled?: boolean;
    autoPublish?: boolean;
    notifyOnFailure?: boolean;
    feishuTitlePrefix?: string;
    feishuWebhook?: string;
}
export interface RunErrorEntry {
    severity: 'error';
    message: string;
    code: string;
}
/** The record shape persisted for a session run (same keys the page reads). */
export interface SessionRunRecord {
    [key: string]: unknown;
    runId: string;
    taskId: string;
    title: string;
    status: string;
    trigger: string;
    startedAt: string;
    finishedAt: string;
    durationMs: number;
    errorCount: number;
    sessionId: string;
    workspace: string;
    workspaceTitle: string;
    workspacePath: string;
    roles: Array<Record<string, unknown>>;
    waves: Array<Record<string, unknown>>;
    runtime: RuntimeLike;
    errors?: RunErrorEntry[];
    delivery?: unknown;
    message?: string;
}
/**
 * Create and drive one run. Returns the same record shape as the wave runner.
 * `trigger` is `scheduled` for scheduler runs and `manual` for page actions.
 */
export declare function runTaskInNewSession(ctx: DshContext, task: TaskRecord, options?: RunTaskOptions): Promise<SessionRunRecord>;
