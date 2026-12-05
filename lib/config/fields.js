/**
 * Field definitions for the DTI settings schema, split by concern:
 * connection fields describe how the Feishu channel is reached; preference
 * fields describe when and what to push. `index.ts` composes them back into
 * the single `Config` schema the host row expects.
 */
import z from '@deepseek-ai/schemastery';
const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
const WEEKLY = /^(MON|TUE|WED|THU|FRI|SAT|SUN) ([01]\d|2[0-3]):[0-5]\d$/;
/** Connection block: channel endpoints and the app identity. */
export const connectionFields = {
    feishuWebhook: z.string().default('').volatile().description('飞书群机器人 Webhook；测试推送与任务交付都使用它'),
    feishuAppId: z.string().default('').volatile().description('飞书开放平台应用的 App ID'),
    feishuAppSecretRef: z.string().default('FEISHU_APP_SECRET').volatile().description('DSH credentials 中的飞书密钥引用名'),
    feishuHomeChatId: z.string().default('').volatile().description('飞书群 chat_id，以 oc_ 开头'),
    feishuDomain: z.union(['feishu', 'lark']).default('feishu').volatile().description('飞书域名：feishu 或 lark'),
    feishuAtAll: z.boolean().default(false).volatile().description('推送时是否 @所有人；建议仅重要告警开启'),
};
/** Preference block: push switches, report window, schedules and quiet hours. */
export const preferenceFields = {
    pushEnabled: z.boolean().default(true).volatile().description('推送总开关；关闭后不发送任何报告'),
    pushChannels: z.array(z.string()).default(['feishu']).volatile().description('推送通道；当前仅支持 feishu'),
    pushTimeoutMs: z.number().min(1000).max(30000).default(10000).volatile().description('推送超时（毫秒，1000–30000）'),
    pushRetryCount: z.number().min(0).max(3).default(2).volatile().description('推送重试次数（0–3）'),
    quietHoursStart: z.string().pattern(HHMM).default('22:00').volatile().description('安静时段开始 HH:mm；该时段内不推送'),
    quietHoursEnd: z.string().pattern(HHMM).default('08:00').volatile().description('安静时段结束 HH:mm'),
    reportLimit: z.number().min(15).max(25).default(20).volatile().description('日报条数上限（15–25）'),
    dedupWindowDays: z.number().min(1).max(7).default(4).volatile().description('去重窗口天数（1–7）'),
    autoPublish: z.boolean().default(true).volatile().description('生成报告后是否自动投递'),
    notifyOnFailure: z.boolean().default(true).volatile().description('任务失败时是否发送提醒'),
    dailySchedule: z.string().pattern(HHMM).default('08:00').volatile().description('日报触发时间 HH:mm'),
    weeklySchedule: z.string().pattern(WEEKLY).default('MON 09:00').volatile().description('周报触发时间 WEEKDAY HH:mm'),
};
export const ConnectionConfig = z.object(connectionFields);
export const PreferenceConfig = z.object(preferenceFields);
/** Defaults for the connection block, kept in sync with the schema above. */
export const DEFAULTS_CONNECTION = Object.freeze({
    feishuWebhook: '',
    feishuAppId: '',
    feishuAppSecretRef: 'FEISHU_APP_SECRET',
    feishuHomeChatId: '',
    feishuDomain: 'feishu',
    feishuAtAll: false,
});
/** Defaults for the preference block, kept in sync with the schema above. */
export const DEFAULTS_PREFERENCES = Object.freeze({
    pushEnabled: true,
    pushChannels: ['feishu'],
    pushTimeoutMs: 10000,
    pushRetryCount: 2,
    quietHoursStart: '22:00',
    quietHoursEnd: '08:00',
    reportLimit: 20,
    dedupWindowDays: 4,
    autoPublish: true,
    notifyOnFailure: true,
    dailySchedule: '08:00',
    weeklySchedule: 'MON 09:00',
});
