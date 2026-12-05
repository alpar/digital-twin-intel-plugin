/**
 * Single source of truth for the page host contract: route paths, body limits,
 * paging clamps and error codes. The route table, services and tests import
 * from here so a path or limit can never drift between the two halves.
 */

/** Sidebar row id, shared with the browser half. */
export const PANEL_ID = 'dti-daily'

/** Plugin entry name. */
export const PLUGIN_NAME = 'dti-daily-page'

/** URL prefix the browser half fetches; drift = the page never loads (test pins both). */
export const PAGE_ROUTE = '/dti-page'

/** Request body cap. Refused before buffering so a huge body cannot exhaust memory. */
export const MAX_BODY_BYTES = 64 * 1024

/** Paging and window clamps. `max` is enforced on the query string, not the UI. */
export const PAGE_LIMITS = {
  reports: { min: 1, max: 120, default: 20, maxWindowDays: 0 },
  runs: { min: 1, max: 200, default: 40 },
  runHistory: { min: 1, max: 100, default: 20 },
  maxReports: { default: 60, min: 5, max: 200 },
  maxRuns: { default: 40, min: 5, max: 500 },
} as const

/** All machine-readable error codes the page host may return. */
export const ERROR_CODES = {
  unauthorized: 'unauthorized',
  forbidden: 'forbidden',
  methodNotAllowed: 'method_not_allowed',
  badRequest: 'bad_request',
  invalidJson: 'invalid_json',
  bodyTooLarge: 'body_too_large',
  notFound: 'not_found',
  invalidRequest: 'invalid_request',
  readFailed: 'read_failed',
  reportNotFound: 'report_not_found',
  runNotFound: 'run_not_found',
  taskNotFound: 'task_not_found',
  templateNotFound: 'template_not_found',
  templateHasNoTiming: 'template_has_no_timing',
  cancelUnavailable: 'cancel_unavailable',
  cancelFailed: 'cancel_failed',
  scheduleUnavailable: 'schedule_unavailable',
  patchFailed: 'patch_failed',
  saveFailed: 'save_failed',
  createFailed: 'create_failed',
  copyFailed: 'copy_failed',
  hibernateFailed: 'hibernate_failed',
  syncFailed: 'sync_failed',
  unknownAction: 'unknown_action',
  actionFailed: 'action_failed',
  templateCreateFailed: 'template_create_failed',
} as const

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES]

/** Default HTTP status for each error code. Callers may override when a code maps contextually. */
export const ERROR_STATUS: Readonly<Record<string, number>> = {
  [ERROR_CODES.unauthorized]: 401,
  [ERROR_CODES.forbidden]: 403,
  [ERROR_CODES.methodNotAllowed]: 405,
  [ERROR_CODES.badRequest]: 400,
  [ERROR_CODES.invalidJson]: 400,
  [ERROR_CODES.bodyTooLarge]: 413,
  [ERROR_CODES.notFound]: 404,
  [ERROR_CODES.invalidRequest]: 400,
  [ERROR_CODES.readFailed]: 500,
  [ERROR_CODES.reportNotFound]: 404,
  [ERROR_CODES.runNotFound]: 404,
  [ERROR_CODES.taskNotFound]: 404,
  [ERROR_CODES.templateNotFound]: 404,
  [ERROR_CODES.templateHasNoTiming]: 422,
  [ERROR_CODES.cancelUnavailable]: 503,
  [ERROR_CODES.cancelFailed]: 422,
  [ERROR_CODES.scheduleUnavailable]: 503,
  [ERROR_CODES.patchFailed]: 400,
  [ERROR_CODES.saveFailed]: 422,
  [ERROR_CODES.createFailed]: 422,
  [ERROR_CODES.copyFailed]: 422,
  [ERROR_CODES.hibernateFailed]: 422,
  [ERROR_CODES.syncFailed]: 422,
  [ERROR_CODES.unknownAction]: 400,
  [ERROR_CODES.actionFailed]: 422,
  [ERROR_CODES.templateCreateFailed]: 422,
}

/** Push verdict codes shared by the automation layer and the settings card. */
export const PUSH_VERDICTS = {
  pushDisabled: 'push_disabled',
  channelDisabled: 'channel_disabled',
  quietHours: 'quiet_hours',
  notConfigured: 'not_configured',
  invalidWebhook: 'invalid_webhook',
  authFailed: 'auth_failed',
  timeout: 'timeout',
  network: 'network',
  rejected: 'rejected',
  sent: 'sent',
} as const

export type PushVerdict = (typeof PUSH_VERDICTS)[keyof typeof PUSH_VERDICTS]

/** Feishu connection modes. */
export const FEISHU_MODES = ['webhook', 'app'] as const
export type FeishuMode = (typeof FEISHU_MODES)[number]

/** Feishu domains supported by the open platform. */
export const FEISHU_DOMAINS = ['feishu', 'lark'] as const
export type FeishuDomain = (typeof FEISHU_DOMAINS)[number]

/** Validation patterns shared by the server and the settings card. */
export const FEISHU_PATTERNS = {
  appId: /^cli_[A-Za-z0-9]+$/,
  webhook: /^https:\/\/open\.(feishu\.cn|larksuite\.com)\/open-apis\/bot\/v2\/hook\//,
  chatId: /^oc_/,
  domain: /^(feishu|lark)$/,
  time: /^([01]\d|2[0-3]):[0-5]\d$/,
} as const

/** Clamp a numeric query parameter to a declared paging window. */
export function clampPageLimit(value: unknown, limits: { min: number; max: number; default: number }): number {
  const parsed = Number(value)
  if (!Number.isFinite(parsed) || parsed <= 0) return limits.default
  return Math.max(limits.min, Math.min(limits.max, Math.trunc(parsed)))
}
