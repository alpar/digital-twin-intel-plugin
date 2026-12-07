/**
 * Backfill run errors from the session logs.
 *
 * A run record only knows what the runner observed while it was live. Failures
 * that happened before error collection existed (or inside a subagent whose
 * lineage was misread) left no trace in runs.jsonl even though the session log
 * records them. This script re-reads each run's session tree and rebuilds the
 * error list from what actually happened.
 *
 * Usage: node scripts/backfill-run-errors.mjs [--dry]
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const HOME = process.env.HOME
const RUN_ROOT = join(HOME, '.dsh/automation/digital-twin-intel-pipeline/runs')
const SESSION_ROOT = join(HOME, '.dsh/sessions')
const DRY = process.argv.includes('--dry')
// Optional single-run target: `--run <runId>` patches just that run, so an
// operator can repair one report without rewriting the whole history.
const runArg = process.argv.indexOf('--run')
const ONLY_RUN = runArg >= 0 ? String(process.argv[runArg + 1] || '') : ''
// A still-running run keeps appending; reconstructing now would be overwritten by
// its terminal row. Leave it for the next backfill after it settles.
const ACTIVE_STATUS = new Set(['queued', 'starting', 'running'])

const MAX_MESSAGE = 2000
const SECRET_PATTERNS = [
  /\bBearer\s+[A-Za-z0-9._~+/-]+=*/gi,
  /\bsk-[A-Za-z0-9_-]{8,}/g,
  /\b(?=[A-Za-z0-9_-]{32,}\b)(?=[^\s]*[A-Z])(?=[^\s]*[a-z])(?=[^\s]*\d)[A-Za-z0-9_-]+\b/g,
]
const HOST_PATH = /(?:[A-Za-z]:\\|\/(?:Users|home|app|var|tmp|opt)\/)[^\s"'`:()]+[\\/][^\s"'`:()]*/g

function sanitize(value) {
  let text = String(value ?? '')
  text = text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/\r\n?/g, '\n')
  for (const p of SECRET_PATTERNS) text = text.replace(p, '[redacted]')
  text = text.replace(HOST_PATH, '[path]').trim()
  return text.length > MAX_MESSAGE ? text.slice(0, MAX_MESSAGE - 3) + '...' : text
}

/** Every session directory in every workspace, indexed by session id. */
function indexSessions() {
  const index = new Map()
  if (!existsSync(SESSION_ROOT)) return index
  for (const group of readdirSync(SESSION_ROOT)) {
    const groupDir = join(SESSION_ROOT, group)
    let entries = []
    try { entries = readdirSync(groupDir) } catch { continue }
    for (const name of entries) {
      const id = name.replace(/^session-/, '')
      const dir = join(groupDir, name)
      let files = []
      try { files = readdirSync(dir).filter(f => f.endsWith('.zstd')) } catch { continue }
      if (files.length > 0) index.set(id, join(dir, files[0]))
    }
  }
  return index
}

/** Decompress one session log into event objects. */
function readEvents(file) {
  let text = ''
  try {
    text = execFileSync('zstd', ['-dc', file], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 })
  } catch {
    return []
  }
  const events = []
  for (const line of text.split('\n')) {
    if (!line.trim()) continue
    try { events.push(JSON.parse(line)) } catch { /* torn tail */ }
  }
  return events
}

/** The parent session id a child was created under, from its header. */
function parentOf(events) {
  const header = events.find(e => e.type === 'session')
  return header ? String(header.parentSession || '') : ''
}

/** Parse a tool call's arguments: the host sends a JSON string, not an object. */
function parseArgs(raw) {
  if (raw && typeof raw === 'object') return raw
  if (typeof raw !== 'string' || raw.trim().length === 0) return undefined
  try {
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : undefined
  } catch {
    return undefined
  }
}

