import z from '@deepseek-ai/schemastery'

export const name = 'dti-config'

const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/
const WEEKLY = /^(MON|TUE|WED|THU|FRI|SAT|SUN) ([01]\d|2[0-3]):[0-5]\d$/

/**
 * Every editable field is .volatile(): without it the settings entry is skipped
 * by describe() and the detail-page card disappears without an error.
 *
 * Ranges are enforced here, not only in the UI. A profile file edited by hand
 * bypasses the form, so the schema has to be the last line of defence. Every
 * field also carries a .description() so the schema is self-describing: the
 * detail page and config card can read bounds from here, not only from locale.
 */
export const Config = z.object({
  pushEnabled: z.boolean().default(true).volatile().description('推送总开关；关闭后不发送任何报告'),
  pushChannels: z.array(z.string()).default(['feishu']).volatile().description('推送通道；当前仅支持 feishu'),
  pushTimeoutMs: z.number().min(1000).max(30000).default(10000).volatile().description('推送超时（毫秒，1000–30000）'),
  pushRetryCount: z.number().min(0).max(3).default(2).volatile().description('推送重试次数（0–3）'),
  quietHoursStart: z.string().pattern(HHMM).default('22:00').volatile().description('安静时段开始 HH:mm；该时段内不推送'),
  quietHoursEnd: z.string().pattern(HHMM).default('08:00').volatile().description('安静时段结束 HH:mm'),
  feishuWebhook: z.string().default('').volatile().description('飞书群机器人 Webhook；测试推送与任务交付都使用它'),
  feishuAppId: z.string().default('').volatile().description('飞书开放平台应用的 App ID'),
  feishuAppSecretRef: z.string().default('FEISHU_APP_SECRET').volatile().description('DSH credentials 中的飞书密钥引用名'),
  feishuHomeChatId: z.string().default('').volatile().description('飞书群 chat_id，以 oc_ 开头'),
  feishuDomain: z.union(['feishu', 'lark']).default('feishu').volatile().description('飞书域名：feishu 或 lark'),
  feishuAtAll: z.boolean().default(false).volatile().description('推送时是否 @所有人；建议仅重要告警开启'),
  reportLimit: z.number().min(15).max(25).default(20).volatile().description('日报条数上限（15–25）'),
  dedupWindowDays: z.number().min(1).max(7).default(4).volatile().description('去重窗口天数（1–7）'),
  autoPublish: z.boolean().default(true).volatile().description('生成报告后是否自动投递'),
  notifyOnFailure: z.boolean().default(true).volatile().description('任务失败时是否发送提醒'),
  dailySchedule: z.string().pattern(HHMM).default('08:00').volatile().description('日报触发时间 HH:mm'),
  weeklySchedule: z.string().pattern(WEEKLY).default('MON 09:00').volatile().description('周报触发时间 WEEKDAY HH:mm'),
})

/** Snapshot defaults, kept in sync with the schema above for headless callers. */
const DEFAULTS = Object.freeze({
  pushEnabled: true,
  pushChannels: ['feishu'],
  pushTimeoutMs: 10000,
  pushRetryCount: 2,
  quietHoursStart: '22:00',
  quietHoursEnd: '08:00',
  feishuWebhook: '',
  feishuAppId: '',
  feishuAppSecretRef: 'FEISHU_APP_SECRET',
  feishuHomeChatId: '',
  feishuDomain: 'feishu',
  feishuAtAll: false,
  reportLimit: 20,
  dedupWindowDays: 4,
  autoPublish: true,
  notifyOnFailure: true,
  dailySchedule: '08:00',
  weeklySchedule: 'MON 09:00',
})

// Module-level snapshot: the config row and the automation/page plugins are
// separate Cordis rows but run in the same process, so this is the bridge that
// lets the execution layer consume values the settings card writes.
let runtimeConfig = { ...DEFAULTS }

/** Read the latest effective config (defensive copy). */
export function getRuntimeConfig() {
  // A profile file edited by hand can carry an empty/undefined channel field;
  // spreading it must never break the first page-triggered run.
  const channels = Array.isArray(runtimeConfig.pushChannels) ? runtimeConfig.pushChannels : DEFAULTS.pushChannels
  return { ...runtimeConfig, pushChannels: [...channels] }
}

/**
 * Publish the settings for execution consumers. `ctx.provide` is the service
 * lookup for hosts that support it; the module snapshot covers the preset-row
 * case where the config row is mounted under a different plugin context.
 */
export function apply(ctx, config) {
  const incoming = config && typeof config === 'object' ? config : {}
  runtimeConfig = { ...DEFAULTS, ...incoming }
  if (ctx && typeof ctx.provide === 'function') {
    try { ctx.provide('dtiConfig', getRuntimeConfig()) } catch { /* service name already owned */ }
  }
  return runtimeConfig
}

