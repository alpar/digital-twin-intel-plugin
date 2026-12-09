import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { reconcileStaleRuns, STALE_RUN_STATUS } from '../lib/automation/lib/run-reconcile.js'

function seed(rows) {
  const dir = mkdtempSync(join(tmpdir(), 'ddi-reconcile-'))
  writeFileSync(join(dir, 'runs.jsonl'), rows.map(row => JSON.stringify(row)).join('\n') + '\n')
  return dir
}

function lastRow(dir, runId) {
  const text = readFileSync(join(dir, 'runs.jsonl'), 'utf8')
  const rows = text.split('\n').filter(Boolean).map(line => JSON.parse(line))
  return rows.filter(row => row.runId === runId).pop()
}

test('a run that cannot prove its end is closed as unknown and not retried', async () => {
  const dir = seed([{
    runId: 'run-a', status: 'running', startedAt: '2026-12-08T14:56:46.100Z',
    workspacePath: '/tmp/ws-a', sessionId: 'session-a',
    roles: [{ id: 'main', wave: 1, status: 'running' }],
    waves: [{ wave: 1, status: 'running', roles: ['main'] }],
  }])
  try {
    // No artifact copy exists any more: a run wrote into its own workspace, so
    // there is nothing to move when the record is settled.
    const result = await reconcileStaleRuns({
      runRoot: dir,
      outcomeFor: async () => undefined,
    })
    assert.equal(result.reconciled, 1)
    assert.equal(result.unknown, 1)
    const row = lastRow(dir, 'run-a')
    assert.equal(row.status, STALE_RUN_STATUS)
    assert.ok(row.finishedAt, 'a closed run needs a finish time')
    assert.equal(row.roles[0].status, STALE_RUN_STATUS, 'phases must not stay running')
    assert.equal(row.waves[0].status, STALE_RUN_STATUS)
    assert.ok(row.errors.some(e => e.code === STALE_RUN_STATUS), 'the reason is recorded')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('a run whose turn can be proven settles with that outcome', async () => {
  const dir = seed([{
    runId: 'run-b', status: 'running', startedAt: '2026-12-08T14:00:00.000Z',
    workspacePath: '/tmp/ws-b',
  }])
  try {
    const result = await reconcileStaleRuns({
      runRoot: dir,
      outcomeFor: async () => ({ status: 'failed' }),
    })
    assert.equal(result.unknown, 0, 'a proven run is not unknown')
    const row = lastRow(dir, 'run-b')
    assert.equal(row.status, 'failed')
    assert.ok(row.errors.some(e => e.code === 'recovered_after_restart'))
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('a finished run is left untouched', async () => {
  const dir = seed([{ runId: 'run-c', status: 'succeeded', startedAt: '2026-12-08T10:00:00.000Z' }])
  try {
    const before = readFileSync(join(dir, 'runs.jsonl'), 'utf8')
    const result = await reconcileStaleRuns({ runRoot: dir })
    assert.equal(result.reconciled, 0)
    assert.equal(readFileSync(join(dir, 'runs.jsonl'), 'utf8'), before, 'no line is appended')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('a recovered success must still show its report, else NO_ARTIFACT', async () => {
  // A turn boundary proves the turn ended, not that the deliverable exists.
  // Without a report a recovered "succeeded" would be exactly the silent
  // failure the live path guards against.
  const dir = seed([{
    runId: 'run-d', status: 'running', startedAt: new Date().toISOString(), category: 'monthly',
  }])
  const pipeline = mkdtempSync(join(tmpdir(), 'ddi-pipe-'))
  try {
    await reconcileStaleRuns({
      runRoot: dir,
      outcomeFor: async () => ({ status: 'succeeded' }),
    })
    const row = lastRow(dir, 'run-d')
    assert.equal(row.status, 'succeeded')
    assert.ok(row.errors.some(e => e.code === 'NO_ARTIFACT'), 'a missing report must be reported')
    assert.equal(row.errorCount, 1)
  } finally { rmSync(dir, { recursive: true, force: true }); rmSync(pipeline, { recursive: true, force: true }) }
})

test('a recovered success with a fresh report raises no artifact warning', async () => {
  const startedAt = new Date().toISOString()
  // The report lives in the workspace the run used, so the row names it.
  const workspace = mkdtempSync(join(tmpdir(), 'ddi-ws-'))
  const dir = seed([{
    runId: 'run-e', status: 'running', startedAt, category: 'monthly',
    workspacePath: workspace,
  }])
  try {
    mkdirSync(join(workspace, 'reports'), { recursive: true })
    writeFileSync(join(workspace, 'reports', '2026-12-deepdive.md'), '# report\n')
    await reconcileStaleRuns({
      runRoot: dir,
      outcomeFor: async () => ({ status: 'succeeded' }),
    })
    const row = lastRow(dir, 'run-e')
    assert.equal(row.status, 'succeeded')
    assert.equal(row.errorCount, 0)
    assert.equal(row.errors, undefined)
  } finally { rmSync(dir, { recursive: true, force: true }); rmSync(workspace, { recursive: true, force: true }) }
})

test('a recovered failure always counts at least one error', async () => {
  const dir = seed([{ runId: 'run-f', status: 'running', startedAt: new Date().toISOString() }])
  const pipeline = mkdtempSync(join(tmpdir(), 'ddi-pipe-'))
  try {
    await reconcileStaleRuns({
      runRoot: dir,
      outcomeFor: async () => ({ status: 'failed' }),
    })
    const row = lastRow(dir, 'run-f')
    assert.equal(row.status, 'failed')
    assert.ok(row.errorCount >= 1, 'a failed run cannot report zero errors')
  } finally { rmSync(dir, { recursive: true, force: true }); rmSync(pipeline, { recursive: true, force: true }) }
})
