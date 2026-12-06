import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply, getRuntimeConfig } from '../config/index.js'
import { runOnce } from '../automation/lib/runner.js'
import { buildCard, send } from '../automation/lib/feishu.js'

function tempRoot() {
  return mkdtempSync(join(tmpdir(), 'dti-config-'))
}

test('config.apply publishes the settings snapshot for execution consumers', () => {
  const provided = []
  const ctx = { provide: (name, value) => provided.push({ name, value }) }
  apply(ctx, { reportLimit: 23, dedupWindowDays: 6, pushEnabled: false })
  const effective = getRuntimeConfig()
  assert.equal(effective.reportLimit, 23)
  assert.equal(effective.dedupWindowDays, 6)
  assert.equal(effective.pushEnabled, false)
  assert.equal(provided.length, 1)
  assert.equal(provided[0].name, 'dtiConfig')
  assert.equal(provided[0].value.reportLimit, 23)
  // Reset the module snapshot so later tests start from the schema defaults.
  apply(undefined, {})
})

test('config.apply unwraps volatile references before publishing', () => {
  const webhook = { get: () => 'https://open.feishu.cn/open-apis/bot/v2/hook/abc' }
  const channels = { get: () => ['feishu'] }
  apply(undefined, { feishuWebhook: webhook, pushChannels: channels, pushTimeoutMs: { get: () => 9000 } })
  const effective = getRuntimeConfig()
  assert.equal(effective.feishuWebhook, 'https://open.feishu.cn/open-apis/bot/v2/hook/abc')
  assert.deepEqual(effective.pushChannels, ['feishu'])
  assert.equal(effective.pushTimeoutMs, 9000)
  apply(undefined, {})
})

