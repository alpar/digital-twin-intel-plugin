/**
 * Tool guard for DTI subagent-role presets.
 *
 * Agent presets inherit every profile-global tool. Subagent roles should not see
 * CodeBuddy, team orchestration, home automation or other unrelated tools;
 * without this guard daily-writer sees `codebuddy_ask` and may hand lint work
 * to CodeBuddy instead of using its own bash tool.
 */
export const name = 'dti-tool-guard'
export const inject = ['tools']

const DEFAULT_DENY_PREFIXES = [
  'codebuddy_',
  'dsh_team_',
  'subagent_manager_',
  'motion_',
  'mcp__',
  'mcp_',
  'mcp_manager_',
  'mihome_',
  'smart_home_',
  'feishu_',
  'github_',
  'dream_',
  'pua_',
  'trae_',
  'workbuddy_',
]

const DEFAULT_DENY_NAMES = [
  'create_worktree',
  'seed_report',
  'excerpt',
  'corrections',
  'ledger',
  'subusage_quota',
  'load_workspace_dependencies',
  'tool_manager_switch',
]

export function apply(ctx, config = {}) {
  if (!ctx || !ctx.tools || typeof ctx.tools.restrict !== 'function') return
  const prefixes = Array.isArray(config.denyPrefixes) && config.denyPrefixes.length > 0
    ? config.denyPrefixes.map(String)
    : DEFAULT_DENY_PREFIXES
  const exact = new Set(Array.isArray(config.denyNames) ? config.denyNames.map(String) : DEFAULT_DENY_NAMES)
  let schemas = []
  try {
    schemas = typeof ctx.tools.schemas === 'function' ? ctx.tools.schemas() : []
  } catch { schemas = [] }
  const list = Array.isArray(schemas) ? schemas : Object.values(schemas || {})
  const deny = [...new Set(list
    .map(item => String(item && item.name ? item.name : ''))
    .filter(name => name && (exact.has(name) || prefixes.some(prefix => name.startsWith(prefix)))))]
  if (deny.length === 0) return
  const install = () => ctx.tools.restrict({ deny })
  if (typeof ctx.effect === 'function') ctx.effect(install, 'dti-tool-guard')
  else install()
}
