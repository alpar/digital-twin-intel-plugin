/**
 * Feishu (Lark) webhook delivery.
 *
 * Credentials live in the plugin config, not in a task: one workspace has one
 * bot. A task only carries a boolean, so turning push on or off never copies a
 * secret into a task record.
 *
 * The webhook is called from the host process; nothing here writes to disk.
 */
/**
 * One card bullet. The fields mirror the report digest, so the card shows the
 * same hierarchy the HTML page does instead of a flat list of titles.
 */
export interface CardItem {
    [key: string]: unknown;
    title?: unknown;
    source?: unknown;
    /** One-line impact: why the item matters. */
    impact?: unknown;
    /** Caveat or scope note. */
    note?: unknown;
    /** Event date shown next to the source. */
    date?: unknown;
    /** Evidence grade: 一手 / 二手 / 聚合 / 转述. */
    grade?: unknown;
}
/** Input accepted by `buildCard`; every field is normalized below. */
export interface CardInput {
    [key: string]: unknown;
    status?: unknown;
    summary?: unknown;
    body?: unknown;
    items?: unknown;
    subtitle?: unknown;
    date?: unknown;
    url?: unknown;
    title?: unknown;
    atAll?: unknown;
}
/** The interactive card payload Feishu accepts. */
export interface FeishuCard {
    msg_type: 'interactive';
    card: {
        config: {
            wide_screen_mode: boolean;
        };
        header: {
            title: {
                tag: 'plain_text';
                content: string;
            };
            template: string;
        };
        elements: Array<Record<string, unknown>>;
    };
}
/** Push settings consumed from the plugin config snapshot. */
export interface PushConfig {
    [key: string]: unknown;
    pushEnabled?: unknown;
    pushChannels?: unknown;
    pushTimeoutMs?: unknown;
    pushRetryCount?: unknown;
    quietHoursStart?: unknown;
    quietHoursEnd?: unknown;
}
/** Options for `send`; `config` is the settings card snapshot. */
export interface SendOptions {
    config?: unknown;
    now?: unknown;
    fetch?: unknown;
}
/** Delivery verdict; a failed push never throws. */
export interface SendVerdict {
    ok: boolean;
    code: string;
    detail?: string;
}
/** Build an interactive card with clear hierarchy: summary, top items, meta. */
export declare function buildCard(input?: CardInput): FeishuCard;
/**
 * Deliver one message. Returns a verdict instead of throwing so the caller can
 * record a failed push on the run without losing the run itself.
 */
export declare function send(webhook: unknown, payload: unknown, options?: SendOptions): Promise<SendVerdict>;
