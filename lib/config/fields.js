/**
 * Field definitions for the DTI settings schema.
 *
 * The settings page has one "connection" section: the global push gate plus the
 * Feishu target chat id. Everything else is owned by the runtime script
 * (`dsh_feishu_send.mjs`, app IM mode via ~/.dsh/feishu-im/state.json) and by
 * each task's own notification settings, so it is not stored here.
 *
 * Every editable field must be `.volatile()` or the host skips the settings row.
 */
import z from '@deepseek-ai/schemastery';
/** Connection block: the push gate and the optional destination chat id. */
export const connectionFields = {
    feishuHomeChatId: z.string().default('').volatile().description('飞书群 chat_id，以 oc_ 开头；留空用 feishu-im 插件默认群'),
};
export const preferenceFields = {
    pushEnabled: z.boolean().default(true).volatile().description('推送总开关；关闭后所有任务都不推送飞书'),
};
/** Defaults for the connection block, kept in sync with the schema above. */
export const DEFAULTS_CONNECTION = Object.freeze({
    feishuHomeChatId: '',
});
/** Defaults for the preference block, kept in sync with the schema above. */
export const DEFAULTS_PREFERENCES = Object.freeze({
    pushEnabled: true,
});
