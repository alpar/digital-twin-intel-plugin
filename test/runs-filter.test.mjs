import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { filterRuns, runCounts } from '../lib/plugin-page/server/index.js'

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

test('runs view owns one error selection and binds row props to it', async () => {
  const source = await readFile(join(ROOT, 'plugin-page/client-src/60-runs.js'), 'utf8')
  assert.ok(source.includes('const [openErrors, setOpenErrors] = React.useState(null)'), 'missing single error selection')
  assert.ok(source.includes('errorsOpen: openErrors === rowKey'), 'row must receive derived open state')
  assert.ok(source.includes('onToggleErrors'), 'row must delegate the toggle')
  assert.ok(source.includes('setOpenErrors(null); }, [status, version])'), 'filter/version change must clear the old panel')
  assert.equal(source.includes('const [errorsOpen, setErrorsOpen] = React.useState(false)'), false, 'row-local error state must be gone')
})

test('page load error banner can be dismissed and re-arms after recovery', async () => {
  const source = await readFile(join(ROOT, 'plugin-page/client-src/30-atoms.js'), 'utf8')
  assert.ok(source.includes('const [loadErrorDismissed, setLoadErrorDismissed] = React.useState(false)'), 'missing dismiss state')
  assert.ok(source.includes('if (!loadError) setLoadErrorDismissed(false)'), 'banner must re-arm after recovery')
  assert.ok(source.includes('loadError && !loadErrorDismissed'), 'dismissed banner must not render')
  assert.ok(source.includes("onClick: () => setLoadErrorDismissed(true)"), 'missing close action')
})
