/**
 * DTI role tool guard. Fail-open by identity, fail-closed on match.
 *
 * CapGen uses a 690-line policy layer tied to its own family-row tools. DTI
 * needs only the portable core: six leaf roles declared in the preset patch
 * each mount `tool-subagent-control` (welding `interrupt_agent`/`list_agents`)
 * and `tool-fs` with write/edit. Persona says "leaf, no downstream, no report
 * writing" but that is a soft constraint. This guard makes the two dangerous
 * capabilities a hard boundary, matching CapGen's `roleSiblingGuardReasonFor`.
 *
 * Identity comes from `agentPresets.composedPreset(agent.ctx)`, the same source
 * CapGen uses. If the registry is missing or the claim cannot be read, the
 * guard returns undefined (allow) so it never breaks an unrecognized session.
 */
/**
 * DTI leaf role preset ids. Kept in sync with `lib/index.js#INTERNAL_ROLE_PRESET_IDS`
 * by test/role-guard.test.mjs (both must list the same six roles).
 */
export const DTI_ROLE_PRESET_IDS = [
  'dti-collector-cn',
  'dti-collector-en',
  'dti-verifier',
  'dti-analyst',
  'dti-daily-writer',
  'dti-research-writer',
]

/** Tools welded by `tool-subagent-control` that a leaf must not use on peers. */
export const SIBLING_DENIED_TOOLS = ['interrupt_agent', 'list_agents']
/** Filesystem write verbs a leaf report role must not call; it returns JSON via messages. */
export const LEAF_WRITE_DENIED_TOOLS = ['write', 'edit']

const ROLE_SET = new Set(DTI_ROLE_PRESET_IDS)
let installedRoots = new WeakSet()

function presetClaim(ctx, agent) {
  let presets
  try {
    presets = ctx?.get?.('agentPresets')
  } catch {
    return undefined
  }
  if (presets === undefined || typeof presets.composedPreset !== 'function') return undefined
  try {
    return presets.composedPreset(agent?.ctx)
  } catch {
    return undefined
  }
}

/** Pure decision function, exported for tests. Returns a denial string or undefined. */
export function roleGuardReasonFor(ctx) {
  return execution => {
    const name = execution?.name
    if (typeof name !== 'string') return undefined
    const claim = presetClaim(ctx, execution?.agent)
    if (claim === undefined || !ROLE_SET.has(claim)) return undefined
    if (SIBLING_DENIED_TOOLS.includes(name)) {
      return `${name} 不对人设 ${claim} 开放：子 Agent 名单与打断兄弟会话归主 Agent；`
        + '按邻接表直接 send_message 回告主 Agent，不要自己换工具硬做。'
    }
    if (LEAF_WRITE_DENIED_TOOLS.includes(name)) {
      return `${name} 不对叶子角色 ${claim} 开放：本角色只产出结果并通过 send_message 回传，`
        + '不写工作区文件；报告由主会话统一落盘。'
    }
    return undefined
  }
}

/** Install the guard once per root. Uses ctx.effect for cleanup when available. */
export function registerRoleGuard(ctx) {
  const root = ctx?.root ?? ctx
  if (!root || installedRoots.has(root)) return false
  let tools
  try {
    tools = ctx?.get?.('tools') ?? ctx?.tools
  } catch {
    return false
  }
  if (tools === undefined || typeof tools.guard !== 'function') return false
  const reason = roleGuardReasonFor(ctx)
  const install = () => {
    try {
      const dispose = tools.guard(execution => reason(execution))
      return typeof dispose === 'function' ? dispose : undefined
    } catch {
      return undefined
    }
  }
  installedRoots.add(root)
  if (typeof ctx?.effect === 'function') {
    ctx.effect(() => {
      const dispose = install() ?? (() => {})
      return () => {
        try { dispose() } finally { installedRoots.delete(root) }
      }
    }, 'dti-role-guard')
    return true
  }
  install()
  return true
}
