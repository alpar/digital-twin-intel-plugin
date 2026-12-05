/**
 * Runner skeleton for one DTI run (refactor S2).
 *
 * `runOnce(task, options)` executes ONE wave of roles in parallel, verifies
 * each declared output artifact, and appends one run-level line to
 * `runs.jsonl` (the store the plugin page already reads via
 * plugin-page/data.js readRunHistory). Wave-level `waves.jsonl` and the
 * three-layer records arrive in S5 (run-record.js); S4 (O2) extends this
 * skeleton to multi-wave orchestration on the same seams.
 *
 * Launcher contract (implemented against ctx.subagents by S3/O1):
 *   launcher({ role, runId, taskId, instruction, cwd, outputPath, signal })
 *     => Promise<{ status: 'succeeded' | 'failed' | 'blocked_requires_user',
 *                  message?: string }>
 * The runner owns the timeout: it aborts `signal` (an AbortSignal) when
 * `timeoutMs` elapses and marks unsettled roles `timed_out`. A launcher
 * result with an unknown status is coerced to `failed`.
 *
 * Task shape (matches the end-to-end contract in the dev plan §6-C12):
 *   { taskId, instruction, title?, trigger?,
 *     roles: [{ id, wave?, output?, prompt? }] }
 * `wave` is accepted and recorded, but the skeleton runs every role as one
 * wave (S4 adds serial waves).
 *
 * runs.jsonl line (one per finished run, append-only, runner is the single
 * writer): keeps the legacy fields the page reads (taskId, title, status,
 * startedAt, finishedAt, durationMs, message) and adds the engine fields
 * (runId — R1's dedup key —, trigger, roles, waves, errorCount). Status
 * vocabulary follows run-status.js nine states, not the legacy 'success'.
 *
 * Options: { launcher, runsRoot, runId, timeoutMs }. Production wiring goes
 * through `createRunner(options)` (S3/I2 bind the real launcher from ctx);
 * without a launcher the runner refuses to start with NOT_CONFIGURED and
 * writes nothing.
 */
