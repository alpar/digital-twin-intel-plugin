/** Connection block: channel endpoints and the app identity. */
export declare const connectionFields: {
    feishuWebhook: import("@deepseek-ai/schemastery").Schema<string>;
    feishuAppId: import("@deepseek-ai/schemastery").Schema<string>;
    feishuAppSecretRef: import("@deepseek-ai/schemastery").Schema<string>;
    feishuHomeChatId: import("@deepseek-ai/schemastery").Schema<string>;
    feishuDomain: import("@deepseek-ai/schemastery").Schema<string>;
    feishuAtAll: import("@deepseek-ai/schemastery").Schema<boolean>;
};
/** Preference block: push switches, report window, schedules and quiet hours. */
export declare const preferenceFields: {
    pushEnabled: import("@deepseek-ai/schemastery").Schema<boolean>;
    pushChannels: import("@deepseek-ai/schemastery").Schema<unknown[]>;
    pushTimeoutMs: import("@deepseek-ai/schemastery").Schema<number>;
    pushRetryCount: import("@deepseek-ai/schemastery").Schema<number>;
    quietHoursStart: import("@deepseek-ai/schemastery").Schema<string>;
    quietHoursEnd: import("@deepseek-ai/schemastery").Schema<string>;
    reportLimit: import("@deepseek-ai/schemastery").Schema<number>;
    dedupWindowDays: import("@deepseek-ai/schemastery").Schema<number>;
    autoPublish: import("@deepseek-ai/schemastery").Schema<boolean>;
    notifyOnFailure: import("@deepseek-ai/schemastery").Schema<boolean>;
    dailySchedule: import("@deepseek-ai/schemastery").Schema<string>;
    weeklySchedule: import("@deepseek-ai/schemastery").Schema<string>;
};
export declare const ConnectionConfig: import("@deepseek-ai/schemastery").Schema<Record<string, unknown>>;
export declare const PreferenceConfig: import("@deepseek-ai/schemastery").Schema<Record<string, unknown>>;
/** Defaults for the connection block, kept in sync with the schema above. */
export declare const DEFAULTS_CONNECTION: Readonly<{
    feishuWebhook: "";
    feishuAppId: "";
    feishuAppSecretRef: "FEISHU_APP_SECRET";
    feishuHomeChatId: "";
    feishuDomain: "feishu";
    feishuAtAll: false;
}>;
/** Defaults for the preference block, kept in sync with the schema above. */
export declare const DEFAULTS_PREFERENCES: Readonly<{
    pushEnabled: true;
    pushChannels: string[];
    pushTimeoutMs: 10000;
    pushRetryCount: 2;
    quietHoursStart: "22:00";
    quietHoursEnd: "08:00";
    reportLimit: 20;
    dedupWindowDays: 4;
    autoPublish: true;
    notifyOnFailure: true;
    dailySchedule: "08:00";
    weeklySchedule: "MON 09:00";
}>;
