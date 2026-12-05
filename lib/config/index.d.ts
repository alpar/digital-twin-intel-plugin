import { ConnectionConfig, PreferenceConfig } from './fields.js';
export declare const name = "dti-config";
/**
 * Every editable field is .volatile(): without it the settings entry is skipped
 * by describe() and the detail-page card disappears without an error.
 *
 * Ranges are enforced in `fields.ts`, not only in the UI. A profile file edited
 * by hand bypasses the form, so the schema has to be the last line of defence.
 * Every field also carries a .description() so the schema is self-describing.
 *
 * The schema is composed from two blocks so the connection workflow and the
 * push preferences can evolve independently while the host still sees the one
 * historical `Config` object with the same 18 fields.
 */
export declare const Config: import("@deepseek-ai/schemastery").Schema<Record<string, unknown>>;
export { ConnectionConfig, PreferenceConfig };
/** Runtime snapshot shape; matches every field declared above. */
export interface DtiRuntimeConfig {
    pushEnabled: boolean;
    pushChannels: string[];
    pushTimeoutMs: number;
    pushRetryCount: number;
    quietHoursStart: string;
    quietHoursEnd: string;
    feishuWebhook: string;
    feishuAppId: string;
    feishuAppSecretRef: string;
    feishuHomeChatId: string;
    feishuDomain: 'feishu' | 'lark';
    feishuAtAll: boolean;
    reportLimit: number;
    dedupWindowDays: number;
    autoPublish: boolean;
    notifyOnFailure: boolean;
    dailySchedule: string;
    weeklySchedule: string;
}
/** Read the latest effective config (defensive copy). */
export declare function getRuntimeConfig(): DtiRuntimeConfig;
interface ProvideCapableContext {
    provide?: (name: string, value: unknown) => void;
}
/**
 * Publish the settings for execution consumers. `ctx.provide` is the service
 * lookup for hosts that support it; the module snapshot covers the preset-row
 * case where the config row is mounted under a different plugin context.
 */
export declare function apply(ctx: ProvideCapableContext | undefined, config: Partial<DtiRuntimeConfig> | undefined): DtiRuntimeConfig;
/**
 * Merge a partial patch into the runtime snapshot. The settings card owns the
 * durable form; this bridge exists so an in-page action (Feishu "connect")
 * takes effect for execution consumers in the same process immediately.
 */
export declare function updateRuntimeConfig(patch: Partial<DtiRuntimeConfig>): DtiRuntimeConfig;
