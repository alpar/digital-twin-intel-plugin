/**
 * Typed page-host errors. Every error carries a stable machine code and an HTTP
 * status so the route layer never invents a status from a message string.
 */
import { ERROR_CODES, ERROR_STATUS, type ErrorCode } from './contract.js'

export interface PageErrorOptions {
  status?: number
  reason?: string
  details?: Record<string, unknown>
  cause?: unknown
}

export class PageError extends Error {
  readonly code: ErrorCode | string
  readonly status: number
  readonly reason?: string
  readonly details?: Record<string, unknown>

  constructor(code: ErrorCode | string, message: string, options: PageErrorOptions = {}) {
    super(message, options.cause === undefined ? undefined : { cause: options.cause })
    this.name = 'PageError'
    this.code = code
    this.status = options.status ?? ERROR_STATUS[code] ?? 500
    this.reason = options.reason
    this.details = options.details
  }
}

export function badRequest(reason: string, options: PageErrorOptions = {}): PageError {
  return new PageError(ERROR_CODES.invalidRequest, reason, { status: 400, reason, ...options })
}

export function notFound(code: ErrorCode | string, reason: string, options: PageErrorOptions = {}): PageError {
  return new PageError(code, reason, { status: 404, reason, ...options })
}

export function unavailable(code: ErrorCode | string, reason: string, options: PageErrorOptions = {}): PageError {
  return new PageError(code, reason, { status: 503, reason, ...options })
}

export function bodyTooLarge(): PageError {
  return new PageError(ERROR_CODES.bodyTooLarge, 'request body exceeds the JSON body cap', { status: 413 })
}

export function invalidJson(): PageError {
  return new PageError(ERROR_CODES.invalidJson, 'request body is not valid JSON', { status: 400 })
}

/** Serialize any thrown value into the stable `{ error, reason }` response body. */
export function errorResponse(error: unknown): { status: number; body: Record<string, unknown> } {
  if (error instanceof PageError) {
    return {
      status: error.status,
      body: {
        error: error.code,
        ...(error.reason === undefined ? {} : { reason: error.reason }),
        ...(error.details === undefined ? {} : { details: error.details }),
      },
    }
  }
  const candidate = error as { status?: unknown; code?: unknown; message?: unknown } | undefined
  const status = Number(candidate?.status) || 500
  const code = status === 500 ? ERROR_CODES.readFailed : String(candidate?.code || ERROR_CODES.badRequest)
  const reason = candidate?.message === undefined ? String(error) : String(candidate.message)
  return { status, body: { error: code, reason } }
}
