/**
 * Single source of truth for the page host contract: route paths, body limits,
 * paging clamps and error codes. The route table, services and tests import
 * from here so a path or limit can never drift between the two halves.
 */
/** Sidebar row id, shared with the browser half. */
export declare const PANEL_ID = "dti-daily";
/** Plugin entry name. */
export declare const PLUGIN_NAME = "dti-daily-page";
/** URL prefix the browser half fetches; drift = the page never loads (test pins both). */
export declare const PAGE_ROUTE = "/dti-page";
/** Request body cap. Refused before buffering so a huge body cannot exhaust memory. */
export declare const MAX_BODY_BYTES: number;
/** Paging and window clamps. `max` is enforced on the query string, not the UI. */
export declare const PAGE_LIMITS: {
    readonly reports: {
        readonly min: 1;
        readonly max: 120;
        readonly default: 20;
        readonly maxWindowDays: 0;
    };
    readonly runs: {
        readonly min: 1;
        readonly max: 200;
        readonly default: 40;
    };
    readonly runHistory: {
        readonly min: 1;
        readonly max: 100;
        readonly default: 20;
    };
    readonly maxReports: {
        readonly default: 60;
        readonly min: 5;
        readonly max: 200;
    };
    readonly maxRuns: {
        readonly default: 40;
        readonly min: 5;
        readonly max: 500;
    };
};
/** All machine-readable error codes the page host may return. */
export declare const ERROR_CODES: {
    readonly unauthorized: "unauthorized";
    readonly forbidden: "forbidden";
    readonly methodNotAllowed: "method_not_allowed";
    readonly badRequest: "bad_request";
    readonly invalidJson: "invalid_json";
    readonly bodyTooLarge: "body_too_large";
    readonly notFound: "not_found";
    readonly invalidRequest: "invalid_request";
    readonly readFailed: "read_failed";
    readonly reportNotFound: "report_not_found";
    readonly runNotFound: "run_not_found";
    readonly taskNotFound: "task_not_found";
    readonly templateNotFound: "template_not_found";
    readonly templateHasNoTiming: "template_has_no_timing";
    readonly cancelUnavailable: "cancel_unavailable";
    readonly cancelFailed: "cancel_failed";
    readonly scheduleUnavailable: "schedule_unavailable";
    readonly patchFailed: "patch_failed";
    readonly saveFailed: "save_failed";
    readonly createFailed: "create_failed";
    readonly copyFailed: "copy_failed";
    readonly hibernateFailed: "hibernate_failed";
    readonly syncFailed: "sync_failed";
    readonly unknownAction: "unknown_action";
    readonly actionFailed: "action_failed";
    readonly templateCreateFailed: "template_create_failed";
};
export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];
/** Default HTTP status for each error code. Callers may override when a code maps contextually. */
export declare const ERROR_STATUS: Readonly<Record<string, number>>;
/** Push verdict codes shared by the automation layer and the settings card. */
export declare const PUSH_VERDICTS: {
    readonly pushDisabled: "push_disabled";
    readonly channelDisabled: "channel_disabled";
    readonly quietHours: "quiet_hours";
    readonly notConfigured: "not_configured";
    readonly invalidWebhook: "invalid_webhook";
    readonly authFailed: "auth_failed";
    readonly timeout: "timeout";
    readonly network: "network";
    readonly rejected: "rejected";
    readonly sent: "sent";
};
export type PushVerdict = (typeof PUSH_VERDICTS)[keyof typeof PUSH_VERDICTS];
/** Feishu connection modes. */
export declare const FEISHU_MODES: readonly ["webhook", "app"];
export type FeishuMode = (typeof FEISHU_MODES)[number];
/** Feishu domains supported by the open platform. */
export declare const FEISHU_DOMAINS: readonly ["feishu", "lark"];
export type FeishuDomain = (typeof FEISHU_DOMAINS)[number];
/** Validation patterns shared by the server and the settings card. */
export declare const FEISHU_PATTERNS: {
    readonly appId: RegExp;
    readonly webhook: RegExp;
    readonly chatId: RegExp;
    readonly domain: RegExp;
    readonly time: RegExp;
};
/** Clamp a numeric query parameter to a declared paging window. */
export declare function clampPageLimit(value: unknown, limits: {
    min: number;
    max: number;
    default: number;
}): number;
