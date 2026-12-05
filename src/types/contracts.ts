/**
 * Shared contract types for host-side consumers.
 *
 * Kept as type-only re-exports so a module can depend on the vocabulary
 * without pulling a runtime import (and without creating a cycle between the
 * page, feishu and automation layers).
 */
export type {
  ErrorCode,
  FeishuDomain,
  FeishuMode,
  PushVerdict,
} from '../plugin-page/contract.js'
export type {
  PageHandler,
  PageHandlerOptions,
  PageRequest,
  PageTaskRow,
} from '../plugin-page/service/context.js'
export type { FeishuStatus, FeishuConnectInput, FeishuTestResult } from '../feishu/service.js'
export type { DtiRuntimeConfig } from '../config/index.js'