test('the runner reads ctx.config and stamps the effective values on the run', async () => {
  const root = tempRoot()
  try {
    const record = await runOnce(
      { taskId: 'cfg-1', instruction: 'x', roles: [{ id: 'r', wave: 1 }] },
      {
        runsRoot: root,
        launcher: async () => ({ status: 'succeeded' }),
        ctx: { config: { reportLimit: 25, dedupWindowDays: 2, pushEnabled: false } },
      },
    )
    assert.equal(record.status, 'succeeded')
    assert.equal(record.runtime.reportLimit, 25)
    assert.equal(record.runtime.dedupWindowDays, 2)
    assert.equal(record.runtime.pushEnabled, false)
    assert.equal(record.runtime.autoPublish, true)
    assert.equal(record.runtime.notifyOnFailure, true)
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('the runner clamps out-of-range config values instead of trusting the file', async () => {
  const root = tempRoot()
  try {
    const record = await runOnce(
      { taskId: 'cfg-2', instruction: 'x', roles: [{ id: 'r', wave: 1 }] },
      {
        runsRoot: root,
        launcher: async () => ({ status: 'succeeded' }),
        ctx: { config: { reportLimit: 999, dedupWindowDays: -3 } },
      },
    )
    assert.equal(record.runtime.reportLimit, 20)
    assert.equal(record.runtime.dedupWindowDays, 4)
    assert.equal(record.runtime.pushEnabled, true)
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('pushEnabled gates the post-run notifier', async () => {
  const root = tempRoot()
  try {
    let calls = 0
    const off = await runOnce(
      { taskId: 'cfg-3', instruction: 'x', roles: [{ id: 'r', wave: 1 }] },
      {
        runsRoot: root,
        launcher: async () => ({ status: 'succeeded' }),
        ctx: { config: { pushEnabled: false } },
        onComplete: () => { calls += 1; return { ok: true, code: 'sent' } },
      },
    )
    assert.equal(calls, 0, 'a disabled push must not notify')
    assert.equal(off.delivery, undefined)

    const on = await runOnce(
      { taskId: 'cfg-4', instruction: 'x', roles: [{ id: 'r', wave: 1 }] },
      {
        runsRoot: root,
        launcher: async () => ({ status: 'succeeded' }),
        ctx: { config: { pushEnabled: true } },
        onComplete: () => { calls += 1; return { ok: true, code: 'sent' } },
      },
    )
    assert.equal(calls, 1, 'an enabled push calls the notifier once')
    assert.deepEqual(on.delivery, { ok: true, code: 'sent' })
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('autoPublish and notifyOnFailure gate the post-run notifier', async () => {
  const root = tempRoot()
  try {
    let calls = 0
    await runOnce(
      { taskId: 'cfg-5', instruction: 'x', roles: [{ id: 'r', wave: 1 }] },
      {
        runsRoot: root,
        launcher: async () => ({ status: 'succeeded' }),
        ctx: { config: { autoPublish: false } },
        onComplete: () => { calls += 1; return { ok: true, code: 'sent' } },
      },
    )
    assert.equal(calls, 0, 'autoPublish=false must not deliver')

    await runOnce(
      { taskId: 'cfg-6', instruction: 'x', roles: [{ id: 'r', wave: 1 }] },
      {
        runsRoot: root,
        launcher: async () => ({ status: 'failed' }),
        ctx: { config: { notifyOnFailure: false } },
        onComplete: () => { calls += 1; return { ok: true, code: 'sent' } },
      },
    )
    assert.equal(calls, 0, 'notifyOnFailure=false must suppress failed-run delivery')
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('feishu.send honours the config switch before touching the network', async () => {
  let fetched = 0
  const fakeFetch = async () => { fetched += 1; return { ok: true, status: 200, json: async () => ({ code: 0 }) } }
  const off = await send('https://open.feishu.cn/open-apis/bot/v2/hook/abc', buildCard({ title: 't', body: 'b' }), {
    fetch: fakeFetch, config: { pushEnabled: false },
  })
  assert.equal(off.ok, false)
  assert.equal(off.code, 'push_disabled')
  assert.equal(fetched, 0)

  const noChannel = await send('https://open.feishu.cn/open-apis/bot/v2/hook/abc', buildCard({ title: 't', body: 'b' }), {
    fetch: fakeFetch, config: { pushChannels: ['email'] },
  })
  assert.equal(noChannel.code, 'channel_disabled')
  assert.equal(fetched, 0)

  const on = await send('https://open.feishu.cn/open-apis/bot/v2/hook/abc', buildCard({ title: 't', body: 'b' }), {
    fetch: fakeFetch, config: { pushEnabled: true, pushChannels: ['feishu'] },
  })
  assert.equal(on.ok, true)
  assert.equal(fetched, 1)
})

test('getRuntimeConfig tolerates a missing or malformed pushChannels field', () => {
  // A hand-edited profile can omit this field; the page's run button must still
  // be able to read the effective config and hand it to the runner.
  apply(undefined, { pushChannels: undefined })
  assert.deepEqual(getRuntimeConfig().pushChannels, ['feishu'])
  apply(undefined, { pushChannels: 'feishu' })
  assert.deepEqual(getRuntimeConfig().pushChannels, ['feishu'])
  apply(undefined, {})
})

test('feishu.send honours retry count and quiet hours', async () => {
  let attempts = 0
  const flaky = async () => {
    attempts += 1
    if (attempts === 1) throw new Error('temporary network')
    return { ok: true, status: 200, json: async () => ({ code: 0 }) }
  }
  const retried = await send('https://open.feishu.cn/open-apis/bot/v2/hook/abc', buildCard({ title: 't', body: 'b' }), {
    fetch: flaky, config: { pushTimeoutMs: 1000, pushRetryCount: 1 },
  })
  assert.equal(retried.ok, true)
  assert.equal(attempts, 2, 'one retry means two attempts')

  let quietFetches = 0
  const quiet = await send('https://open.feishu.cn/open-apis/bot/v2/hook/abc', buildCard({ title: 't', body: 'b' }), {
    fetch: async () => { quietFetches += 1; return { ok: true, status: 200, json: async () => ({ code: 0 }) } },
    config: { quietHoursStart: '22:00', quietHoursEnd: '08:00' },
    now: new Date(2026, 11, 4, 23, 0, 0),
  })
  assert.equal(quiet.code, 'quiet_hours')
  assert.equal(quietFetches, 0, 'quiet hours must not touch the network')
})

test('feishu card mirrors the report hierarchy: title, impact, citation, note', () => {
  const card = buildCard({
    title: '数字孪生日报',
    status: 'succeeded',
    summary: '一句话结论',
    items: [
      { title: '条目甲', impact: '为什么重要', source: '36氪', date: '2026-12-04', grade: '一手', note: '口径待核' },
    ],
    date: '2026-12-06',
  })
  const body = card.card.elements
    .filter(el => el.tag === 'div')
    .map(el => String((el.text && el.text.content) || ''))
    .join('\n')
  assert.ok(body.includes('**条目甲**'), 'item title must be bold')
  assert.ok(body.includes('为什么重要'), 'impact line must be carried')
  assert.ok(body.includes('— 36氪 · 2026-12-04 · 一手'), 'citation must join source, date and grade')
  const notes = card.card.elements
    .filter(el => el.tag === 'note')
    .map(el => String((((el.elements || [])[0]) || {}).content || ''))
    .join('\n')
  assert.ok(notes.includes('旁注：口径待核'), 'item note must be folded into a single note line')
  assert.ok(notes.includes('2026-12-06'), 'report meta must stay in a note')
})
