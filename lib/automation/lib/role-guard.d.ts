/**
 * DDI role tool guard. Fail-open by identity, fail-closed on match.
 *
 * CapGen uses a 690-line policy layer tied to its own family-row tools. DDI
 * needs only the portable core: six leaf roles declared in the preset patch
 * each mount `tool-subagent-control` (welding `interrupt_agent`/`list_agents`)
 * and `tool-fs` with write/edit. Persona says "leaf, no downstream, no report
 * writing" but that is a soft constraint. This guard makes the two dangerous
 * capabilities a hard boundary, matching CapGen's `roleSiblingGuardReasonFor`.
 *
 * Identity has two sources, resolved in order:
 *   1. `agentPresets.composedPreset(agent.ctx)` — the composed preset name.
 *   2. the runtime activation name from `ctx.subagents.namesOf(agent).self`.
 * If neither source can be read, the guard returns undefined (allow) so it
 * never breaks an unrecognized session.
 */
/**
 * DDI leaf role preset ids. Kept in sync with `src/index.ts#INTERNAL_ROLE_PRESET_IDS`
 * by test/role-guard.test.mjs (both must list the same six roles).
 */
export declare const DDI_ROLE_PRESET_IDS: readonly ["ddi-collector-cn", "ddi-collector-en", "ddi-verifier", "ddi-analyst", "ddi-daily-writer", "ddi-research-writer"];
export type DdiRolePresetId = (typeof DDI_ROLE_PRESET_IDS)[number];
/** Tools welded by `tool-subagent-control` that a leaf must not use on peers. */
export declare const SIBLING_DENIED_TOOLS: readonly ["interrupt_agent", "list_agents"];
/** Filesystem write verbs a leaf report role must not call; it returns JSON via messages. */
export declare const LEAF_WRITE_DENIED_TOOLS: readonly ["write", "edit"];
export interface ToolExecutionLike {
    name?: unknown;
    agent?: unknown;
}
type GuardReason = (execution: ToolExecutionLike) => string | undefined;
export interface GuardContextLike {
    root?: unknown;
    get?: (name: string) => unknown;
    tools?: unknown;
    effect?: (fn: () => unknown, label?: string) => unknown;
}
/** Pure decision function, exported for tests. Returns a denial string or undefined. */
export declare function roleGuardReasonFor(ctx: GuardContextLike | undefined): GuardReason;
/** Install the guard once per root. Uses ctx.effect for cleanup when available. */
export declare function registerRoleGuard(ctx: GuardContextLike | undefined): boolean;
export {};
