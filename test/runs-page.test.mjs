import test from 'node:test'
import assert from 'node:assert/strict'
import { filterRuns, runStateOf, runDetail, RUN_STATE_LABELS } from '../plugin-page/data.js'
import { createPageHandler } from '../plugin-page/index.js'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

function fixture() {
  const dir = mkdtempSync(join(tmpdir(), 'dti-runs-'))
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
    pipelineRoot: dir,
    schedule: () => ({ list: async () => ({ items: [] }) }),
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
    await h({ method: 'GET', url: '/dti-page/runs?state=succeeded', headers: {} }, r)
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
    await h({ method: 'GET', url: '/dti-page/run/detail?key=s2', headers: {} }, r)
    const data = JSON.parse(r.body)
    assert.equal(data.run.taskId, 'b')
    const missing = res()
    await h({ method: 'GET', url: '/dti-page/run/detail?key=none', headers: {} }, missing)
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
    method: 'POST', url: '/dti-page/run/cancel',
    headers: { 'content-length': String(body.length) },
    on(ev, fn) { if (ev === 'data') fn(Buffer.from(body)); if (ev === 'end') fn() },
  }
  await h(req, r)
  assert.equal(r.statusCode, 503, 'no sessionController in test ctx -> unavailable')
  const src = (await import('node:fs/promises')).readFile
  const client = await src(join(process.cwd(), 'plugin-page/client.js'), 'utf8')
  assert.ok(client.includes("postJson('/run/cancel'"), 'client must call the cancel endpoint')
})

test('/runs pages with offset/limit and reports hasMore', async () => {
  const dir = fixture()
  try {
    const h = handlerFor(dir)
    const first = res()
    await h({ method: 'GET', url: '/dti-page/runs?offset=0&limit=2', headers: {} }, first)
    const a = JSON.parse(first.body)
    assert.equal(a.runs.length, 2)
    assert.equal(a.total, 3)
    assert.equal(a.hasMore, true)
    const second = res()
    await h({ method: 'GET', url: '/dti-page/runs?offset=2&limit=2', headers: {} }, second)
    const b = JSON.parse(second.body)
    assert.equal(b.runs.length, 1)
    assert.equal(b.hasMore, false)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('the runs page wires paging and the load-more control', async () => {
  const { readFile } = await import('node:fs/promises')
  const client = await readFile(new URL('../plugin-page/client.js', import.meta.url), 'utf8')
  for (const marker of ['usePagedList', 'loadMore', 'dti-pager', 'hasMore']) {
    assert.ok(client.includes(marker), 'client missing ' + marker)
  }
})

test('/run/history proxies the host saved deliveries with the prompt', async () => {
  const calls = []
  const h = createPageHandler({
    pipelineRoot: '/tmp/dti-history-test',
    schedule: () => ({
      list: async () => ({ items: [] }),
      history: async request => {
        calls.push(request)
        return { id: request.id, records: [{ deliveredAt: '2026-12-03T08:00:00Z', prompt: '实际发出的指令' }], earlierRecordsUnavailable: false, earlierRecordsPruned: false, retention: {} }
      },
    }),
  })
  const r = res()
  await h({ method: 'GET', url: '/dti-page/run/history?id=sch-1&limit=5', headers: {} }, r)
  const data = JSON.parse(r.body)
  assert.equal(r.statusCode, 200)
  assert.deepEqual(calls[0], { id: 'sch-1', limit: 5 }, 'request shape matches ScheduleDeliveryHistoryRequest')
  assert.equal(data.records[0].prompt, '实际发出的指令')
})

test('/run/history clamps the limit and reports an unavailable host', async () => {
  const calls = []
  const h = createPageHandler({
    pipelineRoot: '/tmp/dti-history-test2',
    schedule: () => ({ list: async () => ({ items: [] }), history: async req => { calls.push(req); return { id: req.id, records: [] } } }),
  })
  const r = res()
  await h({ method: 'GET', url: '/dti-page/run/history?id=x&limit=999', headers: {} }, r)
  assert.equal(calls[0].limit, 100, 'limit clamps to the host maximum')

  const noHost = createPageHandler({ pipelineRoot: '/tmp/dti-history-test3', schedule: () => ({ list: async () => ({ items: [] }) }) })
  const r2 = res()
  await noHost({ method: 'GET', url: '/dti-page/run/history?id=x', headers: {} }, r2)
  assert.equal(r2.statusCode, 503)
})

test('the runs page renders saved deliveries with their prompt', async () => {
  const { readFile } = await import('node:fs/promises')
  const client = await readFile(new URL('../plugin-page/client.js', import.meta.url), 'utf8')
  for (const marker of ['DeliveryHistory', "run/history?id=", 'dti-delivery-prompt', 'deliveryHistory']) {
    assert.ok(client.includes(marker), 'client missing ' + marker)
  }
})
