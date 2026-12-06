/**
 * Report acceptance gate. Pure functions, no DSH imports.
 *
 * The split this module encodes: anything the plugin can *observe* is enforced
 * here, and only the rest is left to the template. A template sentence is a
 * request; a gate is a fact. Counts, required sections, forbidden markup and
 * source links are all observable in the produced file, so they must not be
 * trusted to the prompt.
 */

/** One of the four categories the daily report must cover. */
export interface DailyCategory {
  key: string
  emoji: string
  label: string
}

/** The four categories the daily report must cover, with their emoji markers. */
export const DAILY_CATEGORIES: readonly DailyCategory[] = [
  { key: 'digital-twin', emoji: '🏭', label: '数字孪生' },
  { key: 'physical-ai', emoji: '🤖', label: '物理 AI' },
  { key: 'world-model', emoji: '🌍', label: '世界模型' },
  { key: 'cross', emoji: '🔗', label: '跨主题' },
]

export const DAILY_MIN_ITEMS = 15
export const DAILY_MAX_ITEMS = 25

interface MarkupRule {
  name: string
  test: (text: string) => boolean
  reason: string
}

/** A markdown table or a horizontal rule means the writer used the wrong shape. */
const FORBIDDEN_MARKUP: readonly MarkupRule[] = [
  { name: 'table', test: text => /^\s*\|.*\|\s*$/m.test(text), reason: '报告不得使用表格' },
  { name: 'rule', test: text => /^\s*---+\s*$/m.test(text.replace(/^---[\s\S]*?---/, '')), reason: '报告不得使用 --- 分隔线' },
]

/**
 * A trailing category emoji ("### 1. 标题 🏭") is the natural writing habit and
 * the renderer normalises it, but the md should be right on its own: catching it
 * here means the writer learns the rule instead of relying on the fallback.
 */
function trailingEmojiHeadings(text: string): string[] {
  const emoji = '[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{FE0F}\\u{200D}]'
  const re = new RegExp('^#{2,4}\\s+\\d+[.、]\\s+.*\\s+' + emoji + '+\\s*$', 'u')
  return text.split('\n').filter(line => re.test(line)).map(line => line.trim().slice(0, 80))
}

/** A lead prefix ("核心判断：") is no longer part of the format; it is stripped. */
function leadPrefixedQuotes(text: string): string[] {
  return text.split('\n')
    .filter(line => /^>\s*(今日判断|核心判断|结论先行|一句话结论)\s*[:：]/.test(line))
    .map(line => line.trim().slice(0, 80))
}

export interface ReportFailure {
  code: string
  detail: string
  samples?: string[]
}

export interface ReportVerdict {
  ok: boolean
  entries: number
  categories: string[]
  failures: ReportFailure[]
  warnings: string[]
}

export interface ReportGateOptions {
  min?: unknown
  max?: unknown
}

export interface NumberedEntryBlock {
  heading: string
  text: string
}

/**
 * Numbered headings are the structured report shape used by the DTI templates:
 * `### 12. title` followed by source and link bullets. Return each entry block
 * so the gate can validate the block as a unit instead of mistaking every
 * `- **来源：**` line for an unsourced bullet.
 */
function numberedEntryBlocks(markdown: unknown): NumberedEntryBlock[] {
  const lines = String(markdown || '').split('\n')
  const entries: NumberedEntryBlock[] = []
  for (let index = 0; index < lines.length; index += 1) {
    if (!/^#{2,4}\s+\d+[.、]\s+/.test(lines[index])) continue
    let end = lines.length
    for (let cursor = index + 1; cursor < lines.length; cursor += 1) {
      if (/^#{2,4}\s+\d+[.、]\s+/.test(lines[cursor])) { end = cursor; break }
      if (/^##\s+/.test(lines[cursor])) { end = cursor; break }
    }
    entries.push({ heading: lines[index].replace(/^#+\s*/, '').slice(0, 80), text: lines.slice(index, end).join('\n') })
    index = end - 1
  }
  return entries
}

/** Count entries: numbered headings first, then inline-linked bullets. */
export function countEntries(markdown: unknown): number {
  const text = String(markdown || '')
  const structured = numberedEntryBlocks(text)
  if (structured.length > 0) return structured.length
  let count = 0
  for (const line of text.split('\n')) {
    if (/^\s*(?:[-*+]|\d+\.)\s+/.test(line) && /\[[^\]]+\]\(https?:\/\/[^)]+\)/.test(line)) count += 1
  }
  return count
}

/** Entries that carry no dated source link cannot be verified later. */
export function entriesMissingSource(markdown: unknown): string[] {
  const text = String(markdown || '')
  const structured = numberedEntryBlocks(text)
  if (structured.length > 0) {
    return structured
      .filter(entry => !/\[[^\]]+\]\(https?:\/\/[^)]+\)/.test(entry.text))
      .map(entry => entry.heading)
  }
  const missing: string[] = []
  for (const line of text.split('\n')) {
    if (!/^\s*(?:[-*+]|\d+\.)\s+/.test(line)) continue
    if (!/\[[^\]]+\]\(https?:\/\/[^)]+\)/.test(line)) missing.push(line.trim().slice(0, 80))
  }
  return missing
}

/** Which of the four categories actually appear, by emoji or by label. */
export function categoriesPresent(markdown: unknown): string[] {
  const text = String(markdown || '')
  return DAILY_CATEGORIES.filter(cat => text.includes(cat.emoji) || text.includes(cat.label)).map(cat => cat.key)
}

/**
 * Run every observable check. Returns a verdict the page and the pipeline both
 * read, so "the report passed" means one thing everywhere.
 */
export function checkDailyReport(markdown: unknown, options: ReportGateOptions = {}): ReportVerdict {
  const min = Number(options.min) || DAILY_MIN_ITEMS
  const max = Number(options.max) || DAILY_MAX_ITEMS
  const text = String(markdown || '')
  const failures: ReportFailure[] = []
  const warnings: string[] = []

  const entries = countEntries(text)
  if (entries < min) failures.push({ code: 'too_few_entries', detail: `条目 ${entries} 少于 ${min}` })
  if (entries > max) failures.push({ code: 'too_many_entries', detail: `条目 ${entries} 多于 ${max}` })

  const missing = entriesMissingSource(text)
  if (missing.length > 0) failures.push({ code: 'missing_source', detail: `${missing.length} 条缺来源链接`, samples: missing.slice(0, 3) })

  const present = categoriesPresent(text)
  const absent = DAILY_CATEGORIES.filter(cat => !present.includes(cat.key)).map(cat => cat.label)
  if (absent.length > 0) failures.push({ code: 'missing_category', detail: `缺分类：${absent.join('、')}` })

  for (const rule of FORBIDDEN_MARKUP) {
    if (rule.test(text)) failures.push({ code: 'forbidden_markup', detail: rule.reason })
  }

  // Layout rules the renderer would silently repair: report them as warnings so
  // the writer fixes the md, without rejecting an otherwise valid report.
  const trailing = trailingEmojiHeadings(text)
  if (trailing.length > 0) {
    warnings.push(`${trailing.length} 个条目的 emoji 在标题末尾，应放在序号之后`)
  }
  const prefixed = leadPrefixedQuotes(text)
  if (prefixed.length > 0) {
    warnings.push(`${prefixed.length} 处引用仍带「判断」前缀，应直接写结论正文`)
  }

  return {
    ok: failures.length === 0,
    entries,
    categories: present,
    failures,
    warnings,
  }
}
