/**
 * Typed page-host errors. Every error carries a stable machine code and an HTTP
 * status so the route layer never invents a status from a message string.
 */
import { type ErrorCode } from './contract.js';
export interface PageErrorOptions {
    status?: number;
    reason?: string;
    details?: Record<string, unknown>;
    cause?: unknown;
}
export declare class PageError extends Error {
    readonly code: ErrorCode | string;
    readonly status: number;
    readonly reason?: string;
    readonly details?: Record<string, unknown>;
    constructor(code: ErrorCode | string, message: string, options?: PageErrorOptions);
}
export declare function badRequest(reason: string, options?: PageErrorOptions): PageError;
export declare function notFound(code: ErrorCode | string, reason: string, options?: PageErrorOptions): PageError;
export declare function unavailable(code: ErrorCode | string, reason: string, options?: PageErrorOptions): PageError;
export declare function bodyTooLarge(): PageError;
export declare function invalidJson(): PageError;
/** Serialize any thrown value into the stable `{ error, reason }` response body. */
export declare function errorResponse(error: unknown): {
    status: number;
    body: Record<string, unknown>;
};
