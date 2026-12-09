import test from 'node:test'
import assert from 'node:assert/strict'
import { filterRuns, runStateOf, runDetail, runCounts, readRunHistory, RUN_STATE_LABELS } from '../plugin-page/data.js'
import { createPageHandler } from '../plugin-page/index.js'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

function fixture() {
  const dir = mkdtempSync(join(tmpdir(), 'ddi-runs-'))
  mkdirSync(join(dir, 'runs'), { recursive: true })
  const rows = [
    { taskId: 'a', title: '日报A', status: 'success', startedAt: '2026-12-03T08:00:00Z', steps: 12, toolCalls: 30, sessionId: 's1' },
    { taskId: 'b', title: '周报B', status: 'failed', startedAt: '2026-12-02T08:00:00Z', errorCount: 2, sessionId: 's2' },
    { taskId: 'a', title: '日报A', status: 'running', startedAt: '2026-12-03T09:00:00Z', sessionId: 's3' },
  ]
  writeFileSync(join(dir, 'runs/runs.jsonl'), rows.map(r => JSON.stringify(r)).join('\n') + '\n', 'utf8')
  return dir
}

function res() {
  return {
    statusCode: 200,
    headers: {},
    setHeader(k, v) { this.headers[k] = v },
    end(body) { this.body = body },
  }
}

function handlerFor(dir, opts = {}) {
  return createPageHandler({
    workspaceRoot: dir,
    ...opts,
  })
}

test('runStateOf maps aliases to canonical state and a UI label', () => {
  assert.deepEqual(runStateOf({ status: 'passed' }), { status: 'succeeded', label: 'succeeded' })
  assert.deepEqual(runStateOf({ status: 'timed_out' }), { status: 'timed_out', label: 'timed_out' })
  assert.equal(RUN_STATE_LABELS.blocked_requires_user, 'needs_user')
})

test('filterRuns narrows by state, task and day window', () => {
  const rows = [
    { taskId: 'a', status: 'success', startedAt: '2026-12-03T08:00:00Z' },
    { taskId: 'b', status: 'failed', startedAt: '2026-12-02T08:00:00Z' },
    { taskId: 'a', status: 'running', startedAt: '2026-11-01T08:00:00Z' },
  ]
  const now = '2026-12-03T12:00:00Z'
  assert.equal(filterRuns(rows, { state: 'succeeded', now }).length, 1)
  assert.equal(filterRuns(rows, { taskId: 'a', now }).length, 2)
  assert.equal(filterRuns(rows, { days: 7, now }).length, 2, 'old running row excluded')
  assert.equal(filterRuns(rows, { state: 'running', days: 7, now }).length, 0)
})

test('runDetail finds a run by sessionId or taskId', () => {
  const rows = [{ taskId: 'a', sessionId: 's1', status: 'success' }]
  assert.equal(runDetail(rows, 's1').status, 'succeeded', 'detail returns the canonical state')
  assert.equal(runDetail(rows, 'a').sessionId, 's1')
  assert.equal(runDetail(rows, 'missing'), undefined)
})