import { appendFileSync, existsSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { randomBytes } from 'node:crypto'
import { invalidInput, notConfigured } from './errors.js'

export type RoleStatus = 'succeeded' | 'failed' | 'blocked_requires_user' | 'timed_out'

const ROLE_STATUSES: readonly RoleStatus[] = ['succeeded', 'failed', 'blocked_requires_user', 'timed_out']
const DEFAULT_TIMEOUT_MS = 10 * 60 * 1000
const DEFAULT_RUNS_ROOT = join(homedir(), '.dsh', 'automation', 'digital-twin-intel-pipeline', 'runs')

/** One role as declared by a task; every field is normalized in `normalizeTask`. */
export interface TaskRoleInput {
  [key: string]: unknown
  id?: unknown
  wave?: unknown
  output?: unknown
  prompt?: unknown
}

/** Dynamic task input accepted by `runOnce`. */
export interface RunnerTaskInput {
  [key: string]: unknown
  taskId?: unknown
  instruction?: unknown
  title?: unknown
  trigger?: unknown
  roles?: unknown
}

export interface NormalizedRole {
  id: string
  wave: number
  output?: string
  prompt?: string
}

export interface NormalizedTask {
  taskId: string
  instruction: string
  title: string
  trigger: string
  roles: NormalizedRole[]
}

/** Effective settings snapshot stamped on every run record. */
export interface RunnerRuntimeConfig {
  reportLimit: number
  dedupWindowDays: number
  pushEnabled: boolean
  autoPublish: boolean
  notifyOnFailure: boolean
  pushChannels: string[]
  pushTimeoutMs: number
  pushRetryCount: number
  quietHoursStart: string
  quietHoursEnd: string
}

/** Arguments handed to the launcher for one role. */
export interface LauncherArgs {
  role: NormalizedRole
  runId: string
  taskId: string
  instruction: string
  cwd: string
  outputPath?: string
  signal: AbortSignal
}

export type Launcher = (args: LauncherArgs) => unknown | Promise<unknown>

/** Per-role row persisted in the run record. */
export interface RoleRow {
  [key: string]: unknown
  id: string
  wave: number
  status: string
  output?: string
  message?: string
  outputOk?: boolean
}

export interface WaveRow {
  wave: number
  status: string
  roles: string[]
}

/** One persisted run-level record. */
export interface RunRecord {
  [key: string]: unknown
  runId: string
  taskId: string
  title: string
  status: string
  trigger: string
  startedAt: string
  finishedAt: string
  durationMs: number
  roles: RoleRow[]
  waves: WaveRow[]
  errorCount: number
  runtime: RunnerRuntimeConfig
  message?: string
  delivery?: unknown
}

/** Run options; dynamic extras pass through untouched. */
export interface RunOptions {
  [key: string]: unknown
  launcher?: Launcher
  runsRoot?: string
  runId?: string
  timeoutMs?: number
  ctx?: unknown
  onComplete?: (record: RunRecord, runtime: RunnerRuntimeConfig) => unknown | Promise<unknown>
}

function isObjectLike(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isRoleStatus(value: unknown): value is RoleStatus {
  return typeof value === 'string' && (ROLE_STATUSES as readonly string[]).includes(value)
}

/**
 * S8: read the effective settings from the injected execution context. The
 * runner is the first real consumer of the 17-field config card; values are
 * bounded here as a last line of defence for hand-edited profile files.
 */
function runtimeConfigOf(options: RunOptions): RunnerRuntimeConfig {
  const ctx = isObjectLike(options) ? options.ctx : undefined
  const config = isObjectLike(ctx) && isObjectLike(ctx.config) ? ctx.config : {}
  const reportLimit = Number(config.reportLimit)
  const dedupWindowDays = Number(config.dedupWindowDays)
  const pushTimeoutMs = Number(config.pushTimeoutMs)
  const pushRetryCount = Number(config.pushRetryCount)
  return {
    reportLimit: Number.isFinite(reportLimit) && reportLimit >= 15 && reportLimit <= 25 ? Math.floor(reportLimit) : 20,
    dedupWindowDays: Number.isFinite(dedupWindowDays) && dedupWindowDays >= 1 && dedupWindowDays <= 7 ? Math.floor(dedupWindowDays) : 4,
    pushEnabled: config.pushEnabled !== false,
    autoPublish: config.autoPublish !== false,
    notifyOnFailure: config.notifyOnFailure !== false,
    pushChannels: Array.isArray(config.pushChannels) ? config.pushChannels.map(String) : ['feishu'],
    pushTimeoutMs: Number.isFinite(pushTimeoutMs) && pushTimeoutMs >= 1000 && pushTimeoutMs <= 30000 ? Math.floor(pushTimeoutMs) : 10000,
    pushRetryCount: Number.isFinite(pushRetryCount) && pushRetryCount >= 0 && pushRetryCount <= 3 ? Math.floor(pushRetryCount) : 2,
    quietHoursStart: String(config.quietHoursStart || '22:00'),
    quietHoursEnd: String(config.quietHoursEnd || '08:00'),
  }
}

const pad = (n: number): string => String(n).padStart(2, '0')

function stampOf(date: Date): string {
  return date.getUTCFullYear() + pad(date.getUTCMonth() + 1) + pad(date.getUTCDate())
    + '-' + pad(date.getUTCHours()) + pad(date.getUTCMinutes()) + pad(date.getUTCSeconds())
}

const sanitizeId = (value: unknown): string => String(value).replace(/[^a-zA-Z0-9_-]+/g, '-').slice(0, 64)

/** Wave number: a positive integer, defaulting to 1 for anything unset/invalid. */
const normalizeWave = (value: unknown): number => {
  const n = Number(value)
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1
}

function newRunId(taskId: string): string {
  return 'run-' + sanitizeId(taskId) + '-' + stampOf(new Date()) + '-' + randomBytes(2).toString('hex')
}

function normalizeTask(task: unknown): NormalizedTask {
  const t: Record<string, unknown> = isObjectLike(task) ? task : {}
  const taskId = String(t.taskId ?? '').trim()
  const instruction = String(t.instruction ?? '').trim()
  if (!taskId) throw invalidInput('runner: task.taskId is required')
  if (!instruction) throw invalidInput('runner: task.instruction is required')
  const roles = Array.isArray(t.roles) ? t.roles : []
  if (roles.length === 0) throw invalidInput('runner: task.roles must be a non-empty array')
  const seen = new Set<string>()
  const normalized = roles.map((role, index) => {
    const r: Record<string, unknown> = isObjectLike(role) ? role : {}
    const id = String(r.id ?? '').trim()
    if (!id) throw invalidInput('runner: role[' + index + '].id is required')
    if (seen.has(id)) throw invalidInput('runner: duplicate role id ' + id)
    seen.add(id)
    return {
      id,
      wave: normalizeWave(r.wave),
      output: r.output === undefined || r.output === null ? undefined : String(r.output),
      prompt: r.prompt === undefined || r.prompt === null ? undefined : String(r.prompt),
    }
  })
  return {
    taskId,
    instruction,
    title: String(t.title ?? taskId),
    trigger: String(t.trigger ?? 'manual'),
    roles: normalized,
  }
}

interface CoercedRoleResult {
  status: RoleStatus
  message?: string
}

function coerceRoleResult(result: unknown, timedOut: boolean): CoercedRoleResult {
  if (isObjectLike(result) && isRoleStatus(result.status) && result.status !== 'timed_out') {
    return { status: result.status, message: result.message === undefined ? undefined : String(result.message) }
  }
  if (timedOut) return { status: 'timed_out', message: 'runner: timed out' }
  const raw = isObjectLike(result) ? String(result.status) : String(result)
  return { status: 'failed', message: 'runner: launcher returned an invalid result: ' + raw }
}

const roleFailure = (error: unknown, timedOut: boolean): CoercedRoleResult => ({
  status: timedOut ? 'timed_out' : 'failed',
  message: String((isObjectLike(error) && error.message) || error),
})

/** Run status from role statuses: timed_out > blocked_requires_user > failed. */
function runStatusOf(roleStatuses: readonly string[]): string {
  if (roleStatuses.includes('timed_out')) return 'timed_out'
  if (roleStatuses.includes('blocked_requires_user')) return 'blocked_requires_user'
  if (roleStatuses.includes('failed')) return 'failed'
  return 'succeeded'
}

interface WaveContext {
  launcher: Launcher
  runDir: string
  runId: string
  taskId: string
  instruction: string
  timeoutMs: number
}

/**
 * Execute ONE wave: every role in it runs in parallel; the wave owns its own
 * timeout, aborting that wave's shared signal when `timeoutMs` elapses. Returns
 * the per-role rows (with the silent-failure output check already applied) in
 * the wave's declared order.
 */
async function runWave(waveRoles: NormalizedRole[], context: WaveContext): Promise<{ rows: RoleRow[] }> {
  const { launcher, runDir, runId, taskId, instruction, timeoutMs } = context
  let timedOut = false
  const controller = new AbortController()
  const results = new Map<string, CoercedRoleResult>()
  const rolePromises = waveRoles.map((role) => {
    const outputPath = role.output === undefined ? undefined : join(runDir, role.output)
    return Promise.resolve()
      .then(() => launcher({
        role,
        runId,
        taskId,
        instruction: role.prompt ?? instruction,
        cwd: runDir,
        outputPath,
        signal: controller.signal,
      }))
      .then((result) => { results.set(role.id, coerceRoleResult(result, timedOut)) })
      .catch((error: unknown) => { results.set(role.id, roleFailure(error, timedOut)) })
  })

  const aborted = new Promise<string>((resolve) => {
    controller.signal.addEventListener('abort', () => resolve('aborted'), { once: true })
  })
  const timer = setTimeout(() => { timedOut = true; controller.abort() }, timeoutMs)
  try {
    const race = await Promise.race([Promise.all(rolePromises).then(() => 'settled'), aborted])
    if (race === 'aborted' && timedOut) {
      // The wave hit the timeout: unsettled roles become timed_out.
      for (const role of waveRoles) {
        if (!results.has(role.id)) results.set(role.id, { status: 'timed_out', message: 'runner: timed out after ' + timeoutMs + 'ms' })
      }
    }
  } finally {
    clearTimeout(timer)
  }

  return {
    rows: waveRoles.map((role) => {
      const result = results.get(role.id) ?? { status: 'failed', message: 'runner: role never settled' }
      const row: RoleRow = { id: role.id, wave: role.wave, status: result.status }
      if (role.output !== undefined) row.output = role.output
      if (result.message !== undefined) row.message = result.message
      // Silent-failure guard (plan §7): a role that claims success must have
      // produced its declared artifact, or the role is marked failed.
      if (role.output !== undefined && result.status === 'succeeded') {
        row.outputOk = existsSync(join(runDir, role.output))
        if (!row.outputOk) {
          row.status = 'failed'
          row.message = 'runner: declared output missing: ' + role.output
        }
      }
      return row
    }),
  }
}

/**
 * Execute a task's roles as ordered waves (S4). Roles are grouped by their
 * declared `wave` and run in ascending wave order; within a wave every role
 * runs in parallel. Appends one run-level line to runs.jsonl and returns the
 * record (also the persisted value). A task whose roles all share wave 1 keeps
 * the S2 single-wave behaviour and record shape.
 */
export async function runOnce(task: unknown, options: RunOptions = {}): Promise<RunRecord> {
  const t = normalizeTask(task)
  const launcher = options.launcher
  if (typeof launcher !== 'function') throw notConfigured('runner: no launcher configured (bind one via createRunner or options.launcher)')
  const runtimeConfig = runtimeConfigOf(options)
  const runsRoot = options.runsRoot
    ?? (process.env.DTI_RUNS_ROOT && String(process.env.DTI_RUNS_ROOT))
    ?? DEFAULT_RUNS_ROOT
  const runId = options.runId ? sanitizeId(options.runId) || 'run' : newRunId(t.taskId)
  const timeoutMs = Number.isFinite(Number(options.timeoutMs)) && Number(options.timeoutMs) > 0
    ? Number(options.timeoutMs)
    : DEFAULT_TIMEOUT_MS

  const runDir = join(runsRoot, runId)
  mkdirSync(runDir, { recursive: true })
  const startedAt = new Date()

  const waves: WaveRow[] = []
  const rowsById = new Map<string, RoleRow>()
  const waveOrder = [...new Set(t.roles.map((role) => role.wave))].sort((a, b) => a - b)
  for (const waveNo of waveOrder) {
    const waveRoles = t.roles.filter((role) => role.wave === waveNo)
    const { rows } = await runWave(waveRoles, {
      launcher, runDir, runId, taskId: t.taskId, instruction: t.instruction, timeoutMs,
    })
    for (const row of rows) rowsById.set(row.id, row)
    waves.push({ wave: waveNo, status: runStatusOf(rows.map((row) => row.status)), roles: rows.map((row) => row.id) })
  }

  const roleRows = t.roles.map((role) => rowsById.get(role.id) as RoleRow)
  const status = runStatusOf(roleRows.map((row) => row.status))
  const finishedAt = new Date()
  const record: RunRecord = {
    runId,
    taskId: t.taskId,
    title: t.title,
    status,
    trigger: t.trigger,
    startedAt: startedAt.toISOString(),
    finishedAt: finishedAt.toISOString(),
    durationMs: finishedAt.getTime() - startedAt.getTime(),
    roles: roleRows,
    waves,
    errorCount: roleRows.filter((row) => row.status === 'failed' || row.status === 'timed_out').length,
    // S8: the effective settings this run executed under, so the page and the
    // post-run delivery step can prove which config produced the result.
    runtime: runtimeConfig,
  }
  const message = roleRows.find((row) => row.status !== 'succeeded')?.message
  if (message !== undefined) record.message = message

  // A push switch turned off must not emit a delivery; an optional notifier is
  // called only when the config allows it.
  // Delivery is opt-in at three levels: push enabled, auto-publish enabled,
  // and failure notifications enabled when the run actually failed.
  const shouldNotify = runtimeConfig.pushEnabled
    && runtimeConfig.autoPublish
    && (status !== 'failed' || runtimeConfig.notifyOnFailure)
  if (shouldNotify && typeof options.onComplete === 'function') {
    try {
      const delivery = await options.onComplete(record, runtimeConfig)
      if (delivery !== undefined) record.delivery = delivery
    } catch (error) {
      record.delivery = { ok: false, code: 'notify_failed', detail: String((isObjectLike(error) && error.message) || error) }
    }
  }

  appendFileSync(join(runsRoot, 'runs.jsonl'), JSON.stringify(record) + '\n')
  return record
}

/**
 * Bind runner options once (launcher, runsRoot, timeoutMs) for production
 * wiring: the returned function merges per-call options over the bound ones.
 */
export function createRunner(options: RunOptions = {}): (task: unknown, runOptions?: RunOptions) => Promise<RunRecord> {
  return (task: unknown, runOptions: RunOptions = {}) => runOnce(task, { ...options, ...runOptions })
}
