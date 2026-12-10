export type RoleStatus = 'succeeded' | 'failed' | 'blocked_requires_user' | 'timed_out';
/** A role row as declared by a template or runner task. */
export interface RoleLike {
    [key: string]: unknown;
    id?: unknown;
    prompt?: unknown;
    output?: unknown;
}
/** A settled SubagentResult subset this module reads. */
export interface SubagentResultLike {
    [key: string]: unknown;
    stopReason?: unknown;
    diagnostic?: unknown;
}
/** One content block in the flat host activation spec. */
export interface ActivationContentBlock {
    type: 'text';
    text: string;
}
/** Flat rc.5 activation spec; deliberately no preset pointer. */
export interface SubagentActivationSpec {
    provider: string;
    label: string;
    name: string;
    prompt: ActivationContentBlock[];
    parent: unknown;
    signal: unknown;
    delivery: 'parent';
    cwd?: string;
    agentOptions?: unknown;
    maxDepth?: unknown;
    outputSchema?: unknown;
}
/** The shape `startActivation` resolves to. */
export interface ActivationLike {
    [key: string]: unknown;
    name?: unknown;
    childId?: unknown;
    result?: PromiseLike<SubagentResultLike> | unknown;
}
/** Minimal subagent service contract. */
export interface SubagentServiceLike {
    startActivation: (spec: SubagentActivationSpec) => Promise<ActivationLike>;
}
/** Everything the orchestrator needs from its caller. */
export interface ActivationContext {
    [key: string]: unknown;
    subagents?: unknown;
    provider?: unknown;
    parent?: unknown;
    signal?: unknown;
    label?: unknown;
    cwd?: unknown;
    instruction?: unknown;
    outputPath?: unknown;
    agentOptions?: unknown;
    maxDepth?: unknown;
    outputSchema?: unknown;
}
export interface RoleResult {
    status: RoleStatus;
    message?: string;
    name?: unknown;
    childId?: unknown;
}
export interface LauncherArgs {
    role?: unknown;
    instruction?: unknown;
    cwd?: unknown;
    signal?: unknown;
    outputPath?: unknown;
}
export interface LauncherResult {
    status: RoleStatus;
    message?: string;
}
/** Map a SubagentResult.stopReason to a runner role status. Pure, exported for tests. */
export declare function mapStopReason(stopReason: unknown): RoleStatus;
/**
 * Build the flat (rc.5) SubagentActivationSpec for one role. Pure and exported
 * for tests. Never carries a preset pointer: the subagent inherits the parent's
 * preset, and the role is identified by `name`.
 */
export declare function buildActivationSpec(role: unknown, context?: ActivationContext): SubagentActivationSpec;
/** Map a settled SubagentResult to a runner role status plus an optional message. */
export declare function resultToStatus(result: unknown): {
    status: RoleStatus;
    message?: string;
};
/**
 * Spawn one role and close it out. Returns a runner-compatible
 * `{ status, message?, name, childId }`.
 */
export declare function spawnRole(role: unknown, context?: ActivationContext): Promise<RoleResult>;
/**
 * Bind a launcher for the runner (runner.js §"launcher contract"). The returned
 * function receives `{ role, instruction, cwd, signal, outputPath }` per role
 * and returns `{ status, message? }`; it never throws (a thrown spawn becomes a
 * failed role so the runner still records the run).
 */
export declare function createLauncher(context?: ActivationContext): (args?: LauncherArgs) => Promise<LauncherResult>;
