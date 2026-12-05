/**
 * Feishu (Lark) HTTP client — pure fetch, no SDK.
 *
 * The plugin only needs outbound calls: tenant token, bot identity and one IM
 * message. Keeping this module free of host imports makes it testable with a
 * fake fetch, and means the plugin never pays for the inbound websocket SDK.
 */
import type { FeishuDomain } from '../plugin-page/contract.js';
export interface FeishuHttpOptions {
    domain?: FeishuDomain;
    fetchImpl?: typeof fetch;
    timeoutMs?: number;
}
export interface FeishuResult<T = undefined> {
    ok: boolean;
    code: string;
    detail?: string;
    data?: T;
}
export interface TenantToken {
    token: string;
    expiresIn: number;
}
export interface BotInfo {
    name: string;
    openId?: string;
}
export declare function feishuBaseUrl(domain: FeishuDomain | undefined): string;
/** Exchange app id + secret for a tenant access token. */
export declare function getTenantToken(appId: string, appSecret: string, options?: FeishuHttpOptions): Promise<FeishuResult<TenantToken>>;
/** Read the bot identity for the connected app; used by the status card. */
export declare function getBotInfo(token: string, options?: FeishuHttpOptions): Promise<FeishuResult<BotInfo>>;
/** Send one interactive card to a chat through the IM API. */
export declare function sendMessage(token: string, chatId: string, card: unknown, options?: FeishuHttpOptions): Promise<FeishuResult<{
    messageId?: string;
}>>;
/** One-shot app-mode delivery: token -> IM message. */
export declare function sendAppCard(input: {
    appId: string;
    appSecret: string;
    chatId: string;
    card: unknown;
    options?: FeishuHttpOptions;
}): Promise<FeishuResult<{
    messageId?: string;
}>>;
/**
 * Deliver one interactive card through a group-bot webhook. Kept here beside
 * the app-mode client so both transports share one timeout/verdict vocabulary.
 */
export declare function sendWebhookCard(webhook: string, card: unknown, options?: FeishuHttpOptions): Promise<FeishuResult>;
