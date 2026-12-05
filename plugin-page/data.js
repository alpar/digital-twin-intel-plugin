/**
 * Read the digital-twin pipeline's real output for the page.
 *
 * Pure functions over the file system and the schedule service, so the page's
 * data contract can be tested without a running host.
 */
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { normalizeRunStatus } from '../automation/lib/run-status.js'

/** Human labels for the canonical run states (CapGen seven-state parity). */
export const RUN_STATE_LABELS = {
  queued: 'queued', starting: 'starting', running: 'running',
  succeeded: 'succeeded', failed: 'failed', canceled: 'canceled',
  timed_out: 'timed_out', blocked_requires_user: 'needs_user',
  unknown_after_restart: 'unknown', skipped_overlap: 'skipped',
  missed: 'missed', unknown: 'unknown',
}

/** Map a stored run to its canonical state plus a stable UI label. */
export function runStateOf(run) {
  const status = normalizeRunStatus(run?.status)
  return { status, label: RUN_STATE_LABELS[status] ?? 'unknown' }
}

/** Filter runs by canonical state and trigger window (days back from `now`). */
export function filterRuns(runs, options = {}) {
  const state = String(options.state || 'all')
  // days=0 means "all time"; only clamp when a positive window was requested.
  const requestedDays = Number(options.days) || 0
  const days = requestedDays > 0 ? Math.max(1, Math.min(120, requestedDays)) : 0
  const taskId = String(options.taskId || '')
  const now = options.now ? new Date(options.now) : new Date()
  const cutoff = days > 0 ? now.getTime() - days * 86400000 : -Infinity
  return canonRuns(runs).filter(run => {
    if (taskId && String(run.taskId || '') !== taskId) return false
    const { status } = runStateOf(run)
    if (state !== 'all' && status !== state) return false
    const at = Date.parse(run.startedAt)
    if (days > 0 && Number.isFinite(at) && at < cutoff) return false
    return true
  })
}

/**
 * Per-state counts over a task/day window, for the Runs page filter chips.
 * State is the normalized canonical state, so aliases never split a bucket.
 */
export function runCounts(runs, options = {}) {
  const requestedDays = Number(options.days) || 0
  const days = requestedDays > 0 ? Math.max(1, Math.min(120, requestedDays)) : 0
  const taskId = String(options.taskId || '')
  const now = options.now ? new Date(options.now) : new Date()
  const cutoff = days > 0 ? now.getTime() - days * 86400000 : -Infinity
  const counts = { all: 0, active: 0, succeeded: 0, failed: 0 }
  for (const run of canonRuns(runs)) {
    if (taskId && String(run.taskId || '') !== taskId) continue
    const at = Date.parse(run.startedAt)
    if (days > 0 && Number.isFinite(at) && at < cutoff) continue
    const { status } = runStateOf(run)
    counts.all += 1
    if (['queued', 'starting', 'running'].includes(status)) counts.active += 1
    else if (status === 'succeeded') counts.succeeded += 1
    else if (['failed', 'timed_out', 'canceled', 'blocked_requires_user', 'unknown_after_restart'].includes(status)) counts.failed += 1
  }
  return counts
}

/** Detail projection for one run: every stored field, normalized once. */
export function runDetail(runs, key) {
  const rows = canonRuns(runs)
  return rows.find(run => String(run.sessionId || '') === key || String(run.taskId || '') === key)
}

// Daily (YYYY-MM-DD-*), weekly (YYYY-Www-*) and monthly (YYYY-MM-*) reports.
// The capture is the display key; each kind keeps its own date grammar.
const REPORT_PATTERN = /^(\d{4}-\d{2}-\d{2}|\d{4}-W\d{2}|\d{4}-\d{2})-.+\.md$/
const REPORT_KEY = /^(\d{4}-\d{2}-\d{2}|\d{4}-W\d{2}|\d{4}-\d{2})/
const MAX_LOG_BYTES = 512 * 1024

/**
 * Calendar position of a report key as epoch ms, so daily, weekly and monthly
 * keys sort on one axis. Daily uses its date, weekly its ISO week start,
 * monthly the first of the month. Invalid keys sort to the bottom.
 */
export function reportSortKey(key) {
  const text = String(key || '')
  // Match the leading period token; a report key carries a trailing slug.
  let match = /^(\d{4})-(\d{2})-(\d{2})/.exec(text)
  if (match) return Date.UTC(+match[1], +match[2] - 1, +match[3])
  match = /^(\d{4})-W(\d{2})/.exec(text)
  if (match) {
    const jan4 = Date.UTC(+match[1], 0, 4)
    const weekMs = 7 * 86400000
    return jan4 + (+match[2] - 1) * weekMs - ((new Date(jan4).getUTCDay() + 6) % 7) * 86400000
  }
  match = /^(\d{4})-(\d{2})(?:-|$)/.exec(text)
  if (match) return Date.UTC(+match[1], +match[2] - 1, 1)
  return -Infinity
}

