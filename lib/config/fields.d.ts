/** Connection block: the push gate and the optional destination chat id. */
export declare const connectionFields: {
    feishuHomeChatId: import("@deepseek-ai/schemastery").Schema<string>;
};
export declare const preferenceFields: {
    pushEnabled: import("@deepseek-ai/schemastery").Schema<boolean>;
    defaultWorkspace: import("@deepseek-ai/schemastery").Schema<string>;
    runTimeoutMinutes: import("@deepseek-ai/schemastery").Schema<number>;
    idleTimeoutMinutes: import("@deepseek-ai/schemastery").Schema<number>;
    maxSteps: import("@deepseek-ai/schemastery").Schema<number>;
    maxToolCalls: import("@deepseek-ai/schemastery").Schema<number>;
    inAppNotify: import("@deepseek-ai/schemastery").Schema<boolean>;
};
/** Defaults for the connection block, kept in sync with the schema above. */
export declare const DEFAULTS_CONNECTION: Readonly<{
    feishuHomeChatId: "";
}>;
/** Defaults for the preference block, kept in sync with the schema above. */
export declare const DEFAULTS_PREFERENCES: Readonly<{
    pushEnabled: true;
    defaultWorkspace: "";
    runTimeoutMinutes: 60;
    idleTimeoutMinutes: 5;
    maxSteps: 300;
    maxToolCalls: 1200;
    inAppNotify: true;
}>;
