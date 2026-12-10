/**
 * Subagent orchestrator for the DTI refactor (S3).
 *
 * Creates one live subagent per role through `ctx.subagents.startActivation`
 * and collects its final result, then reports a runner-compatible role status.
 *
 * Preset policy: leaves INHERIT the parent agent's preset. This module never
 * selects a per-role preset pointer — role identity is carried by the
 * activation `name` (set to `role.id`) and enforced by role-guard, which reads
 * that activation name at tool-execution time. Selecting a separate preset per
 * subagent is deliberately avoided here.
 *
 * Host shape: the desktop runtime (0.2.2-rc.5) expects the FLAT
 * SubagentActivationSpec — `provider`, `label`, `name`, `prompt`, `parent`,
 * `signal`, `delivery` sit at the top level. The older rc.1 nested `request`
 * wrapper is NOT used.
 *
 * Collection: `startActivation` resolves to a `SubagentActivation` whose
 * `result` is a `Promise<SubagentResult>`; await it to close the role out.
 * `SubagentResult.stopReason` maps to runner role status as:
 *   completed  -> succeeded
 *   aborted    -> failed
 *   error      -> failed
 *   max-tokens -> failed
 *   refusal    -> blocked_requires_user
 */
import { invalidInput, notConfigured } from './errors.js'

export type RoleStatus = 'succeeded' | 'failed' | 'blocked_requires_user' | 'timed_out'

/** SubagentResult.stopReason -> runner role status. Unknown reasons are failures. */
const STOP_REASON_STATUS: Readonly<Record<string, RoleStatus>> = Object.freeze({
  completed: 'succeeded',
  aborted: 'failed',
  error: 'failed',
  'max-tokens': 'failed',
  refusal: 'blocked_requires_user',
})

/** A role row as declared by a template or runner task. */
export interface RoleLike {
  [key: string]: unknown
  id?: unknown
  prompt?: unknown
  output?: unknown
}

/** A settled SubagentResult subset this module reads. */
export interface SubagentResultLike {
  [key: string]: unknown
  stopReason?: unknown
  diagnostic?: unknown
}

/** One content block in the flat host activation spec. */
export interface ActivationContentBlock {
  type: 'text'
  text: string
}

/** Flat rc.5 activation spec; deliberately no preset pointer. */
export interface SubagentActivationSpec {
  provider: string
  label: string
  name: string
  prompt: ActivationContentBlock[]
  parent: unknown
  signal: unknown
  delivery: 'parent'
  cwd?: string
  agentOptions?: unknown
  maxDepth?: unknown
  outputSchema?: unknown
}

/** The shape `startActivation` resolves to. */
export interface ActivationLike {
  [key: string]: unknown
  name?: unknown
  childId?: unknown
  result?: PromiseLike<SubagentResultLike> | unknown
}

/** Minimal subagent service contract. */
export interface SubagentServiceLike {
  startActivation: (spec: SubagentActivationSpec) => Promise<ActivationLike>
}

/** Everything the orchestrator needs from its caller. */
export interface ActivationContext {
  [key: string]: unknown
  subagents?: unknown
  provider?: unknown
  parent?: unknown
  signal?: unknown
  label?: unknown
  cwd?: unknown
  instruction?: unknown
  outputPath?: unknown
  agentOptions?: unknown
  maxDepth?: unknown
  outputSchema?: unknown
}

export interface RoleResult {
  status: RoleStatus
  message?: string
  name?: unknown
  childId?: unknown
}

export interface LauncherArgs {
  role?: unknown
  instruction?: unknown
  cwd?: unknown
  signal?: unknown
  outputPath?: unknown
}

export interface LauncherResult {
  status: RoleStatus
  message?: string
}

const nonEmpty = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''

