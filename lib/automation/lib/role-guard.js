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
export const DDI_ROLE_PRESET_IDS = [
    'ddi-collector-cn',
    'ddi-collector-en',
    'ddi-verifier',
    'ddi-analyst',
    'ddi-daily-writer',
    'ddi-research-writer',
];
/** Tools welded by `tool-subagent-control` that a leaf must not use on peers. */
export const SIBLING_DENIED_TOOLS = ['interrupt_agent', 'list_agents'];
/** Filesystem write verbs a leaf report role must not call; it returns JSON via messages. */
export const LEAF_WRITE_DENIED_TOOLS = ['write', 'edit'];
const ROLE_SET = new Set(DDI_ROLE_PRESET_IDS);
const installedRoots = new WeakSet();
function isRecord(value) {
    return typeof value === 'object' && value !== null;
}
function presetClaim(ctx, agent) {
    let presets;
    try {
        presets = ctx?.get?.('agentPresets');
    }
    catch {
        return undefined;
    }
    if (!isRecord(presets) || typeof presets.composedPreset !== 'function')
        return undefined;
    try {
        const claim = presets.composedPreset(agent?.ctx);
        return typeof claim === 'string' ? claim : undefined;
    }
    catch {
        return undefined;
    }
}
/** Last path segment of a model-facing agent address (`lead/<role>` -> `<role>`). */
function leafSegment(address) {
    if (typeof address !== 'string' || address.length === 0)
        return undefined;
    const slash = address.lastIndexOf('/');
    return slash === -1 ? address : address.slice(slash + 1);
}
/**
 * Runtime activation name of a leaf, from `ctx.subagents.namesOf(agent).self`.
 * Guarded: a missing service, a non-agent, or a throwing lookup yields undefined
 * so the guard fails open rather than crashing a session.
 */
function activationClaim(ctx, agent) {
    let subagents;
    try {
        subagents = ctx?.get?.('subagents');
    }
    catch {
        return undefined;
    }
    if (!isRecord(subagents) || typeof subagents.namesOf !== 'function')
        return undefined;
    let names;
    try {
        names = subagents.namesOf(agent);
    }
    catch {
        return undefined;
    }
    const self = isRecord(names) ? names.self : names;
    return leafSegment(self);
}
/** Resolve the leaf role claim from either identity source; only a known role wins. */
function roleClaimOf(ctx, agent) {
    const viaPreset = presetClaim(ctx, agent);
    if (viaPreset !== undefined && ROLE_SET.has(viaPreset))
        return viaPreset;
    const viaActivation = activationClaim(ctx, agent);
    if (viaActivation !== undefined && ROLE_SET.has(viaActivation))
        return viaActivation;
    return undefined;
}
/** Pure decision function, exported for tests. Returns a denial string or undefined. */
export function roleGuardReasonFor(ctx) {
    return (execution) => {
        const name = execution?.name;
        if (typeof name !== 'string')
            return undefined;
        const claim = roleClaimOf(ctx, execution?.agent);
        if (claim === undefined)
            return undefined;
        if (SIBLING_DENIED_TOOLS.includes(name)) {
            return `${name} 不对人设 ${claim} 开放：子 Agent 名单与打断兄弟会话归主 Agent；`
                + '按邻接表直接 send_message 回告主 Agent，不要自己换工具硬做。';
        }
        if (LEAF_WRITE_DENIED_TOOLS.includes(name)) {
            return `${name} 不对叶子角色 ${claim} 开放：本角色只产出结果并通过 send_message 回传，`
                + '不写工作区文件；报告由主会话统一落盘。';
        }
        return undefined;
    };
}
/** Install the guard once per root. Uses ctx.effect for cleanup when available. */
export function registerRoleGuard(ctx) {
    const root = (ctx?.root ?? ctx);
    if (!root || installedRoots.has(root))
        return false;
    let tools;
    try {
        tools = ctx?.get?.('tools') ?? ctx?.tools;
    }
    catch {
        return false;
    }
    if (!isRecord(tools) || typeof tools.guard !== 'function')
        return false;
    const reason = roleGuardReasonFor(ctx);
    const install = () => {
        try {
            const dispose = tools.guard(execution => reason(execution));
            return typeof dispose === 'function' ? dispose : undefined;
        }
        catch {
            return undefined;
        }
    };
    installedRoots.add(root);
    if (typeof ctx?.effect === 'function') {
        ctx.effect(() => {
            const dispose = install() ?? (() => { });
            return () => {
                try {
                    dispose();
                }
                finally {
                    installedRoots.delete(root);
                }
            };
        }, 'ddi-role-guard');
        return true;
    }
    install();
    return true;
}
