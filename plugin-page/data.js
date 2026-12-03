/**
 * Read the digital-twin pipeline's real output for the page.
 *
 * Pure functions over the file system and the schedule service, so the page's
 * data contract can be tested without a running host.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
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
