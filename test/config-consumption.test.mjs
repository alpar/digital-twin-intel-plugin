import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply, getRuntimeConfig } from '../config/index.js'
import { runOnce } from '../automation/lib/runner.js'
import { buildRunPrompt, PUSH_GATE_LINE } from '../automation/lib/prompt-builder.js'
import { resolveTask } from '../automation/lib/task-model.js'
import { tmpdir as _tmp } from 'node:os'
import { join as _join } from 'node:path'
process.env.DDI_STORAGE_DIR = _join(_tmp(), 'ddi-test-storages-' + process.pid)

function tempRoot() {
  return mkdtempSync(join(tmpdir(), 'ddi-config-'))
}

test('config.apply publishes the settings snapshot for execution consumers', () => {
  const provided = []
  const ctx = { provide: (name, value) => provided.push({ name, value }) }
  apply(ctx, { feishuHomeChatId: 'oc_test123', pushEnabled: false })
  const effective = getRuntimeConfig()
  assert.equal(effective.feishuHomeChatId, 'oc_test123')
  assert.equal(effective.pushEnabled, false)
  assert.equal(provided.length, 1)
  assert.equal(provided[0].name, 'dtiConfig')
  assert.equal(provided[0].value.feishuHomeChatId, 'oc_test123')
  apply(undefined, {})
})

test('config.apply unwraps volatile references before publishing', () => {
  const chat = { get: () => 'oc_test456' }
  const gate = { get: () => false }
  apply(undefined, { feishuHomeChatId: chat, pushEnabled: gate })
  const effective = getRuntimeConfig()
  assert.equal(effective.feishuHomeChatId, 'oc_test456')
  assert.equal(effective.pushEnabled, false)
  apply(undefined, {})
})

test('only the configured fields reach the runtime snapshot', () => {
  apply(undefined, {})
  assert.deepEqual(Object.keys(getRuntimeConfig()).sort(), ['defaultWorkspace', 'feishuHomeChatId', 'idleTimeoutMinutes', 'inAppNotify', 'maxSteps', 'maxToolCalls', 'pushEnabled', 'runTimeoutMinutes'])
  apply(undefined, {})
})

test('the runner stamps the push gate on the run record', async () => {
  const root = tempRoot()
  try {
    const record = await runOnce(
      { taskId: 'cfg-1', instruction: 'x', roles: [{ id: 'r', wave: 1 }] },
      {
        runsRoot: root,
        launcher: async () => ({ status: 'succeeded' }),
        ctx: { config: { pushEnabled: false } },
      },
    )
    assert.equal(record.status, 'succeeded')
    assert.deepEqual(record.runtime, { pushEnabled: false })
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('the runner defaults the push gate to on', async () => {
  const root = tempRoot()
  try {
    const record = await runOnce(
      { taskId: 'cfg-2', instruction: 'x', roles: [{ id: 'r', wave: 1 }] },
      {
        runsRoot: root,
        launcher: async () => ({ status: 'succeeded' }),
        ctx: { config: {} },
      },
    )
    assert.deepEqual(record.runtime, { pushEnabled: true })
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

test('the run prompt carries the global push gate as a hard prefix rule', () => {
  const off = buildRunPrompt({ instruction: '生成报告', pushEnabled: false })
  assert.ok(off.includes(PUSH_GATE_LINE(false)), 'disabled gate must forbid Feishu delivery')
  assert.ok(off.includes('禁止运行 dsh_feishu_send.mjs'), 'must name the forbidden script')

  const on = buildRunPrompt({ instruction: '生成报告', pushEnabled: true })
  assert.ok(on.includes(PUSH_GATE_LINE(true)), 'enabled gate must authorize delivery')
  assert.ok(on.includes('任务自身的「推送到飞书」开关仍须为开启'), 'must state the AND relation')

  const implicit = buildRunPrompt({ instruction: '生成报告' })
  assert.ok(implicit.includes(PUSH_GATE_LINE(true)), 'gate defaults to on')
})

test('a task that never touched its switches is not told its push switch is off', () => {
  // `resolveTask` fills the defaults, so a row with no stored `notifications`
  // resolves to feishu: true. The scheduler used to read the raw field and fall
  // back to `{}`, which made `feishu === true` false — the run was told
  // "任务开关=关闭" while the switch was on.
  const resolved = resolveTask(
    { id: 'x', origin: 'builtin', sourceBuiltinId: 't', state: 'active', overrides: {} },
    { id: 't', title: 'T', instruction: 'i', category: 'weekly' },
    {},
  )
  assert.equal(resolved.notifications?.feishu, true, 'the default is on')
  const prompt = buildRunPrompt({
    id: 't', title: 'T', instruction: 'i', workspaceRoot: '/ws',
    pushEnabled: true, feishuEnabled: resolved.notifications?.feishu === true,
  })
  assert.ok(prompt.includes(PUSH_GATE_LINE(true)), 'the gate must authorize delivery')
  assert.equal(prompt.includes('任务开关=关闭'), false, 'it must not claim the task switch is off')
})
