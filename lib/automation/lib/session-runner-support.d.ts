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
    feishuAtAll?: boolean;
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
interface TurnEndReason {
    kind?: unknown;
    timeout?: unknown;
    reason?: {
        kind?: unknown;
    };
    error?: {
        message?: unknown;
        code?: unknown;
    };
}
export interface TurnEndEventLike {
    type?: unknown;
    data?: {
        reason?: TurnEndReason;
    };
}
export declare function isObjectLike(value: unknown): value is Record<string, unknown>;
export declare function messageOf(error: unknown): string;
export declare function codeOf(error: unknown): string;
/** Service lookup that also tolerates hosts where `ctx.get` is absent. */
export declare function serviceOf(ctx: DshContext, name: string): unknown;
/** Last durable turn outcome, used to settle the run from reality. */
export declare function lastTurnEnd(session: SessionLike | undefined): TurnEndEventLike | undefined;
/**
 * Record the fire in the scheduler's persisted state. A manual run is a real
 * occurrence: without this, the next scheduler tick still sees the task as due
 * and starts a duplicate independent Session after a restart.
 */
export declare function markSchedulerFired(runRoot: string | undefined, taskId: unknown, finishedAt: string): Promise<void>;
export declare function makeRunId(taskId: unknown): string;
export declare function runWorkspaceFor(ctx: DshContext, task: TaskRecord, fallbackPath: string): Promise<WorkspaceInfo>;
/** Copy this run's workspace artifacts to the canonical pipeline root. */
export declare function syncRunArtifacts(workspacePath: string, pipelineRoot: string, runId: string, startedAt: Date): Promise<void>;
/** Deliver a finished run to Feishu when the task and runtime ask for it. */
export declare function deliverRun(task: TaskRecord, runtime: RuntimeLike, pipelineRoot: string, status: string, runId: string, startedAt: Date): Promise<unknown>;
export declare function sessionControllerOf(ctx: DshContext): SessionControllerLike;
/** MM-DD + task name + a stable 8-hex run hash. */
export declare function sessionTitle(task: TaskRecord | undefined, startedAt: Date, runId: string): string;
/** Append one deduplicated error entry to a run's error list. */
export declare function appendError(errors: RunErrorEntry[], message: unknown, code: unknown): void;
/** Deduplicate by message, keep insertion order, cap the panel length. */
export declare function dedupeErrors(errors: readonly RunErrorEntry[]): RunErrorEntry[];
/** Write the live (running) row plus its wave/agent placeholders. */
export declare function writeLiveRun(runRoot: string, record: Record<string, unknown>): void;
/** Write the terminal run row plus its final wave/agent rows. */
export declare function writeTerminalRun(runRoot: string, record: SessionRunRecord): void;
export {};
