/**
 * Repair tool-pairing imbalance in one session log.
 *
 * Compaction refuses to run when the visible surface holds a `tool/result`
 * whose `tool/call` (an assistant message block) was pruned away. The log is
 * append-only, so the fix is to append one corrective `compaction/prune` record
 * that shadows the orphan results — the same move the pruner itself makes.
 *
 * Must be run while the session is NOT open: the host appends events with its
 * own sequence counter, so writing to a live file races.
 *
 * Usage:
 *   node scripts/repair-session-pairing.mjs <session-dir-or-file> [--apply]
 *
 * Without --apply it only reports; with --apply it rewrites the .zstd in place
 * after keeping a .bak copy.
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, readdirSync, statSync, writeFileSync, mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const arg = process.argv[2]
const APPLY = process.argv.includes('--apply')
if (!arg) {
  console.error('usage: node repair-session-pairing.mjs <session-dir-or-file> [--apply]')
  process.exit(2)
}

/** Resolve a directory to its .zstd session file. */
function resolveFile(target) {
  if (statSync(target).isFile()) return target
  const files = readdirSync(target).filter(f => f.endsWith('.zstd'))
  if (files.length === 0) throw new Error('no .zstd file in ' + target)
  return join(target, files[0])
}

const file = resolveFile(arg)

// A live session is appended by the host with its own sequence counter. Writing
// to it concurrently races and can lose events, so refuse unless the file has
// been quiet for a while or the operator forces it.
const ageSec = (Date.now() - statSync(file).mtimeMs) / 1000
if (ageSec < 120 && !process.argv.includes('--force')) {
  console.error(`refusing: session file was modified ${Math.round(ageSec)}s ago.`)
  console.error('Close DSH (or at least end this session) first, then rerun. Use --force only if you are certain it is not open.')
  process.exit(3)
}
const text = execFileSync('zstd', ['-dc', file], { encoding: 'utf8', maxBuffer: 1024 * 1024 * 1024 })
const events = []
for (const line of text.split('\n')) {
  if (!line.trim()) continue
  try { events.push(JSON.parse(line)) } catch { /* keep going; torn tail */ }
}

const shadowed = new Set()
for (const e of events) {
  if (e.type !== 'compaction/prune') continue
  for (const s of (e.data && e.data.shadowedSeqs) || []) shadowed.add(Number(s))
}

// Which assistant message issued each tool call.
const callOwner = new Map()
for (const e of events) {
  if (e.type !== 'assistant/message') continue
  const content = (e.data && e.data.message && e.data.message.content) || []
  for (const block of content) {
    if (block && block.type === 'tool-call' && block.id) callOwner.set(String(block.id), e.seq)
  }
}

const orphans = []
for (const e of events) {
  if (e.type !== 'tool/result' || typeof e.seq !== 'number') continue
  if (shadowed.has(e.seq)) continue
  const callId = String(((e.data && e.data.message) || {}).toolCallId || '')
  const owner = callOwner.get(callId)
  if (owner === undefined || shadowed.has(owner)) orphans.push(e.seq)
}

console.log('file:', file)
console.log('events:', events.length, '| shadowed:', shadowed.size)
console.log('orphan tool/result in surface:', orphans.length, orphans.join(','))

if (orphans.length === 0) {
  console.log('nothing to repair')
  process.exit(0)
}

const maxSeq = events.reduce((m, e) => (typeof e.seq === 'number' && e.seq > m ? e.seq : m), 0)
const range = { start: Math.min(...orphans), end: Math.max(...orphans) }
const record = {
  type: 'compaction/prune',
  seq: maxSeq + 1,
  time: Date.now(),
  data: {
    shadowedRange: range,
    shadowedSeqs: orphans.slice().sort((a, b) => a - b),
    shadowedTokenCount: 0,
    reason: 'repair: orphan tool/result without a surface tool-call',
  },
}

console.log('would append:', JSON.stringify(record))
if (!APPLY) {
  console.log('\n[dry] pass --apply to write. The session must be closed first.')
  process.exit(0)
}

const backup = file + '.bak-' + Date.now()
copyFileSync(file, backup)
const next = text.replace(/\n$/, '') + '\n' + JSON.stringify(record) + '\n'
const dir = mkdtempSync(join(tmpdir(), 'dti-repair-'))
const plain = join(dir, 'session.jsonl')
writeFileSync(plain, next, 'utf8')
execFileSync('zstd', ['-q', '-f', plain, '-o', file])
console.log('rewrote', file, '(backup:', backup + ')')

// Verify balance over the repaired surface.
const verify = execFileSync('zstd', ['-dc', file], { encoding: 'utf8', maxBuffer: 1024 * 1024 * 1024 })
const ve = verify.trim().split('\n').map(l => { try { return JSON.parse(l) } catch { return null } }).filter(Boolean)
const sh2 = new Set()
for (const e of ve) if (e.type === 'compaction/prune') for (const s of (e.data.shadowedSeqs || [])) sh2.add(Number(s))
// Recompute, then set aside a trailing call that is still running (a live
// session's newest call has no result yet; that is not corruption).
const owners2 = new Map()
for (const e of ve) {
  if (e.type !== 'assistant/message') continue
  for (const b of (e.data.message.content) || []) if (b && b.type === 'tool-call' && b.id) owners2.set(String(b.id), e.seq)
}
const results2 = new Set()
for (const e of ve) if (e.type === 'tool/result') results2.add(String((e.data.message || {}).toolCallId || ''))
const openCalls = []
for (const [id, seq] of owners2) if (!sh2.has(seq) && !results2.has(id)) openCalls.push({ id, seq })

let pending = 0, firstBad = -1
for (const e of ve) {
  if (typeof e.seq !== 'number' || sh2.has(e.seq)) continue
  if (e.type === 'assistant/message') pending += ((e.data.message.content) || []).filter(b => b && b.type === 'tool-call').length
  else if (e.type === 'tool/result') { pending -= 1; if (pending < 0 && firstBad < 0) firstBad = e.seq }
}
console.log('after repair -> firstBad:', firstBad, '| final pending:', pending)
if (openCalls.length > 0) console.log('open (in-flight) calls, not counted as corruption:', JSON.stringify(openCalls))
const ok = firstBad < 0 && pending === openCalls.length
console.log(ok ? 'BALANCED (any trailing delta is an in-flight call)' : 'STILL IMBALANCED')