/** Tool failures observed in one session log. */
function failuresOf(events) {
  const names = new Map()
  const calls = new Map()
  const out = []
  for (const e of events) {
    const data = e.data || {}
    if (e.type === 'tool/call' || e.type === 'tool/ptc-dispatch') {
      const id = String(data.callId || '')
      if (!id) continue
      names.set(id, String(data.name || 'tool'))
      const args = parseArgs(data.arguments !== undefined ? data.arguments : data.args)
      if (args) {
        const parts = []
        for (const key of ['queries', 'query', 'q', 'url', 'path', 'file_path', 'command', 'repo', 'subreddit', 'platform', 'name', 'description']) {
          const v = args[key]
          const text = Array.isArray(v) ? v.join(', ') : typeof v === 'string' ? v.trim() : ''
          if (text) parts.push(text.length > 120 ? text.slice(0, 117) + '...' : text)
          if (parts.length >= 2) break
        }
        if (parts.length === 0) {
          const small = {}
          for (const [k, v] of Object.entries(args)) {
            if (['prompt', 'instruction', 'content', 'body', 'html', 'text', 'markdown', 'messages', 'stack'].includes(k)) continue
            small[k] = v
          }
          let json = ''
          try { json = JSON.stringify(small) } catch { json = '' }
          if (json && json !== '{}') parts.push(json.length > 120 ? json.slice(0, 117) + '...' : json)
        }
        if (parts.length) calls.set(id, parts.join(' · '))
      }
      continue
    }
    if (e.type !== 'tool/result') continue
    const message = data.message || {}
    if (message.isError !== true) continue
    const callId = String(message.toolCallId || '')
    const body = Array.isArray(message.content)
      ? message.content.map(b => (typeof b === 'string' ? b : b && b.text) || '').join('\n').trim()
      : ''
    const reason = String((data.error && (data.error.reason || data.error.message)) || '').trim()
    const combined = [body, reason && !body.includes(reason) ? reason : ''].filter(Boolean).join(' — ')
    out.push({
      at: new Date(Number(e.time) || Date.now()).toISOString(),
      phase: 'tool',
      severity: 'warn',
      code: String((data.error && (data.error.code || data.error.name)) || 'tool_error'),
      message: sanitize(combined || '工具调用失败。'),
      ...(names.has(callId) ? { tool: names.get(callId) } : {}),
      ...(callId ? { callId } : {}),
      ...(calls.has(callId) ? { call: calls.get(callId) } : {}),
    })
  }
  return out
}

const sessions = indexSessions()
// children: parentId -> [childId]
const children = new Map()
const cache = new Map()
for (const [id, file] of sessions) {
  const events = readEvents(file)
  cache.set(id, events)
  const parent = parentOf(events)
  if (parent) {
    // A session directory key strips a leading `session-` prefix, but a header's
    // `parentSession` keeps it. Normalize both sides or no subagent is ever
    // linked to its root and every subagent failure is silently dropped.
    const parentKey = String(parent).replace(/^session-/, '')
    if (!children.has(parentKey)) children.set(parentKey, [])
    children.get(parentKey).push(id)
  }
}

/** All failures in a run's session tree, main session first. */
function treeFailures(rootId) {
  const seen = new Set()
  const queue = [rootId]
  const all = []
  while (queue.length > 0) {
    const id = queue.shift()
    if (seen.has(id)) continue
    seen.add(id)
    const events = cache.get(id)
    if (events) all.push(...failuresOf(events))
    for (const child of children.get(id) || []) queue.push(child)
  }
  return all
}

// --- rewrite runs.jsonl ---
const runsFile = join(RUN_ROOT, 'runs.jsonl')
const lines = readFileSync(runsFile, 'utf8').trim().split('\n')
const lastOf = new Map()
for (const line of lines) {
  let row
  try { row = JSON.parse(line) } catch { continue }
  if (row.runId) lastOf.set(row.runId, row)
}

const report = []
const patched = new Map()
for (const [runId, row] of lastOf) {
  if (ONLY_RUN && runId !== ONLY_RUN) continue
  if (ACTIVE_STATUS.has(String(row.status || '').toLowerCase())) continue
  const sid = String(row.sessionId || '').replace(/^session-/, '')
  if (!sid) continue
  const found = treeFailures(sid)
  const before = Array.isArray(row.errors) ? row.errors.length : 0
  if (found.length === 0 && before === 0) continue
  // Keep an existing entry when it is not reproducible from the log (e.g. a
  // turn-level failure), and add everything the log shows.
  const merged = []
  const seen = new Set()
  for (const item of [...found, ...(row.errors || [])]) {
    const key = item.phase + '|' + item.code + '|' + item.message
    if (seen.has(key)) continue
    seen.add(key)
    merged.push(item)
  }
  patched.set(runId, merged.slice(-20))
  report.push({ runId, status: row.status, before, after: Math.min(merged.length, 20), session: sid, items: merged.slice(0, 4) })
}

if (DRY) {
  for (const r of report) {
    console.log(`${r.runId}  ${r.status}  ${r.before} -> ${r.after}`)
    for (const it of r.items) console.log(`   [${it.tool || '-'}] ${it.call || ''} :: ${String(it.message).slice(0, 110).replace(/\n/g, ' ')}`)
  }
  console.log(`\n[dry] would patch ${report.length} runs; ${sessions.size} sessions indexed`)
} else {
  const out = lines.map(line => {
    let row
    try { row = JSON.parse(line) } catch { return line }
    const merged = patched.get(row.runId)
    if (!merged) return line
    row.errors = merged
    row.errorCount = merged.length
    return JSON.stringify(row)
  })
  writeFileSync(runsFile, out.join('\n') + '\n', 'utf8')
  for (const r of report) console.log(`${r.runId}  ${r.status}  ${r.before} -> ${r.after}`)
  console.log(`\npatched ${report.length} runs; ${sessions.size} sessions indexed`)
}
