import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  toTaskRowDetailed,
  describeTrigger,
  filterDtiTasksDetailed,
  readRunHistory,
  listTemplates,
  summarize,
  shortTime,
} from '../plugin-page/data.js'

function workspace() {
  const root = mkdtempSync(join(tmpdir(), 'dti-page-'))
  return { root, done: () => rmSync(root, { recursive: true, force: true }) }
}

test('describeTrigger renders each schedule kind as one readable line', () => {
  assert.equal(describeTrigger({ kind: 'daily', time: '08:00', timeZone: 'Asia/Shanghai' }), '每天 08:00 · Asia/Shanghai')
  assert.equal(
    describeTrigger({ kind: 'weekly', time: '07:00', weekdays: [2, 3, 4, 5, 6], timeZone: 'Asia/Shanghai' }),
    '每周二、周三、周四、周五、周六 07:00 · Asia/Shanghai',
  )
  assert.equal(describeTrigger({ kind: 'every', everySeconds: 300 }), '每 300 秒')
  assert.equal(describeTrigger({ kind: 'at', scheduledAtLocal: '2026-12-05 14:00' }), '单次 2026-12-05 14:00')
  // An unknown kind must not throw: the row still renders its kind verbatim.
  assert.equal(describeTrigger({ kind: 'mystery' }), 'mystery')
  assert.equal(describeTrigger({}), '—')
})

test('toTaskRowDetailed surfaces the fields the detail panes read', () => {
  const row = toTaskRowDetailed({
    id: 'schedule-1',
    title: '[DTI] 日报',
    status: 'active',
    kind: 'daily',
    time: '08:00',
    timeZone: 'Asia/Shanghai',
    prompt: '生成日报',
    lastDelivery: { scheduledAt: 'a', deliveredAt: '2026-12-03T00:00:00Z', targetSessionId: 's1' },
  })
  assert.equal(row.enabled, true)
  assert.equal(row.trigger, '每天 08:00 · Asia/Shanghai')
  assert.equal(row.prompt, '生成日报')
  assert.equal(row.lastDelivery.deliveredAt, '2026-12-03T00:00:00Z')
})

test('filterDtiTasksDetailed keeps the prefix rule and drops foreign tasks', () => {
  const rows = filterDtiTasksDetailed([
    { id: 'a', title: '[DTI] 日报', status: 'active', kind: 'daily', time: '08:00' },
    { id: 'b', title: 'CapGen 周报', status: 'active', kind: 'daily' },
    { id: 'c', title: '[DTI] 研究', status: 'paused', kind: 'weekly', weekdays: [1] },
  ])
  assert.deepEqual(rows.map(r => r.id), ['a', 'c'])
  assert.equal(rows[1].enabled, false)
})

test('readRunHistory skips malformed lines and returns newest first', () => {
  const { root, done } = workspace()
  try {
    const runs = join(root, 'runs')
    mkdirSync(runs, { recursive: true })
    writeFileSync(join(runs, 'runs.jsonl'), [
      JSON.stringify({ taskId: 't1', status: 'success', startedAt: '2026-12-01T00:00:00Z' }),
      'not json at all',
      JSON.stringify({ taskId: 't1', status: 'failed', startedAt: '2026-12-02T00:00:00Z', errorCount: 2 }),
      '',
    ].join('\n'))
    const rows = readRunHistory(runs, 10)
    assert.equal(rows.length, 2)
    assert.equal(rows[0].startedAt, '2026-12-02T00:00:00Z')
    assert.equal(rows[0].errorCount, 2)
    assert.equal(rows[1].status, 'success')
  } finally { done() }
})