/** Best-effort message of an arbitrary thrown value, matching JS property coercion. */
function messageOf(error: unknown): string {
  if (typeof error === 'object' && error !== null) {
    const message = (error as { message?: unknown }).message
    if (message) return String(message)
  }
  return String(error)
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const isAgent = (value: unknown): boolean => isRecord(value) && value.id !== undefined

const isAbortSignal = (value: unknown): value is AbortSignal =>
  typeof value === 'object' && value !== null
  && typeof (value as { aborted?: unknown }).aborted === 'boolean'
  && typeof (value as { addEventListener?: unknown }).addEventListener === 'function'

/** Map a SubagentResult.stopReason to a runner role status. Pure, exported for tests. */
export function mapStopReason(stopReason: unknown): RoleStatus {
  return typeof stopReason === 'string' ? (STOP_REASON_STATUS[stopReason] ?? 'failed') : 'failed'
}

/** Compose the instruction text a subagent receives, including its output target. */
function promptTextFor(role: RoleLike, context: ActivationContext): string {
  const base = nonEmpty(role.prompt)
    ? role.prompt.trim()
    : nonEmpty(context.instruction)
      ? context.instruction.trim()
      : 'Complete the ' + String(role.id) + ' role and report the result.'
  const outputPath = context.outputPath !== undefined ? context.outputPath : role.output
  if (outputPath === undefined || outputPath === null) return base
  return base + '\n\n把最终产物写入这个文件：' + String(outputPath)
}

/**
 * Build the flat (rc.5) SubagentActivationSpec for one role. Pure and exported
 * for tests. Never carries a preset pointer: the subagent inherits the parent's
 * preset, and the role is identified by `name`.
 */
export function buildActivationSpec(role: unknown, context: ActivationContext = {}): SubagentActivationSpec {
  const r: RoleLike = isRecord(role) ? role : {}
  const id = String(r.id ?? '').trim()
  if (!id) throw invalidInput('subagent-orchestrator: role.id is required')
  if (!nonEmpty(context.provider)) throw invalidInput('subagent-orchestrator: context.provider is required')
  if (!isAgent(context.parent)) throw invalidInput('subagent-orchestrator: context.parent (Agent) is required')
  if (!isAbortSignal(context.signal)) throw invalidInput('subagent-orchestrator: context.signal (AbortSignal) is required')

  const label = nonEmpty(context.label) ? context.label.trim() + ' ' + id : 'DTI role ' + id
  const spec: SubagentActivationSpec = {
    provider: context.provider,
    label,
    name: id,
    prompt: [{ type: 'text', text: promptTextFor(r, context) }],
    parent: context.parent,
    signal: context.signal,
    delivery: 'parent',
  }
  if (context.cwd !== undefined) spec.cwd = String(context.cwd)
  if (context.agentOptions !== undefined) spec.agentOptions = context.agentOptions
  if (context.maxDepth !== undefined) spec.maxDepth = context.maxDepth
  if (context.outputSchema !== undefined) spec.outputSchema = context.outputSchema
  return spec
}

/** Map a settled SubagentResult to a runner role status plus an optional message. */
export function resultToStatus(result: unknown): { status: RoleStatus; message?: string } {
  const stopReason = isRecord(result) ? result.stopReason : undefined
  const status = mapStopReason(stopReason)
  const out: { status: RoleStatus; message?: string } = { status }
  if (status !== 'succeeded') {
    const diagnostic = isRecord(result) ? result.diagnostic : undefined
    out.message = nonEmpty(diagnostic) ? diagnostic : 'subagent stopReason: ' + String(stopReason)
  }
  return out
}

/**
 * Spawn one role and close it out. Returns a runner-compatible
 * `{ status, message?, name, childId }`.
 */
export async function spawnRole(role: unknown, context: ActivationContext = {}): Promise<RoleResult> {
  const subagents = context.subagents
  if (!isRecord(subagents) || typeof subagents.startActivation !== 'function') {
    throw notConfigured('subagent-orchestrator: ctx.subagents.startActivation is required to spawn a role')
  }
  const spec = buildActivationSpec(role, context)
  const activation = await (subagents as unknown as SubagentServiceLike).startActivation(spec)
  const settled = activation && activation.result && typeof (activation.result as { then?: unknown }).then === 'function'
    ? await (activation.result as PromiseLike<SubagentResultLike>)
    : undefined
  const mapped = resultToStatus(settled)
  const out: RoleResult = { status: mapped.status }
  if (mapped.message !== undefined) out.message = mapped.message
  if (activation && activation.name !== undefined) out.name = activation.name
  if (activation && activation.childId !== undefined) out.childId = activation.childId
  return out
}

/**
 * Bind a launcher for the runner (runner.js §"launcher contract"). The returned
 * function receives `{ role, instruction, cwd, signal, outputPath }` per role
 * and returns `{ status, message? }`; it never throws (a thrown spawn becomes a
 * failed role so the runner still records the run).
 */
export function createLauncher(context: ActivationContext = {}): (args?: LauncherArgs) => Promise<LauncherResult> {
  return async (args: LauncherArgs = {}) => {
    const role: RoleLike = isRecord(args.role) ? args.role : {}
    try {
      const result = await spawnRole(role, {
        ...context,
        instruction: args.instruction !== undefined ? args.instruction : context.instruction,
        cwd: args.cwd !== undefined ? args.cwd : context.cwd,
        signal: args.signal !== undefined ? args.signal : context.signal,
        outputPath: args.outputPath !== undefined ? args.outputPath : context.outputPath,
      })
      const out: LauncherResult = { status: result.status }
      if (result.message !== undefined) out.message = result.message
      return out
    } catch (error) {
      return { status: 'failed', message: messageOf(error) }
    }
  }
}
