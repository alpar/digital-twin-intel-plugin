/**
 * Feishu connection service: validate, save, test and disconnect.
 *
 * Mirrors the feishu-im plugin's flow without its inbound SDK: the settings
 * card can see whether the bot is usable, switch between webhook and app mode,
 * prove the outbound link with one test message, and reset to "not connected".
 * Secrets are write-only from the UI's perspective: they go to the credential
 * provider and never come back in a response.
 */
import { type FeishuDomain, type FeishuMode } from '../plugin-page/contract.js';
export interface FeishuConfigSnapshot {
    feishuWebhook: string;
    feishuAppId: string;
    feishuHomeChatId: string;
    feishuDomain: FeishuDomain;
    feishuAppSecretRef: string;
    pushTimeoutMs: number;
    pushRetryCount: number;
    quietHoursStart: string;
    quietHoursEnd: string;
}
export interface CredentialView {
    configured: boolean;
    writable: boolean;
    masked?: string;
}
export interface CredentialStore {
    describe(ref: string): Promise<CredentialView> | CredentialView;
    set(ref: string, value: string): Promise<void> | void;
    unset(ref: string): Promise<void> | void;
    resolve(ref: string): Promise<{
        value: string;
    } | undefined> | {
        value: string;
    } | undefined;
}
export interface FeishuStatus {
    mode: FeishuMode;
    configured: boolean;
    verifiedAt: string;
    botName: string;
    domain: FeishuDomain;
    webhookMasked: string;
    secret: {
        configured: boolean;
        writable: boolean;
    };
}
export interface FeishuConnectInput {
    mode?: unknown;
    webhook?: unknown;
    appId?: unknown;
    appSecret?: unknown;
    domain?: unknown;
    chatId?: unknown;
}
export interface FeishuTestResult {
    ok: boolean;
    code: string;
    detail?: string;
    status?: FeishuStatus;
}
export interface FeishuConnectResult {
    ok: boolean;
    code: string;
    detail?: string;
    status?: FeishuStatus;
}
export interface FeishuServiceDeps {
    pipelineRoot: string;
    getConfig: () => FeishuConfigSnapshot;
    updateConfig: (patch: Partial<FeishuConfigSnapshot>) => void | Promise<void>;
    credentials: CredentialStore;
    fetchImpl?: typeof fetch;
    now?: () => Date;
    buildCard?: (input: {
        title: string;
        body: string;
    }) => unknown;
}
export interface FeishuService {
    status(): Promise<FeishuStatus>;
    connect(input: FeishuConnectInput): Promise<FeishuConnectResult>;
    test(): Promise<FeishuTestResult>;
    disconnect(): Promise<{
        ok: boolean;
        status: FeishuStatus;
    }>;
}
/** Validation results are error strings; undefined means valid. */
export declare function validateAppId(value: unknown): string | undefined;
export declare function validateAppSecret(value: unknown): string | undefined;
export declare function validateWebhook(value: unknown): string | undefined;
export declare function validateChatId(value: unknown): string | undefined;
export declare function validateDomain(value: unknown): string | undefined;
export declare function validateQuietHours(start: unknown, end: unknown): string | undefined;
/** Mask a webhook while keeping enough shape to recognise it. */
export declare function maskWebhook(value: unknown): string;
/** Build one service bound to a pipeline root, config view and credential store. */
export declare function createFeishuService(deps: FeishuServiceDeps): FeishuService;
