/**
 * The report format contract: one definition of what a DTI report looks like.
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

/** The title each kind of report must carry, with the period filled in. */
export const REPORT_TITLE_TEMPLATES: Readonly<Record<ReportKind, string>> = {
  daily: '📰 数字孪生·物理AI·世界模型 行业情报 {period}',
  weekly: '📰 数字孪生·物理AI·世界模型 研究报告 {period}',
  monthly: '📰 数字孪生·物理AI·世界模型 研究报告 {period}',
  research: '📰 数字孪生·物理AI·世界模型 研究报告 {period}',
}

/** The emoji a document title may open with; kept beside the templates. */
export const TITLE_EMOJI: readonly string[] = ['📰', '📊']

/** The section names a research topic must carry, in order. */
export const RESEARCH_SECTIONS: readonly string[] = [
  '事件链',
  '影响判断',
  '反例与不确定性',
  '观察指标',
]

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

/** The emoji character class shared by every heading parser. */
export const EMOJI_CLASS = '[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{FE0F}\\u{200D}]'

/** The label of a category by key, falling back to the key itself. */
export function categoryLabel(key: unknown): string {
  const found = REPORT_CATEGORIES.find(item => item.key === String(key))
  return found ? found.label : String(key ?? '')
}

/** The emoji of a category by key, or the cross-topic marker when unknown. */
export function categoryEmoji(key: unknown): string {
  const found = REPORT_CATEGORIES.find(item => item.key === String(key))
  return found ? found.emoji : '🔗'
}

/** Build the title for a report kind and period. */
export function reportTitleFor(kind: ReportKind, period: string): string {
  const template = REPORT_TITLE_TEMPLATES[kind] || REPORT_TITLE_TEMPLATES.daily
  return template.replace('{period}', period)
}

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
