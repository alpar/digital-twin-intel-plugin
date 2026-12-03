import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createTaskStore } from '../automation/lib/task-store.js'
import { createTaskService, TASK_PREFIX, displayTitle } from '../automation/lib/task-service.js'
import { LIMIT_DEFAULTS } from '../automation/lib/task-model.js'

const BUILTIN = {
  'daily-news': {
    category: 'daily', title: '数字孪生情报日报', description: '内置日报',
    instruction: '生成当日日报', trigger: { cadence: 'daily', time: '08:00', timeZone: 'Asia/Shanghai' },
    limits: { ...LIMIT_DEFAULTS }, notifications: { inApp: true, onFailure: true, onSuccess: false },
  },
}

async function harness() {
  const dir = await mkdtemp(join(tmpdir(), 'dti-service-'))
  const store = createTaskStore({ file: join(dir, 'tasks.json') })
  const carriers = new Map()
  let seq = 0
  const calls = []
  const schedule = {
    create: async req => {
      const id = `sch-${++seq}`
      carriers.set(id, { ...req, id, status: 'active' })
      calls.push(['create', req])
      return carriers.get(id)
    },
    list: async () => ({ items: [...carriers.values()].map(c => ({
      id: c.id, title: c.title, status: c.status, trigger: c.timing?.kind,
    })) }),
    edit: async req => {
      calls.push(['edit', req])
      const c = carriers.get(req.id)
      if (!c) return {}
      if (req.action === 'delete') { carriers.delete(req.id); return {} }
      Object.assign(c, req.patch)
      if (req.patch.active !== undefined) c.status = req.patch.active ? 'active' : 'paused'
      return c
    },
    run: async req => { calls.push(['run', req]); return { ok: true } },
  }
  const svc = createTaskService({
    store, schedule, definitions: new Map(Object.entries(BUILTIN)),
    defaultCwd: '/tmp/work', profileName: 'desktop',
  })
  return { svc, store, carriers, calls, dir }
}

test('create writes a custom task and a layered carrier prompt', async () => {
  const h = await harness()
  const task = await h.svc.create({
    title: '我的任务', instruction: '只做这件事', category: 'research',
    description: '背景', trigger: { cadence: 'daily', time: '09:00', timeZone: 'Asia/Shanghai' },
  })
  assert.equal(task.origin, 'custom')
  assert.equal(task.state, 'active')
  assert.equal(task.category, 'research')
  const carrier = [...h.carriers.values()][0]
  assert.ok(carrier.title.startsWith(TASK_PREFIX))
  assert.equal(displayTitle(carrier), '我的任务')
  assert.ok(carrier.prompt.includes('任务指令（唯一可执行指令）'))
  assert.ok(carrier.prompt.includes('只做这件事'))
  assert.ok(carrier.prompt.includes('任务分类输出要求'))
  assert.equal(carrier.timing.kind, 'daily')
  await rm(h.dir, { recursive: true, force: true })
})

test('enableTemplate activates a builtin once, without a custom copy', async () => {
  const h = await harness()
  const first = await h.svc.enableTemplate('daily-news')
  assert.equal(first.origin, 'builtin')
  assert.equal(first.state, 'active')
  assert.equal(first.title, '数字孪生情报日报')
  const second = await h.svc.enableTemplate('daily-news')
  assert.equal(second.id, first.id, 're-enable reuses the same record')
  assert.equal(h.carriers.size, 1, 'no second carrier created')
  assert.equal((await h.store.list()).length, 1)
  await rm(h.dir, { recursive: true, force: true })
})

test('copy creates a paused custom task with a distinct carrier', async () => {
  const h = await harness()
  const builtin = await h.svc.enableTemplate('daily-news')
  const copy = await h.svc.copy(builtin.id)
  assert.equal(copy.origin, 'custom')
  assert.equal(copy.state, 'paused')
  assert.ok(copy.title.endsWith('（副本）'))
  assert.equal(copy.instruction, '生成当日日报')
  assert.equal(h.carriers.size, 2)
  await rm(h.dir, { recursive: true, force: true })
})