test('readRunHistory honours the limit and an absent file', () => {
  const { root, done } = workspace()
  try {
    assert.deepEqual(readRunHistory(join(root, 'runs'), 5), [])
    const runs = join(root, 'runs')
    mkdirSync(runs, { recursive: true })
    writeFileSync(join(runs, 'runs.jsonl'), Array.from({ length: 30 }, (_, i) =>
      JSON.stringify({ taskId: 't', startedAt: '2026-12-0' + ((i % 9) + 1) + 'T00:00:00Z' })).join('\n'))
    assert.equal(readRunHistory(runs, 5).length, 5)
  } finally { done() }
})

test('listTemplates requires a title and a prompt', () => {
  const { root, done } = workspace()
  try {
    assert.deepEqual(listTemplates(join(root, 'templates')), [])
    const dir = join(root, 'templates')
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'good.json'), JSON.stringify({ title: '日报', prompt: '生成', builtin: true }))
    writeFileSync(join(dir, 'no-prompt.json'), JSON.stringify({ title: '缺指令' }))
    writeFileSync(join(dir, 'broken.json'), '{not json')
    const rows = listTemplates(dir)
    assert.deepEqual(rows.map(r => r.title), ['日报'])
    assert.equal(rows[0].builtin, true)
  } finally { done() }
})

test('summarize derives every counter from the rows it is given', () => {
  const out = summarize(
    [{ date: '2026-12-03', items: 16 }],
    [
      { status: 'success', errorCount: 0, startedAt: '2026-12-03T00:00:00Z' },
      { status: 'failed', errorCount: 3, startedAt: '2026-12-02T00:00:00Z' },
    ],
    [{ enabled: true }, { enabled: false }],
  )
  assert.equal(out.reportCount, 1)
  assert.equal(out.latestReport, '2026-12-03')
  assert.equal(out.latestReportItems, 16)
  assert.equal(out.taskCount, 2)
  assert.equal(out.enabledTasks, 1)
  assert.equal(out.successCount, 1)
  assert.equal(out.failureCount, 1)
  assert.equal(out.totalErrors, 3)
})

test('readRunHistory sorts on the timestamp, not on file order', () => {
  const { root, done } = workspace()
  try {
    const runs = join(root, 'runs')
    mkdirSync(runs, { recursive: true })
    // Deliberately written out of order: a backfill or manual edit looks like this.
    writeFileSync(join(runs, 'runs.jsonl'), [
      JSON.stringify({ taskId: 't', startedAt: '2026-12-02T00:00:00Z' }),
      JSON.stringify({ taskId: 't', startedAt: '2026-12-05T00:00:00Z' }),
      JSON.stringify({ taskId: 't', startedAt: '2026-12-01T00:00:00Z' }),
    ].join('\n'))
    const dates = readRunHistory(runs, 10).map(r => r.startedAt)
    assert.deepEqual(dates, ['2026-12-05T00:00:00Z', '2026-12-02T00:00:00Z', '2026-12-01T00:00:00Z'])
  } finally { done() }
})

test('shortTime drops the fractional seconds the host stores', () => {
  assert.equal(shortTime('09:30:00.000'), '09:30')
  assert.equal(shortTime('08:00:00'), '08:00')
  assert.equal(shortTime('7:05'), '07:05')
  assert.equal(shortTime(''), '')
  assert.equal(shortTime(undefined), '')
})

test('describeTrigger never leaks milliseconds into the UI', () => {
  assert.equal(
    describeTrigger({ kind: 'weekly', time: '09:30:00.000', weekdays: [1, 3, 5], timeZone: 'Asia/Shanghai' }),
    '每周一、周三、周五 09:30 · Asia/Shanghai',
  )
})

test('a task row never repeats the time zone', () => {
  const row = toTaskRowDetailed({
    id: 'x', title: '[DTI] t', status: 'active', kind: 'daily',
    time: '08:00:00.000', timeZone: 'Asia/Shanghai',
  })
  // describeTrigger already carries the zone; the row must expose it once.
  const occurrences = row.trigger.split('Asia/Shanghai').length - 1
  assert.equal(occurrences, 1)
})
