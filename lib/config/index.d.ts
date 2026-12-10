export declare const name = "dti-config";
/**
 * Two editable fields, both `.volatile()`: the push gate and the destination
 * chat id. `.volatile()` is required or the host skips the settings row, and
 * each field carries a description so the schema self-describes.
 */
export declare const Config: import("@deepseek-ai/schemastery").Schema<Record<string, unknown>>;
/** Runtime snapshot shape; matches every field declared above. */
export interface DtiRuntimeConfig {
    pushEnabled: boolean;
    feishuHomeChatId: string;
    defaultWorkspace: string;
    runTimeoutMinutes: number;
    idleTimeoutMinutes: number;
    maxSteps: number;
    maxToolCalls: number;
    inAppNotify: boolean;
}
/**
 * Live task settings for the task model: getters keep limit/notification
 * defaults current even though the task service is created once.
 */
export declare function taskSettingsFromRuntime(): Record<string, unknown>;
/** Read the latest effective config (defensive copy). */
export declare function getRuntimeConfig(): DtiRuntimeConfig;
interface ProvideCapableContext {
    provide?: (name: string, value: unknown) => void;
}
export declare function apply(ctx: ProvideCapableContext | undefined, config: Partial<DtiRuntimeConfig> | undefined): DtiRuntimeConfig;
export {};
