/**
 * Read the digital-twin pipeline's real output for the page.
 *
 * Pure functions over the file system and the schedule service, so the page's
 * data contract can be tested without a running host.
 */
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const REPORT_PATTERN = /^(\d{4}-\d{2}-\d{2})-.*\.md$/
const MAX_LOG_BYTES = 512 * 1024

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
    try {
      text = readFileSync(full, 'utf8')
      bytes = statSync(full).size
    } catch {
      continue
    }
    rows.push({
      date: match[1],
      file: name,
      title: reportTitle(text, match[1]),
      items: reportItemCount(text),
      bytes,
    })
  }
  return rows.sort((a, b) => (a.date < b.date ? 1 : -1))
}

/** Full markdown for one dated report, or undefined when it does not exist. */
export function readReport(reportRoot, date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || ''))) return undefined
  const full = join(reportRoot, date + '-digital-twin-intel.md')
  if (!existsSync(full)) return undefined
  return readFileSync(full, 'utf8')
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
    agentPreset: String(entry?.agentPreset ?? ''),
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
  if (kind === 'cron') return String(entry?.expression ?? 'cron') + suffix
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
  const rows = []
  for (const line of text.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed) continue
    try {
      const parsed = JSON.parse(trimmed)
      if (parsed && typeof parsed === 'object') rows.push(normalizeRun(parsed))
    } catch {
      continue
    }
  }
  // Sort on the timestamp, not on file order: the writer is append-only today,
  // but a backfill or a manual edit would silently invert the list.
  rows.sort((a, b) => (a.startedAt < b.startedAt ? 1 : a.startedAt > b.startedAt ? -1 : 0))
  return rows.slice(0, Math.max(1, Number(limit) || 40))
}

function normalizeRun(row) {
  return {
    taskId: String(row.taskId ?? ''),
    title: String(row.title ?? ''),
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
  }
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
      rows.push({
        id: name.replace(/\.json$/, ''),
        title: String(parsed.title),
        summary: String(parsed.summary ?? ''),
        category: String(parsed.category ?? ''),
        trigger: String(parsed.trigger ?? ''),
        timeZone: String(parsed.timeZone ?? 'Asia/Shanghai'),
        builtin: parsed.builtin === true,
      })
    } catch {
      continue
    }
  }
  return rows.sort((a, b) => (a.builtin === b.builtin ? a.title.localeCompare(b.title) : a.builtin ? -1 : 1))
}

/** Dashboard counters for the overview tab; every number is derived, never guessed. */
export function summarize(reports, runs, tasks) {
  const today = new Date().toISOString().slice(0, 10)
  const todayRuns = runs.filter(run => run.startedAt.slice(0, 10) === today)
  const ok = runs.filter(run => run.status === 'success').length
  return {
    reportCount: reports.length,
    latestReport: reports[0]?.date ?? '',
    latestReportItems: reports[0]?.items ?? 0,
    taskCount: tasks.length,
    enabledTasks: tasks.filter(task => task.enabled).length,
    runCount: runs.length,
    todayRuns: todayRuns.length,
    successCount: ok,
    failureCount: runs.filter(run => run.status === 'failed').length,
    totalErrors: runs.reduce((sum, run) => sum + run.errorCount, 0),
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
