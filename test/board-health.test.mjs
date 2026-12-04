import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildRunHealth } from '../plugin-page/data.js'
import { createPageHandler } from '../plugin-page/index.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

function res() {
  return { statusCode: 200, headers: {}, setHeader(k, v) { this.headers[k] = v }, end(b) { this.body = b } }
}

test('buildRunHealth counts every canonical state', () => {
  const health = buildRunHealth([
    { taskId: 'a', status: 'success', startedAt: '2026-12-03T08:00:00Z' },
    { taskId: 'a', status: 'passed', startedAt: '2026-12-03T09:00:00Z' },
    { taskId: 'b', status: 'failed', startedAt: '2026-12-03T10:00:00Z', errorCount: 2 },
    { taskId: 'c', status: 'running', startedAt: '2026-12-03T11:00:00Z' },
    { taskId: 'd', status: 'timed_out', startedAt: '2026-12-03T12:00:00Z' },
  ], [])
  assert.equal(health.counts.succeeded, 2, 'aliases fold into one bucket')
  assert.equal(health.counts.failed, 1)
  assert.equal(health.counts.running, 1)
  assert.equal(health.counts.timed_out, 1)
  assert.equal(health.total, 5)
  assert.equal(health.active, 1)
})

test('buildRunHealth lists recent issues and next runs', () => {
  const health = buildRunHealth(
    [{ taskId: 't2', title: '周报', status: 'failed', startedAt: '2026-12-03T10:00:00Z', errorCount: 3 }],
    [
      { id: 't1', title: '日报', status: 'active', nextRunAt: '2026-12-04T08:00:00Z' },
      { id: 't2', title: '周报', status: 'active', nextRunAt: '2026-12-05T09:00:00Z' },
      { id: 't3', title: '停用', status: 'paused', nextRunAt: '2026-12-06T09:00:00Z' },
    ],
  )
  assert.equal(health.recentIssues.length, 1)
  assert.equal(health.recentIssues[0].title, '周报')
  assert.equal(health.nextRuns.length, 2, 'paused tasks are excluded')
  assert.equal(health.nextRuns[0].id, 't1', 'soonest first')
})

test('buildRunHealth ignores failures from tasks that no longer exist', () => {
  const health = buildRunHealth(
    [{ taskId: 'schedule-demo-1', title: '旧演示任务', status: 'failed', startedAt: '2026-12-03T10:00:00Z', errorCount: 3 }],
    [{ id: 'dti_builtin_daily-news', title: '数字孪生情报日报', status: 'paused' }],
  )
  assert.deepEqual(health.recentIssues, [], 'orphan run must not keep the banner alive')
})

test('buildRunHealth is empty-safe', () => {
  const health = buildRunHealth([], [])
  assert.deepEqual(health.counts, {})
  assert.deepEqual(health.recentIssues, [])
  assert.deepEqual(health.nextRuns, [])
  assert.equal(health.total, 0)
})

test('/summary returns health and cards in one aggregate', async () => {
  const h = createPageHandler({
    pipelineRoot: '/tmp/dti-summary-test',
    schedule: () => ({ list: async () => ({ items: [] }) }),
  })
  const r = res()
  await h({ method: 'GET', url: '/dti-page/summary', headers: {} }, r)
  const data = JSON.parse(r.body)
  assert.ok(data.health && typeof data.health === 'object', 'health aggregate present')
  assert.ok(Array.isArray(data.cards), 'cards aggregate present')
  assert.ok(Array.isArray(data.notices), 'notices folded in')
})

test('the board wires the health panel and skeleton loading', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  for (const marker of ['RunHealthPanel', 'dti-health-chips', 'dti-skeleton', 'runHealth', 'recentIssues', 'nextRuns']) {
    assert.ok(page.includes(marker), 'client missing ' + marker)
  }
})

test('every notice carries the taskId so the detail pane can match exactly', async () => {
  const { buildNotices } = await import('../plugin-page/data.js')
  const notices = buildNotices(
    [{ taskId: 't1', status: 'failed', startedAt: '2026-12-03T08:00:00Z', errorCount: 1 }],
    [
      { id: 't1', title: '同名任务', status: 'active' },
      { id: 't2', title: '同名任务', status: 'paused' },
    ],
    { now: '2026-12-03T09:00:00Z' },
  )
  assert.ok(notices.length > 0)
  for (const notice of notices) assert.ok(notice.taskId, 'notice must carry taskId')
  const t1 = notices.filter(n => n.taskId === 't1')
  assert.ok(t1.length > 0, 't1 notices are addressable despite the shared title')
})
