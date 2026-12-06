/**
 * Operation log and log-directory reads for the reports page.
 *
 * These live apart from the report renderer because they answer a different
 * question: the renderer turns markdown into HTML, while this module reports what
 * happened on disk. Splitting them keeps each file under the module budget and
 * lets the log format change without touching report rendering.
 *
 * Everything derives from files on disk; a missing or torn file reads as empty so
 * the page always answers.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

/** A log file larger than this is read from its tail only. */
const MAX_LOG_BYTES = 512 * 1024

/** One entry of the operation log: a heading plus its bullet details. */
export interface OperationLogEntry {
  heading: string
  details: string[]
}

export interface OperationLog {
  entries: OperationLogEntry[]
  bytes: number
}

/** One file in the log directory. */
export interface LogFileRow {
  name: string
  bytes: number
  modifiedAt: string
}

/**
 * Split the operation log into entries. Headings start a new entry; bullet
 * lines become its details. The file is append-only, so newest last — the page
 * shows newest first.
 */
export function parseOperationLog(text: unknown): OperationLogEntry[] {
  const lines = String(text || '').split('\n')
  const entries: OperationLogEntry[] = []
  let current: OperationLogEntry | undefined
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

export function readOperationLog(logRoot: string): OperationLog {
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
export function listLogFiles(logRoot: string): LogFileRow[] {
  if (!existsSync(logRoot)) return []
  const rows: LogFileRow[] = []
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
