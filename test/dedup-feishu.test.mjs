import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, rmSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { partition, stats, normalizeTitle, normalizeUrl } from '../automation/lib/dedup.js'
import { buildCard, send } from '../automation/lib/feishu.js'
import { NOTIFICATION_DEFAULTS } from '../automation/lib/task-model.js'

const tmp = name => {
  const dir = join('/tmp', 'dti-' + name + '-' + Date.now())
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })
  return dir
}

test('dedup recognises a title across punctuation and tracking params', () => {
  assert.equal(normalizeTitle('数字孪生，进入量产。'), normalizeTitle('数字孪生进入量产'))
  assert.equal(normalizeUrl('https://a.com/x?utm=1#f'), normalizeUrl('https://a.com/x'))
})

test('the second run only gets what the first did not see', () => {
  const dir = tmp('dedup')
  try {
    const first = partition(dir, [
      { title: '数字孪生进入量产', url: 'https://a.com/1?utm=1' },
      { title: '物理AI 新突破', url: 'https://a.com/2' },
    ], 'run-1')
    assert.equal(first.fresh.length, 2)

    const second = partition(dir, [
      { title: '数字孪生进入量产。', url: 'https://a.com/1' },  // same story
      { title: '世界模型新论文', url: 'https://a.com/3' },
    ], 'run-2')
    assert.equal(second.seen.length, 1, 'the repeat must be recognised')
    assert.equal(second.fresh.length, 1, 'only the new story passes')
    assert.equal(second.fresh[0].title, '世界模型新论文')
    assert.equal(stats(dir).total, 3)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('a repeated candidate inside one batch is not stored twice', () => {
  const dir = tmp('dedup-batch')
  try {
    const result = partition(dir, [
      { title: '同一条新闻', url: 'https://a.com/x' },
      { title: '同一条新闻', url: 'https://a.com/x' },
    ], 'run-1')
    assert.equal(result.fresh.length, 1)
    assert.equal(stats(dir).total, 1)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('the dedup store records which run first saw a title', () => {
  const dir = tmp('dedup-run')
  try {
    partition(dir, [{ title: 'A', url: 'https://a.com/a' }], 'run-1')
    partition(dir, [{ title: 'A', url: 'https://a.com/a' }], 'run-2')
    const seen = JSON.parse(readFileSync(join(dir, 'dedup.json'), 'utf8'))
    assert.equal(seen.entries[0].runId, 'run-1', 'the first run keeps ownership')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('feishu refuses a webhook that is not a bot endpoint', async () => {
  const notBot = await send('https://example.com/hook', buildCard({ title: 't', body: 'b' }))
  assert.equal(notBot.ok, false)
  assert.equal(notBot.code, 'invalid_webhook')
  // An empty webhook is a configuration gap, not an error to crash on.
  const none = await send('', buildCard({ title: 't', body: 'b' }))
  assert.equal(none.code, 'not_configured')
})

test('feishu treats a logical failure inside HTTP 200 as a failure', async () => {
  const fakeFetch = async () => ({ ok: true, status: 200, json: async () => ({ code: 19021, msg: 'sign match fail' }) })
  const verdict = await send('https://open.feishu.cn/open-apis/bot/v2/hook/abc', buildCard({ title: 't', body: 'b' }), { fetch: fakeFetch })
  assert.equal(verdict.ok, false)
  assert.equal(verdict.code, 'rejected')
  assert.match(verdict.detail, /sign match fail/)
})

test('feishu reports success only when the platform says code 0', async () => {
  const fakeFetch = async () => ({ ok: true, status: 200, json: async () => ({ code: 0 }) })
  const verdict = await send('https://open.feishu.cn/open-apis/bot/v2/hook/abc', buildCard({ title: 't', body: 'b' }), { fetch: fakeFetch })
  assert.equal(verdict.ok, true)
})

test('the feishu switch is off by default and holds no credential', () => {
  assert.equal(NOTIFICATION_DEFAULTS.feishu, false)
  // The record carries booleans only; a URL here would mean the secret leaked
  // into every task copy.
  for (const value of Object.values(NOTIFICATION_DEFAULTS)) assert.equal(typeof value, 'boolean')
})

test('feishu card carries a layered summary and top items', () => {
  const card = buildCard({ title: '报告', status: 'succeeded', subtitle: '成功', summary: '一句话结论', items: [{ title: 'A', source: '媒体A' }, { title: 'B' }] })
  assert.equal(card.msg_type, 'interactive')
  assert.equal(card.card.header.template, 'green')
  const joined = JSON.stringify(card.card.elements)
  assert.match(joined, /核心结论/)
  assert.match(joined, /要点/)
  assert.match(joined, /媒体A/)
})
