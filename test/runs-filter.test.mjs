import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, mkdtemp, writeFile } from 'node:fs/promises'
import { rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { filterRuns, runCounts, readRunHistory } from '../lib/plugin-page/server/index.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

function run(id, status, startedAt = '2026-12-06T00:00:00.000Z') {
  return { runId: id, taskId: 'task-1', status, startedAt, durationMs: 1000, errorCount: 0 }
}

const RUNS = [
  run('r1', 'queued'),
  run('r2', 'starting'),
  run('r3', 'running'),
  run('r4', 'succeeded'),
  run('r5', 'failed'),
  run('r6', 'timed_out'),
  run('r7', 'canceled'),
  run('r8', 'blocked_requires_user'),
]

test('active filter matches the running bucket, not the literal "active" status', () => {
  const active = filterRuns(RUNS, { state: 'active' })
  assert.deepEqual(active.map(row => row.runId), ['r1', 'r2', 'r3'])
})

test('failed filter matches every failure status counted by the chip', () => {
  const failed = filterRuns(RUNS, { state: 'failed' })
  assert.deepEqual(failed.map(row => row.runId), ['r5', 'r6', 'r7', 'r8'])
})

test('filter result sizes equal the counts shown on each chip', () => {
  const counts = runCounts(RUNS)
  assert.equal(filterRuns(RUNS, { state: 'all' }).length, counts.all)
  assert.equal(filterRuns(RUNS, { state: 'active' }).length, counts.active)
  assert.equal(filterRuns(RUNS, { state: 'succeeded' }).length, counts.succeeded)
  assert.equal(filterRuns(RUNS, { state: 'failed' }).length, counts.failed)
})

test('each run row owns its error panel, while detail and errors never coexist', async () => {
  const source = await readFile(join(ROOT, 'plugin-page/client-src/60-runs.js'), 'utf8')
  assert.ok(source.includes('const [errorsOpen, setErrorsOpen] = React.useState(false)'), 'each row needs its own error panel state')
  assert.ok(source.includes('const next = !errorsOpen; setErrorsOpen(next); if (next) setOpen(false)'), 'opening errors must close the detail card')
  assert.ok(source.includes('const next = !open; setOpen(next); if (next) setErrorsOpen(false)'), 'opening detail must close the error panel')
})

test('detail card never repeats a message already shown in the error panel', async () => {
  const source = await readFile(join(ROOT, 'plugin-page/client-src/60-runs.js'), 'utf8')
  assert.ok(source.includes('const errorMessages = new Set'), 'missing duplicate-message guard')
  assert.ok(source.includes('const detailMessage = run.message && !(errorsOpen && errorMessages.has(String(run.message)))'), 'message must be filtered only while the error panel is open')
  assert.ok(source.includes("detailMessage ? h('div', { className: 'dti-run-message' }"), 'detail must render only the unique message')
})

test('run history keeps CapGen error detail fields', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dti-runs-normalize-'))
  try {
    await writeFile(join(dir, 'runs.jsonl'), JSON.stringify({
      runId: 'r-rich', taskId: 't-rich', status: 'failed', startedAt: '2026-12-06T00:00:00Z',
      errorCount: 1,
      errors: [{ at: '2026-12-06T00:00:01Z', phase: 'tool', severity: 'warn', code: 'SEARCH_TIMEOUT', message: 'provider timeout', tool: 'web_search', callId: 'call-1' }],
    }) + '\n')
    const [row] = readRunHistory(dir, 10)
    assert.equal(row.errors[0].at, '2026-12-06T00:00:01Z')
    assert.equal(row.errors[0].phase, 'tool')
    assert.equal(row.errors[0].severity, 'warn')
    assert.equal(row.errors[0].tool, 'web_search')
    assert.equal(row.errors[0].callId, 'call-1')
  } finally { await rm(dir, { recursive: true, force: true }) }
})

test('page load error banner can be dismissed and re-arms after recovery', async () => {
  const source = await readFile(join(ROOT, 'plugin-page/client-src/30-atoms.js'), 'utf8')
  assert.ok(source.includes('const [loadErrorDismissed, setLoadErrorDismissed] = React.useState(false)'), 'missing dismiss state')
  assert.ok(source.includes('if (!loadError) setLoadErrorDismissed(false)'), 'banner must re-arm after recovery')
  assert.ok(source.includes('loadError && !loadErrorDismissed'), 'dismissed banner must not render')
  assert.ok(source.includes("onClick: () => setLoadErrorDismissed(true)"), 'missing close action')
})
