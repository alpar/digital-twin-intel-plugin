/**
 * The report format contract: one definition of what a DDI report looks like.
 *
 * Before this module the same rules lived in three places — the acceptance gate,
 * the HTML renderer and the writing skill — and they drifted (the skill said a
 * research topic has five sections while the persona said four). Any surface that
 * needs to know the shape of a report imports it from here, so changing a rule is
 * one edit instead of three or four.
 *
 * Pure data and pure functions: no DSH imports, no I/O.
 */

/** One of the four categories a daily report must cover. */
export interface ReportCategory {
  /** Stable key used by the analysis JSON. */
  key: string
  /** The emoji that marks an entry of this category. */
  emoji: string
  /** The Chinese label shown in prose and in the UI. */
  label: string
}

/** The four categories, in the order a report should present them. */
export const REPORT_CATEGORIES: readonly ReportCategory[] = [
  { key: 'digital-twin', emoji: '🏭', label: '数字孪生' },
  { key: 'physical-ai', emoji: '🤖', label: '物理 AI' },
  { key: 'world-model', emoji: '🌍', label: '世界模型' },
  { key: 'cross', emoji: '🔗', label: '跨主题' },
]

/** Daily report entry bounds. */
export const DAILY_MIN_ITEMS = 15
export const DAILY_MAX_ITEMS = 25

/** Report kinds, matching the filename families the page lists. */
export type ReportKind = 'daily' | 'weekly' | 'monthly' | 'research'

/** The emoji a document title may open with; kept beside the templates. */
export const TITLE_EMOJI: readonly string[] = ['📰', '📊']

/** The emoji that opens every report title and every Feishu card title. */
export const REPORT_TITLE_EMOJI = '📰'

/** ISO week number for a calendar date. */
function isoWeek(y: number, m: number, d: number): number {
  const date = new Date(Date.UTC(y, m - 1, d))
  const day = date.getUTCDay() || 7
  date.setUTCDate(date.getUTCDate() + 4 - day)
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1))
  return Math.ceil((((date.getTime() - yearStart.getTime()) / 86400000) + 1) / 7)
}

/** The period token a report title carries: daily YYYY-MM-DD, weekly YYYY-Www, monthly YYYY-MM. */
export function reportTitlePeriod(cadence: unknown, year: number, month: number, day: number): string {
  const cad = String(cadence || 'daily')
  const mm = String(month).padStart(2, '0')
  if (cad === 'monthly') return year + '-' + mm
  if (cad === 'weekly') return year + '-W' + String(isoWeek(year, month, day)).padStart(2, '0')
  return year + '-' + mm + '-' + String(day).padStart(2, '0')
}

/** One report title everywhere: emoji + task name + period, the same as the Feishu card. */
export function buildReportTitle(name: unknown, period: string, emoji: string = REPORT_TITLE_EMOJI): string {
  const taskName = String(name ?? '').trim()
  return (emoji + ' ' + taskName + (period ? ' ' + period : '')).trim()
}

/**
 * Prefixes a writer may still put on a conclusion. They are stripped before
 * rendering, because the position of the paragraph already says it is the lead.
 */
export const LEAD_PREFIXES: readonly string[] = ['今日判断', '核心判断', '结论先行', '一句话结论']

/** The quote prefixes that select a secondary block. */
export const SECONDARY_PREFIXES: Readonly<Record<string, string>> = {
  影响: 'impact',
  旁注: 'note',
}

/**
 * The research section labels a topic may carry (事件链 / 影响判断 / …).
 *
 * Two render shapes depend on them: an h4 whose text is one of these labels is
 * a quiet section marker, while any other h4 (趋势1、转折点2、上期 T1…) carries
 * the item's own title weight. A body paragraph that opens with one of these
 * labels plus a colon is promoted to that same section marker at render time,
 * so a monthly writer that writes 「影响判断（置信度 medium）：…」 as prose still
 * lands in the same ladder as one that wrote a real h4.
 */
export const SECTION_LABELS: readonly string[] = [
  '事件链',
  '影响判断',
  '反例与不确定性',
  '下周观察指标',
  '观察指标',
]

/** Whether an h4 text is a section label rather than a content heading. */
export function isSectionLabel(text: unknown): boolean {
  const body = String(text ?? '').trim()
  return SECTION_LABELS.some(label => body.startsWith(label))
}

/**
 * Split a prefixed paragraph into its section label and body. The label may
 * carry a short parenthetical note (「影响判断（推断，置信度 medium）」); the
 * colon is consumed. Returns undefined when the paragraph is not prefixed.
 */
export function splitSectionPrefix(text: unknown): { label: string; rest: string } | undefined {
  const body = String(text ?? '').trim()
  for (const label of SECTION_LABELS) {
    const re = new RegExp('^(' + label + '\\s*(?:（[^）]{0,60}）)?)\\s*[:：]\\s*(.*)$', 'u')
    const m = re.exec(body)
    if (m) return { label: m[1].trim(), rest: m[2].trim() }
  }
  return undefined
}

/** The emoji character class shared by every heading parser. */
export const EMOJI_CLASS = '[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{FE0F}\\u{200D}]'

/**
 * Which report kind a filename belongs to. Mirrors the filename families the
 * page lists, so a rule change lands in one place.
 */
export function reportKindOf(file: unknown): ReportKind {
  const name = String(file || '').toLowerCase()
  if (/^\d{4}-w\d{2}-|week|周报|weekly/.test(name)) return 'weekly'
  if (/month|月报|deepdive|monthly/.test(name)) return 'monthly'
  if (/research|研究|brief/.test(name)) return 'research'
  return 'daily'
}

/** Strip a leading conclusion prefix, leaving the sentence itself. */
export function stripLeadPrefix(text: unknown): string {
  const body = String(text ?? '').trim()
  for (const prefix of LEAD_PREFIXES) {
    const re = new RegExp('^' + prefix + '\\s*[:：]\\s*')
    if (re.test(body)) return body.replace(re, '').trim()
  }
  return body
}

/** Whether a heading line still carries a prefix that should have been dropped. */
export function hasLeadPrefix(text: unknown): boolean {
  const body = String(text ?? '').trim()
  return LEAD_PREFIXES.some(prefix => new RegExp('^>\\s*' + prefix + '\\s*[:：]').test(body))
}
