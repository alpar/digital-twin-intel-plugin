/**
 * DTI run status model. Pure functions, no DSH imports.
 *
 * CapGen settles a run from the agent's turn-boundary reason via `outcomeOf`.
 * DTI's execution lives in the host schedule service, so the plugin cannot see
 * the raw turn event. What it can own is the *outcome vocabulary* and the rules
 * that map an observed signal to a terminal status, plus the idempotency key
 * that stops a late duplicate delivery from second-settling a run.
 *
 * Pipeline writers and the page read the same module, so "success/failed/unknown"
 * means one thing everywhere.
 */

/** Active statuses: a run with one of these may still change. */
export const ACTIVE = ['queued', 'starting', 'running']
/** Terminal statuses: once written, a status is immutable. */
export const TERMINAL = ['succeeded', 'failed', 'canceled', 'timed_out', 'blocked_requires_user', 'unknown_after_restart']
export const STATUSES = [...ACTIVE, ...TERMINAL]

export function isActive(status) {
  return ACTIVE.includes(String(status))
}

export function isTerminal(status) {
  return TERMINAL.includes(String(status))
}

/**
 * Map an observed turn-end signal to a terminal status (CapGen `outcomeOf`
 * parity, trimmed to signals a DTI pipeline can actually observe).
 *
 * @param {object} signal
 * @param {string} [signal.kind]      'completed'|'error'|'max-tokens'|'blocked'|'interrupted'|'aborted'
 * @param {boolean} [signal.blocked]  a policy guard denied the run
 * @param {boolean} [signal.hasTurnBoundary] true when a durable turn end was observed
 * @param {boolean} [signal.timeout]  an abort carried a timeout reason
 */
export function outcomeOf(signal = {}) {
  const s = signal && typeof signal === 'object' ? signal : {}
  if (s.blocked === true) return 'blocked_requires_user'
  if (s.hasTurnBoundary !== true) return 'unknown_after_restart'
  switch (String(s.kind)) {
    case 'completed': return 'succeeded'
    case 'blocked': return 'blocked_requires_user'
    case 'error':
    case 'max-tokens': return 'failed'
    case 'interrupted':
    case 'forked': return 'unknown_after_restart'
    case 'aborted': return s.timeout === true ? 'timed_out' : 'canceled'
    default: return 'failed'
  }
}

/**
 * Idempotency key for one scheduled occurrence. Stable across process restarts
 * and independent of object key order, so a redelivered occurrence maps to the
 * same run and cannot be appended twice.
 */
export function occurrenceKeyOf(profileKey, taskId, scheduleVersion, scheduledFor) {
  return [profileKey, taskId, scheduleVersion, scheduledFor].map(part => String(part ?? '')).join(':')
}

/** A stable, short digest of a trigger definition (used as scheduleVersion). */
export function scheduleVersionOf(trigger) {
  const t = trigger && typeof trigger === 'object' ? trigger : {}
  const canonical = JSON.stringify({
    cadence: String(t.cadence ?? ''),
    time: String(t.time ?? ''),
    timeZone: String(t.timeZone ?? ''),
    weekdays: Array.isArray(t.weekdays) ? [...t.weekdays].sort((a, b) => a - b) : undefined,
    dayOfMonth: t.dayOfMonth ?? undefined,
  })
  let hash = 2166136261
  for (let i = 0; i < canonical.length; i += 1) {
    hash ^= canonical.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}

/**
 * Canonicalize the many status spellings written by the pipeline scripts, the
 * host schedule, and older records into the vocabulary above. Page statistics,
 * heatmap, and alerts all read through this so `success`, `passed`, and
 * `succeeded` can never split the same run into different buckets.
 */
const STATUS_ALIASES = {
  success: 'succeeded',
  succeeded: 'succeeded',
  ok: 'succeeded',
  passed: 'succeeded',
  done: 'succeeded',
  failed: 'failed',
  error: 'failed',
  errored: 'failed',
  canceled: 'canceled',
  cancelled: 'canceled',
  timed_out: 'timed_out',
  timeout: 'timed_out',
  blocked_requires_user: 'blocked_requires_user',
  unknown_after_restart: 'unknown_after_restart',
  queued: 'queued',
  starting: 'starting',
  running: 'running',
}

export function normalizeRunStatus(value) {
  const raw = String(value ?? '').trim().toLowerCase()
  return STATUS_ALIASES[raw] ?? (isTerminal(raw) || isActive(raw) ? raw : 'unknown')
}

/** Terminal status wins: a late write cannot downgrade a settled run. */
export function settle(current, next) {
  if (isTerminal(current)) return current
  return isTerminal(next) ? next : (next || current)
}
