/**
 * Diagnose tool-pairing imbalance in a session log.
 *
 * Compaction requires every `tool/result` on the surface to have its issuing
 * `tool/call` (an assistant-message block). When a checkpoint's `surfaceOp`
 * range ends on an assistant message that issued tool calls, the matching
 * results stay on the surface and the next compaction throws:
 *
 *   tool-pairing balance: tool/result at surface seq N has no matching tool-call
 *
 * This script reports the defective checkpoint spans so the cause is visible.
 * It deliberately does NOT rewrite the log: rebuilding DSH's exact surface
 * ordering from the raw events is not reliable enough to write back safely, and
 * a wrong edit to a live session can lose events.
 *
 * Resolution for an affected session: start a new conversation (its surface is
 * clean and compaction works), or keep using the session without compacting it.
 * History is not lost either way.
 *
 * Usage:
 *   node scripts/repair-session-pairing.mjs <session-dir-or-file>
 */
import { execFileSync } from 'node:child_process'
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const arg = process.argv[2]
if (!arg) {
  console.error('usage: node repair-session-pairing.mjs <session-dir-or-file>')
  process.exit(2)
}

function resolveFile(target) {
  if (statSync(target).isFile()) return target
  const files = readdirSync(target).filter(f => f.endsWith('.zstd'))
  if (!files.length) throw new Error('no .zstd file in ' + target)
  return join(target, files[0])
}

function readEvents(file) {
  const text = execFileSync('zstd', ['-dc', file], { encoding: 'utf8', maxBuffer: 1024 * 1024 * 1024 })
  const events = []
  for (const line of text.split('\n')) {
    if (!line.trim()) continue
    try { events.push(JSON.parse(line)) } catch { /* torn tail */ }
  }
  return events
}

/**
 * Replace ranges that end on an assistant message whose tool results fall
 * outside the range. A later replace that covers an earlier one supersedes it,
 * so only effective cuts are reported.
 */
export function findBadSpans(events) {
  const bySeq = new Map()
  for (const e of events) if (typeof e.seq === 'number') bySeq.set(e.seq, e)
  const resultOf = new Map()
  for (const e of events) {
    if (e.type !== 'tool/result') continue
    const cid = String(((e.data && e.data.message) || {}).toolCallId || '')
    if (cid && !resultOf.has(cid)) resultOf.set(cid, e.seq)
  }

  const replaces = events.filter(e => e.surfaceOp && e.surfaceOp.op === 'replace')
  const superseded = new Set()
  for (let i = 0; i < replaces.length; i += 1) {
    const a = replaces[i].surfaceOp
    for (let j = i + 1; j < replaces.length; j += 1) {
      const b = replaces[j].surfaceOp
      if (b.startSeq <= a.startSeq && b.endSeq >= a.endSeq) { superseded.add(i); break }
    }
  }

  const bad = []
  replaces.forEach((e, i) => {
    if (superseded.has(i)) return
    const op = e.surfaceOp
    const endEvent = bySeq.get(op.endSeq)
    if (!endEvent || endEvent.type !== 'assistant/message') return
    const ids = ((endEvent.data.message.content) || [])
      .filter(b => b && b.type === 'tool-call' && b.id)
      .map(b => String(b.id))
    if (!ids.length) return
    const missed = ids.map(id => resultOf.get(id)).filter(seq => seq !== undefined && seq > op.endSeq)
    if (!missed.length) return
    bad.push({ checkpointSeq: e.seq, startSeq: op.startSeq, endSeq: op.endSeq, missed: missed.sort((x, y) => x - y) })
  })
  return bad
}

const file = resolveFile(arg)
const events = readEvents(file)
const bad = findBadSpans(events)

console.log('file:', file)
console.log('events:', events.length)
console.log('defective compaction spans:', bad.length)
for (const b of bad) {
  console.log(`  checkpoint ${b.checkpointSeq}: range ${b.startSeq}..${b.endSeq} left tool results ${b.missed.join(',')} without their call on the surface`)
}
if (bad.length === 0) console.log('no tool-pairing defect detected')
else console.log('\nThis session cannot be compacted. Start a new conversation, or keep using it without compacting.')
