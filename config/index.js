import z from '@deepseek-ai/schemastery'

export const name = 'dti-config'

const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/
const WEEKLY = /^(MON|TUE|WED|THU|FRI|SAT|SUN) ([01]\d|2[0-3]):[0-5]\d$/

/**
 * Every editable field is .volatile(): without it the settings entry is skipped
 * by describe() and the detail-page card disappears without an error.
 *
 * Ranges are enforced here, not only in the UI. A profile file edited by hand
 * bypasses the form, so the schema has to be the last line of defence.
 */
export const Config = z.object({
  pushEnabled: z.boolean().default(true).volatile(),
  pushChannels: z.array(z.string()).default(['feishu']).volatile(),
  pushTimeoutMs: z.number().min(1000).max(30000).default(10000).volatile(),
  pushRetryCount: z.number().min(0).max(3).default(2).volatile(),
  quietHoursStart: z.string().pattern(HHMM).default('22:00').volatile(),
  quietHoursEnd: z.string().pattern(HHMM).default('08:00').volatile(),
  feishuAppId: z.string().default('').volatile(),
  feishuAppSecretRef: z.string().default('FEISHU_APP_SECRET').volatile(),
  feishuHomeChatId: z.string().default('').volatile(),
  feishuDomain: z.union(['feishu', 'lark']).default('feishu').volatile(),
  feishuAtAll: z.boolean().default(false).volatile(),
  reportLimit: z.number().min(15).max(25).default(20).volatile(),
  dedupWindowDays: z.number().min(1).max(7).default(4).volatile(),
  autoPublish: z.boolean().default(true).volatile(),
  notifyOnFailure: z.boolean().default(true).volatile(),
  dailySchedule: z.string().pattern(HHMM).default('08:00').volatile(),
  weeklySchedule: z.string().pattern(WEEKLY).default('MON 09:00').volatile(),
})

export function apply() {}
