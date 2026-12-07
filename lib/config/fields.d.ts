/** Connection block: the push gate and the optional destination chat id. */
export declare const connectionFields: {
    feishuHomeChatId: import("@deepseek-ai/schemastery").Schema<string>;
};
export declare const preferenceFields: {
    pushEnabled: import("@deepseek-ai/schemastery").Schema<boolean>;
};
/** Defaults for the connection block, kept in sync with the schema above. */
export declare const DEFAULTS_CONNECTION: Readonly<{
    feishuHomeChatId: "";
}>;
/** Defaults for the preference block, kept in sync with the schema above. */
export declare const DEFAULTS_PREFERENCES: Readonly<{
    pushEnabled: true;
}>;