/** Title from the first markdown heading, falling back to the file name. */
export function reportTitle(text, fallback) {
  const line = String(text || '').split('\n').find(row => row.startsWith('#'))
  if (!line) return fallback
  return line.replace(/^#+\s*/, '').replace(/[📰📊]/g, '').trim() || fallback
}

/** Item count from the "共 N 条" summary line; 0 when the line is absent. */
export function reportItemCount(text) {
  const match = /共\s*(\d+)\s*条/.exec(String(text || ''))
  return match ? Number(match[1]) : 0
}

/**
 * Category id for the card icon/chip. Inferred from the file name so a renamed
 * or hand-added report still lands in a sane bucket; unknown stays generic.
 */
export function reportCategory(file) {
  const name = String(file || '').toLowerCase()
  if (/^\d{4}-w\d{2}-|week|周报|weekly/.test(name)) return 'weekly'
  if (/month|月报|deepdive|monthly/.test(name)) return 'monthly'
  if (/research|研究|brief/.test(name)) return 'research'
  if (/monitor|监控|核验/.test(name)) return 'monitor'
  if (/review|复盘/.test(name)) return 'review'
  if (/market|行情|港股|a股/.test(name)) return 'market'
  return 'daily'
}

/**
 * Card digest, 150–200 characters: enough to read as a summary instead of a
 * teaser. Prefers the report's 当日要点 bullets, joined at sentence boundary;
 * falls back to the first body paragraphs. Skips headings, quotes, tables and
 * metadata lines such as "来源 / 链接 / 共 N 条". No raw markdown survives.
 */
export function reportSummary(text, limit = 190) {
  const lines = String(text || '').split('\n')
  const tidy = line => line
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  const eligible = line => {
    const raw = String(line || '').trim()
    if (!raw || raw.startsWith('#') || raw.startsWith('>') || raw.startsWith('|')) return false
    const clean = tidy(raw).replace(/^[-*•]\s*/, '')
    if (/^(共\s*\d+\s*条|生成时间|数据来源|日期[:：]|今日五条主线)/.test(clean)) return false
    if (/^(来源|链接|共)\s*[:：]/.test(clean)) return false
    if (/^[-*]{2,}$/.test(clean)) return false
    return clean.length >= 12
  }
  const proseOf = line => tidy(line).replace(/^[-*•]\s*/, '')
  const cut = parts => {
    const joined = parts.join(' ')
    if (joined.length <= limit) return joined
    const head = joined.slice(0, limit)
    const stop = Math.max(head.lastIndexOf('。'), head.lastIndexOf('；'), head.lastIndexOf('，'))
    return (stop >= limit * 0.6 ? head.slice(0, stop + 1) : head) + '…'
  }
  const highlightsAt = lines.findIndex(line => /^#{2,3}\s*当日要点/.test(String(line).trim()))
  if (highlightsAt >= 0) {
    const parts = []
    for (const line of lines.slice(highlightsAt + 1)) {
      if (/^#{2,3}\s/.test(String(line).trim())) break
      if (!eligible(line)) continue
      parts.push(proseOf(line))
      if (parts.join(' ').length >= 150) break
    }
    if (parts.length > 0) return cut(parts)
  }
  const parts = []
  for (const line of lines) {
    if (!eligible(line)) continue
    parts.push(proseOf(line))
    if (parts.join(' ').length >= 150) break
  }
  return cut(parts)
}

/** Newest first. Only files that look like a dated report are listed. */
export function listReports(reportRoot) {
  if (!existsSync(reportRoot)) return []
  const rows = []
  for (const name of readdirSync(reportRoot)) {
    const match = REPORT_PATTERN.exec(name)
    if (!match) continue
    const full = join(reportRoot, name)
    let text = ''
    let bytes = 0
    let createdAt = ''
    try {
      text = readFileSync(full, 'utf8')
      const stat = statSync(full)
      bytes = stat.size
      createdAt = stat.mtime.toISOString()
    } catch {
      continue
    }
    rows.push({
      date: match[1],
      // Full stem is the stable detail key: `2026-W02-research-brief` and
      // `2026-12-deepdive` cannot be opened by their period prefix alone.
      key: name.replace(/\.md$/, ''),
      file: name,
      title: reportTitle(text, match[1]),
      items: reportItemCount(text),
      bytes,
      createdAt,
      category: reportCategory(name),
      summary: reportSummary(text),
    })
  }
  return rows.sort((a, b) => {
    // Newest first by actual generation time: this is the same stamp the card
    // shows as a relative time, so the list reads strictly in time order. The
    // filename period is only a tiebreaker — a weekly or monthly brief carries
    // an old period even when it was produced minutes ago.
    const byCreated = Date.parse(b.createdAt) - Date.parse(a.createdAt)
    if (Number.isFinite(byCreated) && byCreated !== 0) return byCreated
    const byPeriod = reportSortKey(b.key) - reportSortKey(a.key)
    if (Number.isFinite(byPeriod) && byPeriod !== 0) return byPeriod
    return a.key < b.key ? 1 : a.key > b.key ? -1 : 0
  })
}

/**
 * Full markdown for one report. Accepts the stable stem key from listReports
 * (`2026-W02-research-brief`) and the legacy date prefix (`2026-12-03`), so old
 * deep links keep working while weekly/monthly reports become openable.
 */
/** The period token of a report key: a date, an ISO week, or a month. */
export function reportPeriod(key) {
  const s = String(key || '')
  let m = /^(\d{4}-\d{2}-\d{2})/.exec(s)
  if (m) return m[1]
  m = /^(\d{4}-W\d{2})/.exec(s)
  if (m) return m[1]
  m = /^(\d{4}-\d{2})(?:-|$)/.exec(s)
  if (m) return m[1]
  return ''
}

export function resolveReportPath(reportRoot, date) {
  const requested = String(date || '')
  if (!/^[0-9A-Za-z-]+$/.test(requested)) return undefined
  if (!REPORT_KEY.test(requested) && !REPORT_PATTERN.test(requested + '-x.md')) return undefined
  const exact = join(reportRoot, requested + '.md')
  if (existsSync(exact)) return exact
  try {
    const match = readdirSync(reportRoot)
      .filter(name => name.startsWith(requested + '-') && name.endsWith('.md'))
      .sort()[0]
    if (match) return join(reportRoot, match)
  } catch { /* missing/unreadable directory reads as no report */ }
  return undefined
}

export function readReport(reportRoot, date) {
  const file = resolveReportPath(reportRoot, date)
  return file ? readFileSync(file, 'utf8') : undefined
}

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** Inline markdown (bold, code, links) on an already-escaped line. */
function inlineMd(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (whole, label, href) =>
      '<a href="' + href.replace(/"/g, '&quot;') + '" target="_blank" rel="noreferrer">' + label + '</a>')
}

/** Minimal markdown → HTML for the report subset (headings, quote, list, links). */
export function markdownToHtml(markdown) {
  const lines = String(markdown || '').split('\n')
  const out = []
  let listOpen = false
  const closeList = () => { if (listOpen) { out.push('</ul>'); listOpen = false } }
  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '')
    if (!line.trim()) { closeList(); continue }
    let m = /^(#{1,4})\s+(.*)$/.exec(line)
    if (m) { closeList(); const lvl = m[1].length; out.push('<h' + lvl + '>' + inlineMd(m[2]) + '</h' + lvl + '>'); continue }
    if (/^>\s?/.test(line)) { closeList(); out.push('<blockquote>' + inlineMd(line.replace(/^>\s?/, '')) + '</blockquote>'); continue }
    if (/^[-*]\s+/.test(line)) {
      if (!listOpen) { out.push('<ul>'); listOpen = true }
      out.push('<li>' + inlineMd(line.replace(/^[-*]\s+/, '')) + '</li>'); continue
    }
    if (/^-{3,}$/.test(line)) { closeList(); out.push('<hr>'); continue }
    closeList()
    out.push('<p>' + inlineMd(line) + '</p>')
  }
  closeList()
  return out.join('\n')
}

const REPORT_HTML_STYLE = [
  ':root{color-scheme:light dark}',
  '*{box-sizing:border-box}',
  'body{margin:0;background:#f5f6f8;color:#1f2328;font:16px/1.75 -apple-system,"Segoe UI",Roboto,"PingFang SC",sans-serif}',
  'article.report{width:100%;max-width:none;margin:0;padding:44px clamp(24px,4vw,72px) 90px;background:#fff;min-height:100vh}',
  'h2{font-size:24px;font-weight:700;margin:0 0 6px;letter-spacing:.1px}',
  'h3{font-size:18px;font-weight:650;margin:30px 0 8px;padding-left:12px;border-left:3px solid #2f63d6;line-height:1.5}',
  'h4{font-size:15px;margin:16px 0 6px;color:#57606a}',
  'p{margin:10px 0}',
  'blockquote{margin:0 0 20px;padding:10px 14px;background:#f1f5ff;border-left:3px solid #2f63d6;border-radius:8px;color:#4b5563;font-size:14px}',
  'ul{margin:8px 0;padding-left:20px}',
  'li{margin:4px 0}',
  'a{color:#2f63d6;text-decoration:none}a:hover{text-decoration:underline}',
  'strong{color:#111}',
  'code{background:#eef1f4;padding:1px 5px;border-radius:4px;font-size:.9em}',
  'hr{border:0;border-top:1px solid #e6e8eb;margin:22px 0}',
  '@media (prefers-color-scheme:dark){body{background:#0f1115;color:#e6e6e6}article.report{background:#16181d}h3{border-color:#4a8cff}blockquote{background:#1b2130;color:#aeb6c2}h4{color:#9aa3af}a{color:#6ea8ff}code{background:#22262e}strong{color:#fff}}',
].join('')

/** A self-contained, readable HTML page for one report (plugin fallback). */
export function renderReportHtml({ title, markdown, date, kind } = {}) {
  const heading = escapeHtml(title || date || '报告')
  const meta = escapeHtml([date, kind].filter(Boolean).join(' · '))
  return '<!doctype html><html lang="zh"><head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>' + heading + '</title><style>' + REPORT_HTML_STYLE + '</style></head><body>'
    + '<article class="report">'
    + (meta ? '<blockquote>' + meta + '</blockquote>' : '')
    + markdownToHtml(markdown)
    + '</article></body></html>'
}

/** Parse a report markdown into a Feishu digest: summary plus top item titles. */
export function reportDigest(text) {
  const md = String(text || '')
  const title = reportTitle(md, '')
  const summary = reportSummary(md, 120)
  const lines = md.split('\n')
  const items = []
  for (let i = 0; i < lines.length; i += 1) {
    const m = /^###\s+(.*)$/.exec(lines[i].trim())
    if (!m) continue
    const itemTitle = m[1].replace(/^[0-9]+[.、)]\s*/, '').replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D]/gu, '').trim()
    let source = ''
    for (let j = i + 1; j < Math.min(i + 6, lines.length); j += 1) {
      if (/来源/.test(lines[j])) {
        const clean = lines[j].replace(/[*>#]/g, '')
        const idx = clean.indexOf('来源')
        source = clean.slice(idx + 2).replace(/^[:：]\s*/, '').split('·')[0].trim()
        break
      }
    }
    items.push({ title: itemTitle, source })
    if (items.length >= 8) break
  }
  return { title, summary, items }
}

/**
 * Split the operation log into entries. Headings start a new entry; bullet
 * lines become its details. The file is append-only, so newest last — the page
 * shows newest first.
 */
export function parseOperationLog(text) {
  const lines = String(text || '').split('\n')
  const entries = []
  let current
  for (const raw of lines) {
    const line = raw.trimEnd()
    if (/^##\s+/.test(line)) {
      current = { heading: line.replace(/^##\s*/, '').trim(), details: [] }
      entries.push(current)
      continue
    }
    if (/^#\s+/.test(line)) continue
    if (!current) continue
    if (/^[-*]\s+/.test(line)) current.details.push(line.replace(/^[-*]\s*/, '').trim())
    else if (line.trim() && current.details.length > 0) {
      // Continuation of the previous bullet (the log wraps long entries).
      current.details[current.details.length - 1] += ' ' + line.trim()
    }
  }
  // Also surface the single-line "date | action | change" rows that follow a heading.
  for (const entry of entries) {
    const single = entry.details.filter(row => /^\d{4}-\d{2}-\d{2}\s*\|/.test(row))
    if (single.length > 0) entry.details = single
  }
  return entries.reverse()
}

export function readOperationLog(logRoot) {
  const full = join(logRoot, 'operation-log.md')
  if (!existsSync(full)) return { entries: [], bytes: 0 }
  const size = statSync(full).size
  // Guard against a runaway log: read the tail, not the whole file.
  const text = size > MAX_LOG_BYTES
    ? readFileSync(full, 'utf8').slice(-MAX_LOG_BYTES)
    : readFileSync(full, 'utf8')
  return { entries: parseOperationLog(text), bytes: size }
}

/** Collect files in the log directory with their sizes, newest first. */
export function listLogFiles(logRoot) {
  if (!existsSync(logRoot)) return []
  const rows = []
  for (const name of readdirSync(logRoot)) {
    const full = join(logRoot, name)
    try {
      const info = statSync(full)
      if (!info.isFile()) continue
      rows.push({ name, bytes: info.size, modifiedAt: info.mtime.toISOString() })
    } catch {
      continue
    }
  }
  return rows.sort((a, b) => (a.modifiedAt < b.modifiedAt ? 1 : -1))
}

/** Map a host schedule entry to the row shape the page renders. */
export function toTaskRow(entry) {
  return {
    id: String(entry?.id ?? ''),
    title: String(entry?.title ?? ''),
    status: String(entry?.status ?? ''),
    scheduledAt: String(entry?.scheduledAt ?? ''),
  }
}

/** Keep only tasks this plugin created; the title prefix is the only marker we own. */
export const TASK_PREFIX = '[DTI] '

export function filterDtiTasks(items) {
  return (Array.isArray(items) ? items : [])
    .filter(item => String(item?.title ?? '').startsWith(TASK_PREFIX))
    .map(toTaskRow)
}

/**
 * Full row for the task list: the host entry carries far more than the five
 * fields the first version rendered, and the detail page needs the rest.
 */
export function toTaskRowDetailed(entry) {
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

const WEEKDAY_LABELS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

/** One human line for the trigger, so the list can show "每周二 07:00" not a raw rule. */
/** Host times arrive as HH:mm:ss.SSS; the UI only ever needs HH:mm. */
export function shortTime(value) {
  const text = String(value ?? '')
  const match = /^(\d{1,2}):(\d{2})/.exec(text)
  return match ? match[1].padStart(2, '0') + ':' + match[2] : text
}

export function describeTrigger(entry) {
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
    const isNum = value => value !== undefined && value !== '*' && Number.isFinite(Number(value))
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

/** Same filter, richer rows. */
export function filterDtiTasksDetailed(items) {
  return (Array.isArray(items) ? items : [])
    .filter(item => String(item?.title ?? '').startsWith(TASK_PREFIX))
    .map(toTaskRowDetailed)
}

/**
 * Run history is append-only JSONL under the pipeline root: one line per
 * finished run. Malformed lines are skipped rather than failing the page.
 */
export function readRunHistory(runRoot, limit = 40) {
  const full = join(runRoot, 'runs.jsonl')
  if (!existsSync(full)) return []
  let text = ''
  try {
    text = readFileSync(full, 'utf8')
  } catch {
    return []
  }
  // Same runId may appear several times: the store is append-only, so status
  // transitions (queued -> running -> terminal) each add a line for one run.
  // Keep only the LAST line per runId — that is the newest state — while rows
  // without a runId (legacy/manual) each keep their own slot and are never
  // collapsed together.
  const byRun = new Map()
  let lineNo = 0
  for (const line of text.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed) continue
    lineNo += 1
    let parsed
    try {
      parsed = JSON.parse(trimmed)
    } catch {
      continue
    }
    if (!parsed || typeof parsed !== 'object') continue
    const row = normalizeRun(parsed)
    const key = row.runId ? 'run:' + row.runId : 'line:' + lineNo
    byRun.set(key, row)
  }
  const rows = [...byRun.values()]
  // Sort on the timestamp, not on file order: the writer is append-only today,
  // but a backfill or a manual edit would silently invert the list.
  rows.sort((a, b) => (a.startedAt < b.startedAt ? 1 : a.startedAt > b.startedAt ? -1 : 0))
  return rows.slice(0, Math.max(1, Number(limit) || 40))
}

function normalizeRun(row) {
  return {
    runId: String(row.runId ?? ''),
    taskId: String(row.taskId ?? ''),
    title: String(row.title ?? ''),
    // Keep the raw status here — callers may rely on the original value. The
    // dashboard/heatmap/alerts normalize aliases at their entry (canonRuns), so
    // success/passed/succeeded still land in one bucket without rewriting storage.
    status: String(row.status ?? 'unknown'),
    startedAt: String(row.startedAt ?? ''),
    finishedAt: String(row.finishedAt ?? ''),
    durationMs: Number(row.durationMs ?? 0),
    steps: Number(row.steps ?? 0),
    toolCalls: Number(row.toolCalls ?? 0),
    errorCount: Number(row.errorCount ?? 0),
    trigger: String(row.trigger ?? ''),
    sessionId: String(row.sessionId ?? ''),
    message: String(row.message ?? ''),
    // Per-error detail (severity + message + code) the runner captures, so the
    // Runs page can expand a run into an error list instead of one summary line.
    errors: Array.isArray(row.errors)
      ? row.errors.map(item => ({
        severity: String(item?.severity || 'error'),
        message: String(item?.message || ''),
        code: String(item?.code || ''),
      })).filter(item => item.message.length > 0)
      : [],
    // The runner records these richer fields; keep them for the expanded view
    // instead of throwing away useful execution facts in normalization.
    waves: Array.isArray(row.waves) ? row.waves : [],
    roles: Array.isArray(row.roles) ? row.roles : [],
    runtime: row.runtime && typeof row.runtime === 'object' ? row.runtime : {},
    delivery: row.delivery && typeof row.delivery === 'object' ? row.delivery : undefined,
  }
}

/**
 * Wave-level history for one run. The engine records each wave as a line in
 * <runRoot>/<runId>/waves.jsonl (append-only). The page only needs a read path
 * here; the runner owns the writes (see automation/lib/run-record.js).
 *
 * `runKey` may be a runId (the directory name), or a sessionId/taskId that
 * runs.jsonl can resolve back to a runId — the route does not force the caller
 * to know which. Missing, torn or traversal-shaped inputs read as an empty list
 * so the page degrades instead of throwing. Rows come back in wave order, which
 * is the order the runner executes them in.
 */
export function readWaveHistory(runRoot, runKey) {
  const key = String(runKey ?? '').trim()
  // A path segment, never a path: reject separators and dot segments outright.
  if (!key || key === '.' || key === '..' || key.includes('/') || key.includes('\\')) return []
  const candidates = [key]
  if (!existsSync(join(runRoot, key, 'waves.jsonl'))) {
    // Directory is keyed by runId; a sessionId/taskId needs one lookup hop.
    const hit = readRunHistory(runRoot, 500).find(run =>
      run.runId === key || run.sessionId === key || run.taskId === key)
    if (hit && hit.runId && hit.runId !== key) candidates.push(hit.runId)
  }
  for (const id of candidates) {
    const full = join(runRoot, id, 'waves.jsonl')
    if (!existsSync(full)) continue
    let text = ''
    try {
      text = readFileSync(full, 'utf8')
    } catch {
      continue
    }
    const rows = []
    const byWave = new Map()
    for (const line of text.split('\n')) {
      const trimmed = line.trim()
      if (!trimmed) continue
      let parsed
      try {
        parsed = JSON.parse(trimmed)
      } catch {
        continue
      }
      if (!parsed || typeof parsed !== 'object') continue
      const row = {
        ...parsed,
        runId: String(parsed.runId ?? id),
        wave: Number(parsed.wave ?? 1),
        status: String(parsed.status ?? 'unknown'),
      }
      if (!Array.isArray(row.roles)) row.roles = []
      // The wave store is append-only: running -> succeeded is two lines for
      // one wave. The newest line is the state the page must show.
      byWave.set(row.wave, row)
    }
    return [...byWave.values()].sort((a, b) => Number(a.wave) - Number(b.wave))
  }
  return []
}

/**
 * Scheduler state the automation plugin persists to <runRoot>/scheduler.json
 * ({ lastFiredAt: {taskId: iso}, leases: {taskId: {runId, startedAt}} }). The
 * page shows this snapshot; it never drives the scheduler. Missing or torn
 * files read as empty maps so the status endpoint is always answerable.
 */
export function readSchedulerState(runRoot) {
  const full = join(runRoot, 'scheduler.json')
  if (!existsSync(full)) return { lastFiredAt: {}, leases: {} }
  let parsed
  try {
    parsed = JSON.parse(readFileSync(full, 'utf8'))
  } catch {
    return { lastFiredAt: {}, leases: {} }
  }
  const asMap = value => (value && typeof value === 'object' && !Array.isArray(value) ? value : {})
  return { lastFiredAt: asMap(parsed?.lastFiredAt), leases: asMap(parsed?.leases) }
}

/**
 * CapGen template order: daily -> weekly -> monthly -> once, then title.
 * Used by both the JSON and markdown template lists so the UI order is stable.
 */
export function compareTemplates(a, b) {
  const order = { daily: 0, weekly: 1, monthly: 2, cron: 2, once: 3, at: 3 }
  const cadenceOf = row => String(row?.cadence ?? row?.timing?.kind ?? '').toLowerCase()
  const ac = order[cadenceOf(a)] ?? 9
  const bc = order[cadenceOf(b)] ?? 9
  if (ac !== bc) return ac - bc
  const title = String(a?.title ?? '').localeCompare(String(b?.title ?? ''))
  if (title !== 0) return title
  return String(a?.id ?? '').localeCompare(String(b?.id ?? ''))
}

/**
 * Templates are plain JSON files under <root>/templates. A template is only
 * offered when it parses and declares a title and a prompt.
 */
export function listTemplates(templateRoot) {
  if (!existsSync(templateRoot)) return []
  const rows = []
  for (const name of readdirSync(templateRoot)) {
    if (!name.endsWith('.json')) continue
    try {
      const parsed = JSON.parse(readFileSync(join(templateRoot, name), 'utf8'))
      if (!parsed || typeof parsed !== 'object') continue
      if (!parsed.title || !parsed.prompt) continue
      const timeZone = String(parsed.timeZone ?? 'Asia/Shanghai')
      rows.push({
        id: name.replace(/\.json$/, ''),
        title: String(parsed.title),
        summary: String(parsed.summary ?? ''),
        category: String(parsed.category ?? ''),
        trigger: String(parsed.trigger ?? ''),
        timeZone,
        // The row is only listed when a prompt exists; dropping it here would
        // force the caller to fall back to the one-line summary as the task
        // instruction, which is a different (much weaker) prompt.
        prompt: String(parsed.prompt),
        builtin: parsed.builtin === true,
        // A template is only addable when it resolves to a timing the host
        // accepts. Deriving it here (not in the browser) keeps one source of
        // truth and lets the rule be unit-tested without a host.
        timing: templateTiming(parsed, timeZone),
      })
    } catch {
      continue
    }
  }
  // Markdown templates are richer (frontmatter + body), so they win on id clash.
  const merged = new Map()
  for (const row of rows) merged.set(row.id, row)
  for (const row of listMarkdownTemplates(templateRoot)) merged.set(row.id, row)
  return [...merged.values()].sort((a, b) => {
    if (a.builtin !== b.builtin) return a.builtin ? -1 : 1
    return compareTemplates(a, b)
  })
}

/** Canonicalize status on incoming run rows so aliases never split a bucket. */
function canonRuns(runs) {
  return (Array.isArray(runs) ? runs : []).map(run => ({
    ...run,
    status: normalizeRunStatus(run?.status),
  }))
}

/** Dashboard counters for the overview tab; every number is derived, never guessed. */
export function summarize(reports, runs, tasks) {
  const rows = canonRuns(runs)
  const today = new Date().toISOString().slice(0, 10)
  const todayRuns = rows.filter(run => String(run.startedAt ?? '').slice(0, 10) === today)
  const ok = rows.filter(run => run.status === 'succeeded').length
  return {
    reportCount: reports.length,
    latestReport: reports[0]?.date ?? '',
    latestReportItems: reports[0]?.items ?? 0,
    taskCount: tasks.length,
    enabledTasks: tasks.filter(task => task.enabled).length,
    runCount: rows.length,
    todayRuns: todayRuns.length,
    successCount: ok,
    failureCount: rows.filter(run => run.status === 'failed').length,
    totalErrors: rows.reduce((sum, run) => sum + (Number(run.errorCount) || 0), 0),
  }
}

/**
 * Append one run record. The store is JSONL so a crash mid-write loses at most
 * the last line, and a reader that hits a partial line skips it.
 */
export function appendRun(runRoot, row) {
  const payload = normalizeRun(row && typeof row === 'object' ? row : {})
  const target = join(runRoot, 'runs.jsonl')
  mkdirSync(runRoot, { recursive: true })
  appendFileSync(target, JSON.stringify(payload) + '\n', 'utf8')
  return payload
}
/**
 * Turn a template into the timing union the schedule service accepts.
 * Templates written by hand carry a human "trigger" line, so the clock and the
 * weekday set are parsed back out of it instead of being retyped. Returns null
 * when nothing usable can be derived: the caller then hides the add button
 * rather than sending a rule the host will reject.
 */
export function templateTiming(parsed, fallbackZone) {
  const source = parsed && typeof parsed === 'object' ? parsed : {}
  const zone = String(source.timeZone || fallbackZone || 'Asia/Shanghai')
  // Explicit structured timing always wins over the display string. A listed
  // row carries this, and re-deriving from it would drop the cadence and fall
  // back to daily — so the resolved value is returned as-is.
  if (source.timing && typeof source.timing === 'object' && source.timing.kind) {
    return source.timing
  }
  // Markdown frontmatter states the rule directly (cadence + time + weekdays);
  // JSON templates only have a human trigger line. Honour the explicit shape
  // first so a monthly template is not flattened into a daily one.
  if (source.cadence) {
    const cadence = String(source.cadence)
    const clockValue = String(source.time || '08:00')
    const clockMatch = /^(\d{1,2}):(\d{2})/.exec(clockValue)
    const clock = clockMatch ? pad2(Number(clockMatch[1])) + ':' + clockMatch[2] + ':00' : '08:00:00'
    if (cadence === 'monthly') {
      const day = Math.min(31, Math.max(1, Number(source.dayOfMonth) || 1))
      // Cron order is minute hour day-of-month.
      const minute = clock.slice(3, 5)
      const hour = String(Number(clock.slice(0, 2)))
      return { kind: 'cron', cron: { expression: minute + ' ' + hour + ' ' + day + ' * *', time_zone: zone } }
    }
    if (cadence === 'weekly') {
      const weekdays = Array.isArray(source.weekdays)
        ? [...new Set(source.weekdays.map(Number).filter(d => d >= 1 && d <= 7))].sort((a, b) => a - b)
        : []
      if (weekdays.length > 0) return { kind: 'weekly', weekly: { time: clock, time_zone: zone, weekdays } }
      return { kind: 'daily', daily: { time: clock, time_zone: zone } }
    }
    return { kind: 'daily', daily: { time: clock, time_zone: zone } }
  }
  const trigger = String(source.trigger || '')
  const clock = /(\d{1,2}):(\d{2})/.exec(trigger)
  const time = clock ? pad2(Number(clock[1])) + ':' + clock[2] : '08:00'
  // Monthly first: "每月1日" also contains a weekday-looking 日, so the monthly
  // test has to run before the weekday parse or it would be read as Sunday.
  const monthlyDay = dayOfMonthFromTrigger(trigger)
  if (monthlyDay !== null) {
    // Cron order is minute hour day-of-month.
    const cronMinute = time.slice(3, 5)
    const cronHour = String(Number(time.slice(0, 2)))
    return { kind: 'cron', cron: { expression: cronMinute + ' ' + cronHour + ' ' + monthlyDay + ' * *', time_zone: zone } }
  }
  const weekdays = weekdaysFromTrigger(trigger)
  if (weekdays.length > 0) return { kind: 'weekly', weekly: { time: time + ':00', time_zone: zone, weekdays } }
  return { kind: 'daily', daily: { time: time + ':00', time_zone: zone } }
}

/**
 * "每月1日 09:00" and "每月 15 号" both name a day of month. Returns null when
 * the text is not monthly, so the weekday and daily paths stay unaffected.
 */
export function dayOfMonthFromTrigger(trigger) {
  const text = String(trigger || '')
  if (!/每\s*个?\s*月|月\s*\d+\s*[日号]/.test(text)) return null
  const match = /月\s*(\d{1,2})\s*[日号]/.exec(text)
  if (!match) return null
  const day = Number(match[1])
  return day >= 1 && day <= 31 ? day : null
}

const WEEKDAY_TOKENS = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 日: 7, 天: 7 }

/** "每周一、周三" and "每周一,周三" both yield [1, 3]; "每天" yields []. */
export function weekdaysFromTrigger(trigger) {
  const text = String(trigger || '')
  if (!/每\s*周|周[一二三四五六日天]/.test(text)) return []
  const found = new Set()
  for (const [, day] of text.matchAll(/周\s*([一二三四五六日天])/g)) {
    const value = WEEKDAY_TOKENS[day]
    if (value) found.add(value)
  }
  return [...found].sort((a, b) => a - b)
}

function pad2(value) {
  const text = String(Number(value) || 0)
  return text.length >= 2 ? text : '0' + text
}

/** Clamp a structured timing to the two shapes this page can edit. */
export function normalizeTiming(timing, fallbackZone) {
  // The zone lives inside the kind object ("weekly.time_zone"), not at the top
  // level: reading only the outer field silently replaced an explicit UTC rule
  // with the caller's default.
  const inner = timing?.kind === 'weekly' ? timing.weekly : timing?.daily
  const zone = String(inner?.time_zone || inner?.timeZone || timing?.time_zone || timing?.timeZone || fallbackZone || 'Asia/Shanghai')
  if (timing.kind === 'weekly') {
    const weekdays = Array.isArray(timing.weekly?.weekdays)
      ? [...new Set(timing.weekly.weekdays.map(Number).filter(d => d >= 1 && d <= 7))].sort((a, b) => a - b)
      : []
    const time = normalizeClock(timing.weekly?.time)
    if (weekdays.length > 0) return { kind: 'weekly', weekly: { time, time_zone: zone, weekdays } }
    return { kind: 'daily', daily: { time, time_zone: zone } }
  }
  return { kind: 'daily', daily: { time: normalizeClock(timing.daily?.time), time_zone: zone } }
}

/** Host stores "HH:mm:ss.SSS"; a bare "HH:mm" would be rejected. */
export function normalizeClock(value) {
  const match = /^(\d{1,2}):(\d{2})/.exec(String(value || ''))
  if (!match) return '08:00:00'
  return pad2(Number(match[1])) + ':' + match[2] + ':00'
}

/**
 * Runs per calendar day for the trailing window. Every cell is counted from a
 * real run record; days with no record are zero, never interpolated.
 */
export function buildHeatmap(runs, options = {}) {
  const today = options.today ? new Date(options.today) : new Date()
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  // Three windows, in priority order: a whole calendar year (Jan 1 → Dec 31),
  // a trailing month count, or a trailing day count. Days after today are
  // zero-filled and flagged `future` so the whole year keeps its shape.
  const yearMode = Boolean(options.year)
  const months = Number(options.months)
  let start
  let stop = end
  if (yearMode) {
    start = new Date(end.getFullYear(), 0, 1)
    stop = new Date(end.getFullYear(), 11, 31)
  } else if (months > 0) {
    // The last `months` months, ending on the current month: start on the first
    // of the month `months` back (Dec 2025 → Dec 2026 for a 12-month view, as
    // the reference calendar shows both endpoint months).
    const span = Math.max(1, Math.min(24, months))
    start = new Date(end.getFullYear(), end.getMonth() - span, 1)
  } else {
    const days = Math.max(1, Math.min(400, Number(options.days) || 28))
    start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - (days - 1))
  }
  const cells = []
  const byDate = new Map()
  const taskId = String(options.taskId || '')
  for (const run of canonRuns(runs)) {
    // Filtering here (not in the caller) keeps the zero-fill window identical
    // whether or not a task is selected.
    if (taskId && String(run?.taskId || '') !== taskId) continue
    const date = String(run?.startedAt || '').slice(0, 10)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue
    const bucket = byDate.get(date) || { total: 0, success: 0, failed: 0, errors: 0 }
    bucket.total += 1
    if (run.status === 'succeeded') bucket.success += 1
    else if (run.status === 'failed') bucket.failed += 1
    bucket.errors += Number(run.errorCount) || 0
    byDate.set(date, bucket)
  }
  for (let day = new Date(start); day <= stop; day.setDate(day.getDate() + 1)) {
    const date = day.getFullYear() + '-' + pad2(day.getMonth() + 1) + '-' + pad2(day.getDate())
    const bucket = byDate.get(date) || { total: 0, success: 0, failed: 0, errors: 0 }
    cells.push({ date, weekday: day.getDay(), future: day > end, ...bucket })
  }
  return cells
}

/** Totals over a heatmap window: every number derives from the cells. */
export function summarizeHeatmap(cells) {
  const rows = Array.isArray(cells) ? cells : []
  return rows.reduce((acc, cell) => {
    acc.total += Number(cell.total) || 0
    acc.success += Number(cell.success) || 0
    acc.failed += Number(cell.failed) || 0
    acc.errors += Number(cell.errors) || 0
    return acc
  }, { total: 0, success: 0, failed: 0, errors: 0 })
}
/**
 * Run health aggregate (CapGen healthOf parity): counts per canonical state,
 * the newest failures, and the next scheduled runs. Every number derives from
 * real records; a state with no rows is simply absent from the counts.
 */
export function buildRunHealth(runs, tasks, options = {}) {
  const rows = canonRuns(runs)
  const taskRows = Array.isArray(tasks) ? tasks : []
  const counts = {}
  for (const run of rows) {
    const { status } = runStateOf(run)
    counts[status] = (counts[status] || 0) + 1
  }
  const failedStates = ['failed', 'timed_out', 'blocked_requires_user', 'unknown_after_restart']
  // Runs outlive the task table. A stale demo/deleted task must not keep the
  // board banner red forever; only failures belonging to a current task count.
  const taskIds = new Set(taskRows.map(task => String(task.id || '')))
  const recentIssues = rows
    .filter(run => taskIds.has(String(run.taskId || '')))
    .filter(run => failedStates.includes(runStateOf(run).status))
    .slice(0, 5)
    .map(run => ({
      taskId: String(run.taskId || ''),
      title: String(run.title || run.taskId || ''),
      status: runStateOf(run).status,
      startedAt: String(run.startedAt || ''),
      errorCount: Number(run.errorCount) || 0,
    }))
  const nextRuns = taskRows
    .filter(task => task.status === 'active' && task.nextRunAt)
    .sort((a, b) => String(a.nextRunAt).localeCompare(String(b.nextRunAt)))
    .slice(0, 3)
    .map(task => ({ id: String(task.id || ''), title: String(task.title || ''), nextRunAt: String(task.nextRunAt) }))
  return { counts, recentIssues, nextRuns, total: rows.length, active: counts.running || 0 }
}

/**
 * Alerts derived from real run records and task state. Nothing here is
 * invented: an alert only exists when a record proves it. Ordered by severity
 * so the page can show the worst three without re-sorting.
 */
export function buildNotices(runs, tasks, options = {}) {
  const list = []
  const runRows = canonRuns(runs)
  const taskRows = Array.isArray(tasks) ? tasks : []
  const staleHours = Math.max(1, Number(options.staleHours) || 48)
  const now = options.now ? new Date(options.now) : new Date()

  // Newest run per task, so a single failure does not repeat in the list.
  const latest = new Map()
  for (const run of runRows) {
    const key = String(run?.taskId || '')
    if (!key) continue
    const at = String(run?.startedAt || '')
    const prev = latest.get(key)
    if (!prev || at > prev.startedAt) latest.set(key, { startedAt: at, status: run.status, errorCount: Number(run.errorCount) || 0 })
  }

  for (const task of taskRows) {
    const title = String(task?.title || task?.id || '')
    const key = String(task?.id || '')
    const last = latest.get(key)
    if (task.status === 'ended') {
      list.push({ level: 'warn', kind: 'ended', taskId: key, title, detail: '任务已结束，不再调度' })
      continue
    }
    if (last && last.status === 'failed') {
      list.push({ level: 'error', kind: 'failed', taskId: key, title, detail: '最近一次运行失败，错误 ' + last.errorCount + ' 条' })
    }
    // A paused task is only worth surfacing when it was never paused on purpose
    // — the page cannot know intent, so it states the fact and lets the user judge.
    if (task.status === 'paused') {
      list.push({ level: 'info', kind: 'paused', taskId: key, title, detail: '任务已暂停，不会按计划触发' })
    }
    if (last && last.startedAt) {
      const started = new Date(last.startedAt)
      const hours = (now.getTime() - started.getTime()) / 3600000
      if (Number.isFinite(hours) && hours >= staleHours) {
        list.push({ level: 'warn', kind: 'stale', taskId: key, title, detail: '已 ' + Math.floor(hours) + ' 小时未运行' })
      }
    }
  }

  // Tasks that have never run are a different signal from "stopped running".
  for (const task of taskRows) {
    const key = String(task?.id || '')
    if (!key || latest.has(key)) continue
    if (task.status !== 'active') continue
    list.push({ level: 'info', kind: 'never', taskId: key, title: String(task?.title || key), detail: '尚未运行过' })
  }

  const order = { error: 0, warn: 1, info: 2 }
  return list.sort((a, b) => (order[a.level] ?? 9) - (order[b.level] ?? 9))
}
/**
 * Markdown templates carry frontmatter (cadence, output, variables)
 * and a body with {{placeholders}}. They are the richer source, so they win over
 * a JSON template with the same id.
 */
export function listMarkdownTemplates(dir) {
  if (!existsSync(dir)) return []
  const rows = []
  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.md')) continue
    let text = ''
    try { text = readFileSync(join(dir, name), 'utf8') } catch { continue }
    const parsed = parseFrontmatter(text)
    const meta = parsed.meta
    if (!meta.id || !meta.title || !meta.cadence) continue
    rows.push({
      id: String(meta.id),
      // A task is created from a template and records which revision it came
      // from, so a later template edit can be told apart from a stale task.
      version: Number.isFinite(Number(meta.version)) ? Number(meta.version) : 1,
      title: String(meta.title),
      summary: String(meta.description || ''),
      category: cadenceLabel(meta.cadence),
      trigger: describeCadence(meta),
      timeZone: String(meta.timezone || 'Asia/Shanghai'),
      builtin: true,
      cadence: String(meta.cadence),
      time: String(meta.time || '08:00'),
      weekdays: Array.isArray(meta.weekdays) ? meta.weekdays.map(Number) : [],
      output: String(meta.output || ''),
      variables: Array.isArray(meta.variables) ? meta.variables.map(String) : [],
      // The user-facing order: a short description of what the task does. The
      // body below stays plugin-owned execution logic and is not shown as an
      // editable instruction.
      instruction: String(meta.instruction || '').trim(),
      body: parsed.body,
      source: 'markdown',
      // The add button is disabled without a usable timing, so the row has to
      // carry one — deriving it here keeps the browser from guessing.
      timing: templateTiming(meta, String(meta.timezone || 'Asia/Shanghai')),
    })
  }
  return rows
}

/** "daily" -> 日报, "weekly" -> 周报, "monthly" -> 月度. */
export function cadenceLabel(cadence) {
  const value = String(cadence || '')
  if (value === 'weekly') return '周报'
  if (value === 'monthly') return '月度'
  return '日报'
}

/** Human trigger line rebuilt from cadence fields, never hand-written. */
export function describeCadence(meta) {
  const time = String(meta?.time || '08:00')
  const cadence = String(meta?.cadence || 'daily')
  if (cadence === 'weekly') {
    const names = { 1: '一', 2: '二', 3: '三', 4: '四', 5: '五', 6: '六', 7: '日' }
    const days = Array.isArray(meta?.weekdays) && meta.weekdays.length > 0 ? meta.weekdays.map(Number) : [1]
    return '每周' + days.map(d => names[d] || '一').join('、') + ' ' + time
  }
  if (cadence === 'monthly') return '每月 1 日 ' + time
  return '每天 ' + time
}

/** Minimal frontmatter reader: key: value, and [a, b] lists. */
export function parseFrontmatter(text) {
  const lines = String(text || '').split(/\r?\n/)
  if (lines[0] !== '---') return { meta: {}, body: String(text || '').trim() }
  let end = -1
  for (let i = 1; i < lines.length; i += 1) {
    if (lines[i] === '---') { end = i; break }
  }
  if (end < 0) return { meta: {}, body: String(text || '').trim() }
  const meta = {}
  for (const line of lines.slice(1, end)) {
    const at = line.indexOf(':')
    if (at <= 0) continue
    const key = line.slice(0, at).trim()
    const raw = line.slice(at + 1).trim()
    if (raw.startsWith('[') && raw.endsWith(']')) {
      const inner = raw.slice(1, -1).trim()
      meta[key] = inner.length === 0 ? [] : inner.split(',').map(item => item.trim().replace(/^["']|["']$/g, ''))
    } else {
      meta[key] = raw.replace(/^["']|["']$/g, '')
    }
  }
  return { meta, body: lines.slice(end + 1).join('\n').trim() }
}

/** Replace {{name}} placeholders; unknown placeholders are left visible. */
export function renderTemplateBody(body, vars) {
  let out = String(body || '')
  for (const key of Object.keys(vars || {})) {
    out = out.split('{{' + key + '}}').join(String(vars[key]))
  }
  return out
}

/** Placeholders still present after rendering. */
export function unresolvedPlaceholders(text) {
  const found = []
  const re = /\{\{([a-zA-Z0-9_]+)\}\}/g
  let match
  while ((match = re.exec(String(text || ''))) !== null) {
    if (!found.includes(match[1])) found.push(match[1])
  }
  return found
}