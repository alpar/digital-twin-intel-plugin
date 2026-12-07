/**
 * Typed error codes for the DTi Intel plugin.
 *
 * Callers (and the agent itself) need to branch on WHY something failed, not
 * parse an English sentence. Three classes cover every failure this plugin has:
 *   INVALID_INPUT   - the caller passed something the plugin refuses
 *   NOT_CONFIGURED  - a required setting or credential is missing
 *   UPSTREAM        - the host service (schedule / credentials) failed
 */
export const ErrorCode = {
  INVALID_INPUT: 'INVALID_INPUT',
  NOT_CONFIGURED: 'NOT_CONFIGURED',
  UPSTREAM: 'UPSTREAM',
} as const

/** The error every DDI module throws; `code` is one of `ErrorCode`. */
export class DdiError extends Error {
  code: string
  detail?: unknown

  constructor(code: string, message: string, detail?: unknown) {
    super(message)
    this.name = 'DdiError'
    this.code = code
    if (detail !== undefined) this.detail = detail
  }
}

export function invalidInput(message: string, detail?: unknown): DdiError {
  return new DdiError(ErrorCode.INVALID_INPUT, message, detail)
}

export function notConfigured(message: string, detail?: unknown): DdiError {
  return new DdiError(ErrorCode.NOT_CONFIGURED, message, detail)
}

export function upstream(message: string, detail?: unknown): DdiError {
  return new DdiError(ErrorCode.UPSTREAM, message, detail)
}

/** Best-effort message of an arbitrary thrown value, matching JS property coercion. */
function messageOf(error: unknown): string {
  if (typeof error === 'object' && error !== null) {
    const message = (error as { message?: unknown }).message
    if (message) return String(message)
  }
  return String(error)
}

/** Wrap a host-service call so its failures carry the UPSTREAM code. */
export async function guardUpstream<T>(label: string, run: () => T | Promise<T>): Promise<T> {
  try {
    return await run()
  } catch (error) {
    if (error instanceof DdiError) throw error
    throw upstream(label + ' failed: ' + messageOf(error))
  }
}