test('copy rejects a custom task', async () => {
  const h = await harness()
  const custom = await h.svc.create({
    title: 'x', instruction: 'y', category: 'daily',
    trigger: { cadence: 'daily', time: '08:00' },
  })
  await assert.rejects(() => h.svc.copy(custom.id), err => err.code === 'INVALID_ORIGIN')
  await rm(h.dir, { recursive: true, force: true })
})

test('patch writes overrides for builtin and rebuilds the carrier prompt', async () => {
  const h = await harness()
  const builtin = await h.svc.enableTemplate('daily-news')
  const patched = await h.svc.patch(builtin.id, { instruction: '新指令', title: '改名' })
  assert.equal(patched.instruction, '新指令')
  assert.equal(patched.title, '改名')
  const carrier = h.carriers.get(builtin.carrierId)
  assert.ok(carrier.prompt.includes('新指令'))
  assert.ok(carrier.title.includes('改名'))
  const stored = await h.store.get(builtin.id)
  assert.equal(stored.overrides.instruction, '新指令')
  await rm(h.dir, { recursive: true, force: true })
})

test('patch rejects an empty instruction via validateWire', async () => {
  const h = await harness()
  const builtin = await h.svc.enableTemplate('daily-news')
  await assert.rejects(() => h.svc.patch(builtin.id, { instruction: '   ' }), err => err.code === 'INVALID_INPUT')
  await rm(h.dir, { recursive: true, force: true })
})

test('state transitions and hibernate clear overrides', async () => {
  const h = await harness()
  const builtin = await h.svc.enableTemplate('daily-news')
  await h.svc.patch(builtin.id, { title: '改过的标题' })
  const paused = await h.svc.setState(builtin.id, 'paused')
  assert.equal(paused.state, 'paused')
  assert.equal(h.carriers.get(builtin.carrierId).status, 'paused')
  const active = await h.svc.setState(builtin.id, 'active')
  assert.equal(active.state, 'active')
  const hibernated = await h.svc.hibernate(builtin.id)
  assert.equal(hibernated.state, 'dormant')
  assert.equal(hibernated.title, '数字孪生情报日报', 'hibernate restores the definition')
  await rm(h.dir, { recursive: true, force: true })
})

test('delete removes custom task and carrier, but refuses builtin', async () => {
  const h = await harness()
  const builtin = await h.svc.enableTemplate('daily-news')
  await assert.rejects(() => h.svc.remove(builtin.id), err => err.code === 'INVALID_ORIGIN')
  const custom = await h.svc.create({
    title: 'x', instruction: 'y', category: 'daily',
    trigger: { cadence: 'daily', time: '08:00' },
  })
  assert.equal(await h.svc.remove(custom.id), true)
  assert.equal(await h.svc.get(custom.id), undefined)
  await rm(h.dir, { recursive: true, force: true })
})

test('list joins carrier status with sidecar state', async () => {
  const h = await harness()
  await h.svc.enableTemplate('daily-news')
  await h.svc.create({
    title: 'x', instruction: 'y', category: 'market',
    trigger: { cadence: 'weekly', time: '09:00', weekdays: [1, 3] },
  })
  const rows = await h.svc.list()
  assert.equal(rows.length, 2)
  assert.ok(rows.every(r => r.carrierId && r.prompt !== undefined || r.carrierId))
  assert.ok(rows.some(r => r.category === 'market'))
  await rm(h.dir, { recursive: true, force: true })
})

test('run delegates to the host schedule with the carrier id', async () => {
  const h = await harness()
  const builtin = await h.svc.enableTemplate('daily-news')
  await h.svc.run(builtin.id)
  const runCall = h.calls.find(c => c[0] === 'run')
  assert.ok(runCall)
  assert.equal(runCall[1].id, builtin.carrierId)
  await rm(h.dir, { recursive: true, force: true })
})
