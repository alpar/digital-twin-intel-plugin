import test from 'node:test'
import assert from 'node:assert/strict'
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  writeRun,
  writeWave,
  writeAgent,
} from '../automation/lib/run-record.js'
import { readRunHistory } from '../plugin-page/data.js'

/**
 * C6: the S5 three-layer run record. Verifies the run / wave / agent stores
 * land in their own files, that a run's wave+agent layers are isolated per
 * runId, and — the acceptance's second half — that when the append-only
 * runs.jsonl holds several lines for one runId, the reader returns only the
 * LAST one (newest state), while legacy rows without a runId stay distinct.
 */

function workspace() {
  const root = mkdtempSync(join(tmpdir(), 'ddi-runrecord-'))
  return { root, done: () => rmSync(root, { recursive: true, force: true }) }
}

function jsonl(file) {
  return readFileSync(file, 'utf8').trim().split('\n').filter(Boolean).map(line => JSON.parse(line))
}

/* ── three-layer writes ──────────────────────────────────────────────────── */

test('writes the run, wave and agent layers to their own files', () => {
  const { root, done } = workspace()
  try {
    writeRun(root, {
      runId: 'run-1', taskId: 't1', status: 'succeeded',
      startedAt: '2026-12-04T00:00:00Z', finishedAt: '2026-12-04T00:01:00Z',
      durationMs: 60000, errorCount: 0,
    })
    writeWave(root, 'run-1', { wave: 1, status: 'succeeded', roles: ['a', 'b'] })
    writeWave(root, 'run-1', { wave: 2, status: 'failed' })
    writeAgent(root, 'run-1', { wave: 1, role: 'a', status: 'succeeded', output: 'a.txt' })
    writeAgent(root, 'run-1', { wave: 2, role: 'b', status: 'failed' })

    assert.ok(existsSync(join(root, 'runs.jsonl')), 'run layer file')
    assert.ok(existsSync(join(root, 'run-1', 'waves.jsonl')), 'wave layer file')
    assert.ok(existsSync(join(root, 'run-1', 'agents.jsonl')), 'agent layer file')

    assert.equal(jsonl(join(root, 'runs.jsonl')).length, 1)
    assert.deepEqual(jsonl(join(root, 'run-1', 'waves.jsonl')).map((w) => w.wave), [1, 2])
    assert.equal(jsonl(join(root, 'run-1', 'agents.jsonl')).length, 2)
    assert.deepEqual(jsonl(join(root, 'run-1', 'agents.jsonl')).filter((a) => a.wave === 1).map((a) => a.role), ['a'])
  } finally { done() }
})

test('wave and agent layers are isolated per runId', () => {
  const { root, done } = workspace()
  try {
    writeRun(root, { runId: 'run-a', status: 'succeeded', startedAt: '2026-12-04T00:00:00Z' })
    writeRun(root, { runId: 'run-b', status: 'succeeded', startedAt: '2026-12-03T00:00:00Z' })
    writeWave(root, 'run-a', { wave: 1, status: 'succeeded' })
    writeWave(root, 'run-b', { wave: 1, status: 'failed' })
    writeAgent(root, 'run-a', { wave: 1, role: 'x', status: 'succeeded' })

    const wavesA = jsonl(join(root, 'run-a', 'waves.jsonl'))
    const wavesB = jsonl(join(root, 'run-b', 'waves.jsonl'))
    assert.equal(wavesA.length, 1)
    assert.equal(wavesB.length, 1)
    assert.equal(wavesA[0].status, 'succeeded')
    assert.equal(wavesB[0].status, 'failed')
    assert.equal(existsSync(join(root, 'run-b', 'agents.jsonl')), false, 'agents do not bleed across runs')
    assert.equal(jsonl(join(root, 'runs.jsonl')).length, 2)
  } finally { done() }
})

test('records keep extra fields and normalize numbers', async () => {
  const { root, done } = workspace()
  try {
    const row = await writeRun(root, {
      runId: 'r', taskId: 't', status: 'succeeded', extra: 'kept',
      durationMs: '123', errorCount: '2',
    })
    assert.equal(row.extra, 'kept')
    assert.equal(row.durationMs, 123)
    assert.equal(row.errorCount, 2)
    assert.equal(row.runId, 'r')
  } finally { done() }
})

/* ── typed guards ────────────────────────────────────────────────────────── */

test('every writer requires its identifiers with a typed INVALID_INPUT', async () => {
  const { root, done } = workspace()
  try {
    await assert.rejects(() => writeRun(root, { taskId: 't' }), (error) => error && error.code === 'INVALID_INPUT')
    await assert.rejects(() => writeWave(root, '', { wave: 1 }), (error) => error && error.code === 'INVALID_INPUT')
    await assert.rejects(() => writeAgent(root, '', { role: 'a' }), (error) => error && error.code === 'INVALID_INPUT')
    await assert.rejects(() => writeRun('', { runId: 'x' }), (error) => error && error.code === 'INVALID_INPUT')
  } finally { done() }
})

/* ── dedup read (the C6 acceptance clause) ───────────────────────────────── */

test('same runId written many times: readRunHistory returns only the last line', () => {
  const { root, done } = workspace()
  try {
    // The store is append-only, so one run's status transitions each add a line.
    writeRun(root, { runId: 'run-x', taskId: 't', status: 'queued', startedAt: '2026-12-04T00:00:00Z' })
    writeRun(root, { runId: 'run-x', taskId: 't', status: 'running', startedAt: '2026-12-04T00:00:00Z' })
    writeRun(root, { runId: 'run-x', taskId: 't', status: 'succeeded', startedAt: '2026-12-04T00:00:00Z', errorCount: 0 })
    // A second, unrelated run must survive the dedup.
    writeRun(root, { runId: 'run-y', taskId: 't2', status: 'failed', startedAt: '2026-12-03T00:00:00Z', errorCount: 2 })

    const rows = readRunHistory(root, 40)
    assert.equal(rows.length, 2, 'one row per runId, not per line')
    const x = rows.find((row) => row.runId === 'run-x')
    assert.ok(x, 'run-x present once')
    assert.equal(x.status, 'succeeded', 'the LAST line wins, not the first')
    const y = rows.find((row) => row.runId === 'run-y')
    assert.equal(y.status, 'failed')
  } finally { done() }
})

test('readRunHistory keeps legacy rows without a runId distinct', () => {
  const { root, done } = workspace()
  try {
    mkdirSync(root, { recursive: true })
    appendFileSync(join(root, 'runs.jsonl'), [
      JSON.stringify({ taskId: 't', status: 'success', startedAt: '2026-12-01T00:00:00Z' }),
      JSON.stringify({ taskId: 't', status: 'failed', startedAt: '2026-12-02T00:00:00Z' }),
    ].join('\n') + '\n')
    // Neither row carries a runId, so neither may be collapsed into the other.
    assert.equal(readRunHistory(root, 10).length, 2)
  } finally { done() }
})