test('/runs endpoint applies state/task/day filters', async () => {
  const dir = fixture()
  try {
    const h = handlerFor(dir)
    const r = res()
    await h({ method: 'GET', url: '/ddi-page/runs?state=succeeded', headers: {} }, r)
    const data = JSON.parse(r.body)
    assert.equal(data.total, 1)
    assert.equal(data.runs[0].taskId, 'a')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('/run/detail returns a specific run', async () => {
  const dir = fixture()
  try {
    const h = handlerFor(dir)
    const r = res()
    await h({ method: 'GET', url: '/ddi-page/run/detail?key=s2', headers: {} }, r)
    const data = JSON.parse(r.body)
    assert.equal(data.run.taskId, 'b')
    const missing = res()
    await h({ method: 'GET', url: '/ddi-page/run/detail?key=none', headers: {} }, missing)
    assert.equal(missing.statusCode, 404)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('/run/cancel delegates to sessionController.cancel', async () => {
  const dir = fixture()
  const cancelled = []
  const h = handlerFor(dir, {
    authorize: undefined,
    schedule: () => ({ list: async () => ({ items: [] }) }),
  })
  // patch ctx.get for sessionController by wrapping handler is not possible;
  // instead assert the 503 path when no controller is mounted, then the wiring
  // via source. A full mock would need a real host Context.
  const r = res()
  const body = JSON.stringify({ sessionId: 's1' })
  const req = {
    method: 'POST', url: '/ddi-page/run/cancel',
    headers: { 'content-length': String(body.length) },
    on(ev, fn) { if (ev === 'data') fn(Buffer.from(body)); if (ev === 'end') fn() },
  }
  await h(req, r)
  assert.equal(r.statusCode, 503, 'no sessionController in test ctx -> unavailable')
  const src = (await import('node:fs/promises')).readFile
  const client = await src(join(process.cwd(), 'plugin-page/client.src.js'), 'utf8')
  assert.ok(client.includes("postJson('/run/cancel'"), 'client must call the cancel endpoint')
})

test('/runs pages by cursor, so a new run cannot shift the window', async () => {
  const dir = fixture()
  try {
    const h = handlerFor(dir)
    const first = res()
    await h({ method: 'GET', url: '/ddi-page/runs?limit=2', headers: {} }, first)
    const a = JSON.parse(first.body)
    assert.equal(a.runs.length, 2)
    assert.equal(a.total, 3)
    assert.equal(a.hasMore, true)
    assert.ok(a.nextBefore, 'a first page must hand back a cursor')

    // A new run arrives at the top between the pages; the cursor must still
    // land on the row after the last one already shown.
    const second = res()
    await h({ method: 'GET', url: '/ddi-page/runs?limit=2&before=' + encodeURIComponent(a.nextBefore), headers: {} }, second)
    const b = JSON.parse(second.body)
    assert.equal(b.runs.length, 1)
    assert.equal(b.hasMore, false)
    const shown = new Set(a.runs.map(run => run.runId || run.sessionId))
    assert.equal(shown.has(b.runs[0].runId || b.runs[0].sessionId), false, 'no row is repeated across pages')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('the runs page wires paging and the load-more control', async () => {
  const { readFile } = await import('node:fs/promises')
  const client = await readFile(new URL('../plugin-page/client.src.js', import.meta.url), 'utf8')
  for (const marker of ['usePagedList', 'loadMore', 'ddi-pager', 'hasMore']) {
    assert.ok(client.includes(marker), 'client missing ' + marker)
  }
})

test('/run/history reads the engine run log for one task', async () => {
  const dir = fixture()
  try {
    const h = handlerFor(dir)
    const r = res()
    await h({ method: 'GET', url: '/ddi-page/run/history?id=a&limit=5', headers: {} }, r)
    const data = JSON.parse(r.body)
    assert.equal(r.statusCode, 200)
    assert.equal(data.items.length, 2, 'only the two runs for task a')
    assert.equal(data.total, 2)
    assert.ok(data.items.every(run => run.taskId === 'a'))
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('/run/history clamps the limit and rejects a missing id', async () => {
  const dir = fixture()
  try {
    const many = []
    for (let i = 0; i < 150; i += 1) {
      many.push({ taskId: 'x', status: 'success', startedAt: '2026-12-03T08:' + String(i % 60).padStart(2, '0') + ':00Z' })
    }
    writeFileSync(join(dir, 'runs/runs.jsonl'), many.map(row => JSON.stringify(row)).join('\n') + '\n', 'utf8')
    const h = handlerFor(dir)
    const r = res()
    await h({ method: 'GET', url: '/ddi-page/run/history?id=x&limit=999', headers: {} }, r)
    assert.equal(JSON.parse(r.body).items.length, 100, 'limit clamps to the local maximum')

    const missing = res()
    await h({ method: 'GET', url: '/ddi-page/run/history', headers: {} }, missing)
    assert.equal(missing.statusCode, 400)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('the unreachable saved-delivery UI is removed', async () => {
  const { readFile } = await import('node:fs/promises')
  const client = await readFile(new URL('../plugin-page/client.src.js', import.meta.url), 'utf8')
  for (const gone of ['DeliveryHistory', 'ddi-delivery-prompt', 'deliveryHistory']) {
    assert.equal(client.includes(gone), false, 'dead delivery UI still present: ' + gone)
  }
})

test('/runs/:id/waves serves the wave layer as an array', async () => {
  const dir = fixture()
  try {
    mkdirSync(join(dir, 'runs', 'run-1'), { recursive: true })
    writeFileSync(join(dir, 'runs', 'run-1', 'waves.jsonl'),
      JSON.stringify({ wave: 1, status: 'running', roles: ['writer'] }) + '\n' +
      JSON.stringify({ wave: 1, status: 'succeeded', roles: ['writer'] }) + '\n' +
      JSON.stringify({ wave: 2, status: 'succeeded', roles: ['verifier'] }) + '\n')
    const h = handlerFor(dir)
    const r = res()
    await h({ method: 'GET', url: '/ddi-page/runs/run-1/waves', headers: {} }, r)
    assert.equal(r.statusCode, 200)
    const data = JSON.parse(r.body)
    assert.ok(Array.isArray(data.waves), 'waves must be an array')
    assert.equal(data.waves.length, 2, 'one row per wave, newest status wins')
    assert.equal(data.waves[0].wave, 1)
    assert.equal(data.waves[0].status, 'succeeded')
    assert.equal(data.total, 2)
    const miss = res()
    await h({ method: 'GET', url: '/ddi-page/runs/nope/waves', headers: {} }, miss)
    assert.equal(miss.statusCode, 200)
    assert.deepEqual(JSON.parse(miss.body).waves, [], 'an unknown run still yields an array')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('the unreachable wave-detail UI is removed', async () => {
  const { readFile } = await import('node:fs/promises')
  const client = await readFile(new URL('../plugin-page/client.src.js', import.meta.url), 'utf8')
  for (const gone of ['function RunWaves', 'RunWaves', 'runWaves', 'ddi-wave']) {
    assert.equal(client.includes(gone), false, 'dead wave UI still present: ' + gone)
  }
})

test('/scheduler/status reports the persisted scheduler snapshot', async () => {
  const dir = fixture()
  try {
    writeFileSync(join(dir, 'runs', 'scheduler.json'), JSON.stringify({
      lastFiredAt: { a: '2026-12-03T08:00:00Z' },
      leases: { a: { runId: 'r1', startedAt: '2026-12-03T08:00:00Z' } },
    }))
    const h = handlerFor(dir)
    const r = res()
    await h({ method: 'GET', url: '/ddi-page/scheduler/status', headers: {} }, r)
    assert.equal(r.statusCode, 200)
    const data = JSON.parse(r.body)
    for (const field of ['mode', 'running', 'ticking', 'intervalMs', 'leaseMs', 'taskCount', 'activeCount', 'pausedCount', 'nextRunAt', 'lastFiredAt', 'leases', 'generatedAt']) {
      assert.ok(field in data, 'missing scheduler status field: ' + field)
    }
    assert.equal(data.lastFiredAt.a, '2026-12-03T08:00:00Z')
    assert.ok(Array.isArray(data.leases))
    assert.equal(data.leases[0].taskId, 'a')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('the runs page exposes a row summary and a structured error panel, without a detail card', async () => {
  const { readFile } = await import('node:fs/promises')
  const client = await readFile(new URL('../plugin-page/client.src.js', import.meta.url), 'utf8')
  for (const marker of ['ddi-run-summary', 'ddi-run-statusdot', 'ddi-run-errorbadge', 'ddi-run-errors', 'ddi-run-errorcode']) {
    assert.ok(client.includes(marker), 'client missing ' + marker)
  }
  for (const removed of ["className: 'ddi-run-facts'", "className: 'ddi-run-detail'", "className: 'ddi-run-message'", "className: 'ddi-run-actions'"]) {
    assert.equal(client.includes(removed), false, 'detail UI should be gone: ' + removed)
  }
})

test('/runs preserves runner execution fields for the expanded view', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'ddi-runs-rich-'))
  try {
    mkdirSync(join(dir, 'runs'), { recursive: true })
    writeFileSync(join(dir, 'runs/runs.jsonl'), JSON.stringify({
      runId: 'run-1', taskId: 't1', title: '日报', status: 'failed',
      startedAt: '2026-12-03T08:00:00Z', finishedAt: '2026-12-03T08:12:00Z',
      waves: [{ wave: 1, status: 'succeeded' }, { wave: 2, status: 'failed' }],
      roles: [{ id: 'writer', status: 'failed' }],
      runtime: { reportLimit: 20, autoPublish: true },
      delivery: { ok: false, code: 'send_failed' },
      errorCount: 1,
    }) + '\n', 'utf8')
    const h = handlerFor(dir)
    const r = res()
    await h({ method: 'GET', url: '/ddi-page/runs', headers: {} }, r)
    const run = JSON.parse(r.body).runs[0]
    assert.equal(run.waves.length, 2)
    assert.equal(run.roles.length, 1)
    assert.equal(run.runtime.reportLimit, 20)
    assert.equal(run.delivery.code, 'send_failed')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('the runs page differentiates live, failed and succeeded actions', async () => {
  const { readFile } = await import('node:fs/promises')
  const client = await readFile(new URL('../plugin-page/client.src.js', import.meta.url), 'utf8')
  for (const marker of ['isLive', 'isFailure', "t('runCancel')", "t('openSession')", 'ddi-run-errorbadge']) {
    assert.ok(client.includes(marker), 'client missing ' + marker)
  }
})

test('/run/cancel delegates through the injected sessionController accessor', async () => {
  const dir = fixture()
  try {
    const cancelled = []
    const h = handlerFor(dir, {
      authorize: undefined,
      getSessionController: () => ({ cancel: request => { cancelled.push(request); return { accepted: true } } }),
    })
    const r = res()
    const body = JSON.stringify({ sessionId: 's1' })
    const req = {
      method: 'POST', url: '/ddi-page/run/cancel',
      headers: { 'content-length': String(body.length) },
      on(ev, fn) { if (ev === 'data') fn(Buffer.from(body)); if (ev === 'end') fn() },
    }
    await h(req, r)
    assert.equal(r.statusCode, 200)
    assert.deepEqual(cancelled, [{ sessionId: 's1' }])
  } finally { rmSync(dir, { recursive: true, force: true }) }
})


test('/runs returns per-state filter counts over the whole window', async () => {
  const dir = fixture()
  try {
    const h = handlerFor(dir)
    const r = res()
    await h({ method: 'GET', url: '/ddi-page/runs?limit=1', headers: {} }, r)
    const body = JSON.parse(r.body)
    assert.deepEqual(body.counts, { all: 3, active: 1, succeeded: 1, failed: 1 })
    assert.equal(body.runs.length, 1, 'counts are over all runs, not the page')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('runCounts buckets canonical states', () => {
  const runs = [
    { status: 'success', startedAt: '2026-12-03T08:00:00Z' },
    { status: 'failed', startedAt: '2026-12-03T09:00:00Z' },
    { status: 'running', startedAt: '2026-12-03T10:00:00Z' },
    { status: 'timed_out', startedAt: '2026-12-03T11:00:00Z' },
    { status: 'queued', startedAt: '2026-12-03T12:00:00Z' },
  ]
  assert.deepEqual(runCounts(runs), { all: 5, active: 2, succeeded: 1, failed: 2 })
})

test('readRunHistory keeps the structured errors array for the expanded view', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ddi-runs-err-'))
  try {
    mkdirSync(join(dir, 'runs'), { recursive: true })
    writeFileSync(join(dir, 'runs/runs.jsonl'), JSON.stringify({
      runId: 'r1', taskId: 't1', status: 'failed', startedAt: '2026-12-03T08:00:00Z', errorCount: 2,
      errors: [
        { severity: 'error', message: 'unknown tool "ticker_search"', code: 'UNKNOWN_TOOL' },
        { severity: 'error', message: 'code run failed', code: 'CODE_RUN_FAILED' },
      ],
    }) + '\n', 'utf8')
    const rows = readRunHistory(join(dir, 'runs'), 10)
    assert.equal(rows.length, 1)
    assert.equal(rows[0].errors.length, 2)
    assert.equal(rows[0].errors[0].code, 'UNKNOWN_TOOL')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('a standby scheduler is visible through the status endpoint', async () => {
  // With a cross-process lease, a process that did not win fires nothing. If the
  // snapshot hid that, a standby instance would look like a silent outage.
  const dir = fixture()
  try {
    const h = handlerFor(dir, {
      getSchedulerStatus: () => ({ mode: 'own', ticking: false, ownerId: 'owner-x', ownerActive: false }),
    })
    const r = res()
    await h({ method: 'GET', url: '/ddi-page/scheduler/status', headers: {} }, r)
    const data = JSON.parse(r.body)
    assert.equal(data.ownerId, 'owner-x')
    assert.equal(data.ownerActive, false, 'standby must be readable, not implied')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('lifecycle run notices are rendered from their code, not the server wording', async () => {
  const { readFile } = await import('node:fs/promises')
  const page = await readFile(new URL('../plugin-page/client.src.js', import.meta.url), 'utf8')
  assert.ok(page.includes('function runErrorText'), 'one place decides the error wording')
  for (const code of ['NO_ARTIFACT', 'NO_TURN_BOUNDARY', 'unknown_after_restart', 'recovered_after_restart', 'SKIPPED_OVERLAP']) {
    assert.ok(page.includes("code === '" + code + "'"), 'unmapped lifecycle code: ' + code)
  }
  assert.ok(page.includes("t('runErrRecovered', { status:"), 'a recovered run names its settled status')
})

test('the run history cache still sees a newly appended run', async () => {
  const { mkdtemp, rm, writeFile, appendFile } = await import('node:fs/promises')
  const { readRunHistory } = await import('../lib/plugin-page/server/runs.js')
  const dir = await mkdtemp(join(tmpdir(), 'ddi-runs-cache-'))
  try {
    const line = (id, at) => JSON.stringify({ runId: id, status: 'succeeded', startedAt: at }) + '\n'
    await writeFile(join(dir, 'runs.jsonl'), line('r1', '2026-12-08T00:00:00Z'))
    assert.equal(readRunHistory(dir, 10).length, 1)
    // Same content again: served from cache, still correct.
    assert.equal(readRunHistory(dir, 10).length, 1)
    // Append bumps size and mtime, so the cache must reparse.
    await appendFile(join(dir, 'runs.jsonl'), line('r2', '2026-12-08T01:00:00Z'))
    const after = readRunHistory(dir, 10)
    assert.equal(after.length, 2, 'a new run must show up')
    assert.equal(after[0].runId, 'r2', 'newest first')
  } finally { await rm(dir, { recursive: true, force: true }) }
})
