/**
 * Task-row projection for the Tasks tab: the host schedule entry is far wider
 * than the list needs, so these pure helpers pick the fields the page renders
 * and turn a trigger rule into one readable line.
 */

export interface ScheduleEntry {
  id?: unknown
  title?: unknown
  status?: unknown
  scheduledAt?: unknown
  kind?: unknown
  executionActive?: unknown
  lastDelivery?: {
    status?: unknown
    scheduledAt?: unknown
    deliveredAt?: unknown
    targetSessionId?: unknown
  } | null
  time?: unknown
  timeOfDay?: unknown
  timeZone?: unknown
  weekdays?: unknown
  everySeconds?: unknown
  afterSeconds?: unknown
  scheduledAtLocal?: unknown
  expression?: unknown
  createdAt?: unknown
  updatedAt?: unknown
  prompt?: unknown
}

export interface TaskRow {
  id: string
  title: string
  status: string
  scheduledAt: string
}

export interface TaskDelivery {
  scheduledAt: string
  deliveredAt: string
  targetSessionId: string
}

export interface TaskRowDetailed extends TaskRow {
  enabled: boolean
  running: boolean
  lastDeliveryStatus: string
  kind: string
  trigger: string
  time: string
  weekdays: unknown[]
  timeZone: string
  lastDelivery: TaskDelivery | null
  createdAt: string
  updatedAt: string
  prompt: string
}

/** Map a host schedule entry to the row shape the page renders. */
export function toTaskRow(entry: ScheduleEntry | null | undefined): TaskRow {
  return {
    id: String(entry?.id ?? ''),
    title: String(entry?.title ?? ''),
    status: String(entry?.status ?? ''),
    scheduledAt: String(entry?.scheduledAt ?? ''),
  }
}

/** Keep only tasks this plugin created; the title prefix is the only marker we own. */
export const TASK_PREFIX = '[DTI] '

export function filterDtiTasks(items: unknown): TaskRow[] {
  const rows = (Array.isArray(items) ? items : []) as ScheduleEntry[]
  return rows
    .filter(item => String(item?.title ?? '').startsWith(TASK_PREFIX))
    .map(toTaskRow)
}

const WEEKDAY_LABELS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

/** Host times arrive as HH:mm:ss.SSS; the UI only ever needs HH:mm. */
export function shortTime(value: unknown): string {
  const text = String(value ?? '')
  const match = /^(\d{1,2}):(\d{2})/.exec(text)
  return match ? match[1].padStart(2, '0') + ':' + match[2] : text
}

/** One human line for the trigger, so the list can show "每周二 07:00" not a raw rule. */
export function describeTrigger(entry: ScheduleEntry | null | undefined): string {
  const kind = String(entry?.kind ?? '')
  const time = shortTime(entry?.time ?? entry?.timeOfDay ?? '')
  const zone = String(entry?.timeZone ?? '')
  const suffix = zone ? ' · ' + zone : ''
  if (kind === 'daily') return '每天 ' + (time || '—') + suffix
  if (kind === 'weekly') {
    const days = Array.isArray(entry?.weekdays) ? entry.weekdays : []
    const labels = days.map(day => WEEKDAY_LABELS[Number(day) % 7] || String(day)).join('、')
    return '每' + (labels || '周') + ' ' + (time || '—') + suffix
  }
  if (kind === 'every') return '每 ' + String(entry?.everySeconds ?? 0) + ' 秒' + suffix
  if (kind === 'after') return String(entry?.afterSeconds ?? 0) + ' 秒后' + suffix
  if (kind === 'at') return '单次 ' + String(entry?.scheduledAtLocal ?? entry?.scheduledAt ?? '—')
  if (kind === 'cron') {
    // A "minute hour day-of-month * *" rule is a monthly schedule; show it the
    // way a person would say it instead of leaking the raw expression.
    // Cron order is minute hour day-of-month month day-of-week.
    const parts = String(entry?.expression ?? '').trim().split(/\s+/)
    const isNum = (value: string | undefined): boolean =>
      value !== undefined && value !== '*' && Number.isFinite(Number(value))
    if (parts.length >= 5 && isNum(parts[0]) && isNum(parts[1]) && isNum(parts[2]) && parts[3] === '*' && parts[4] === '*') {
      const minute = pad2(Number(parts[0]))
      const hour = pad2(Number(parts[1]))
      const day = String(Number(parts[2]))
      return '每月 ' + day + ' 日 ' + hour + ':' + minute + suffix
    }
    return String(entry?.expression ?? 'cron') + suffix
  }
  if (kind === 'rrule') return '按规则重复' + suffix
  return kind || '—'
}

/** Full row for the task list: the host entry carries far more than the five fields the first version rendered. */
export function toTaskRowDetailed(entry: ScheduleEntry | null | undefined): TaskRowDetailed {
  const base = toTaskRow(entry)
  const kind = String(entry?.kind ?? '')
  return {
    ...base,
    enabled: base.status === 'active',
    // The host marks a task whose latest delivery is queued/running. Surfacing
    // it lets the task list show a live indicator instead of a static row.
    running: entry?.executionActive === true,
    lastDeliveryStatus: String(entry?.lastDelivery?.status ?? ''),
    kind,
    // The trigger is only meaningful once its own fields are surfaced.
    trigger: describeTrigger(entry),
    time: shortTime(entry?.time ?? ''),
    weekdays: Array.isArray(entry?.weekdays) ? entry.weekdays : [],
    timeZone: String(entry?.timeZone ?? ''),
    lastDelivery: entry?.lastDelivery && typeof entry.lastDelivery === 'object'
      ? {
          scheduledAt: String(entry.lastDelivery.scheduledAt ?? ''),
          deliveredAt: String(entry.lastDelivery.deliveredAt ?? ''),
          targetSessionId: String(entry.lastDelivery.targetSessionId ?? ''),
        }
      : null,
    createdAt: String(entry?.createdAt ?? ''),
    updatedAt: String(entry?.updatedAt ?? ''),
    prompt: String(entry?.prompt ?? ''),
  }
}

/** Same filter, richer rows. */
export function filterDtiTasksDetailed(items: unknown): TaskRowDetailed[] {
  const rows = (Array.isArray(items) ? items : []) as ScheduleEntry[]
  return rows
    .filter(item => String(item?.title ?? '').startsWith(TASK_PREFIX))
    .map(toTaskRowDetailed)
}

function pad2(value: number): string {
  const text = String(Number(value) || 0)
  return text.length >= 2 ? text : '0' + text
}
