import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dirname, join } from 'node:path'
import { tmpdir } from 'node:os'
import { rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { apply } from '../automation/index.js'
import { fakeStorageDomain } from './helpers/memory-task-table.mjs'
import { tmpdir as _tmp } from 'node:os'
import { join as _join } from 'node:path'
process.env.DDI_STORAGE_DIR = _join(_tmp(), 'ddi-test-storages-' + process.pid)

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

function fakeCtx() {
  const registered = []
  const domain = fakeStorageDomain()
  const calls = { create: [], list: 0 }
  const secrets = new Map()
  return {
    credentials: {
      set: async (ref, value) => { secrets.set(ref, value) },
      unset: async ref => { secrets.delete(ref) },
      describe: async ref => ({ configured: secrets.has(ref), writable: true, masked: secrets.has(ref) ? '••••••••' : undefined }),
    },
    tools: { register: tool => registered.push(tool) },
    schedule: {
      create: async (request, actor) => {
        calls.create.push({ request, actor })
        return { id: 'schedule-test', title: request.title, status: 'active', scheduledAt: '2026-12-04T00:00:00.000Z' }
      },
      list: async () => {
        calls.list++
        return { items: [{ title: '[DDI] 数字孪生情报日报' }, { title: 'other task' }], total: 2, shown: 2, limit: 100, offset: 0 }
      },
    },
    calls,
    registered,
  }
}

const config = {
  templateDir: join(ROOT, 'automation/templates'),
  // Isolated per test process: the task table is a real file now, so sharing
  // one root across parallel test files corrupts it via the atomic-write tmp.
  workspaceRoot: join(tmpdir(), 'ddi-automation-test-' + process.pid),
  defaultCwd: '/tmp/work',
  timezone: 'Asia/Shanghai',
}

test('registers the automation tools', async () => {
  const ctx = fakeCtx()
  apply(ctx, config)
  const names = ctx.registered.map(t => t.name).sort()
  assert.deepEqual(names, ['ddi_scheduler_migrate','ddi_secret_clear','ddi_secret_set','ddi_secret_status','ddi_task_create','ddi_task_list','ddi_template_list','ddi_template_preview'])
})

test('lists and previews templates', async () => {
  const ctx = fakeCtx()
  apply(ctx, config)
  const listTool = ctx.registered.find(t => t.name === 'ddi_template_list')
  const listed = await listTool.execute({}, {})
  assert.equal(listed.total, 13)
  const previewTool = ctx.registered.find(t => t.name === 'ddi_template_preview')
  const preview = await previewTool.execute({ id: 'dti-daily-news', date: '2026-12-04' }, {})
  assert.equal(preview.unresolved.length, 0)
  assert.ok(preview.prompt.includes('2026-12-04'))
})

test('creates a task in the local table without touching the host schedule', async () => {
  const ctx = fakeCtx()
  apply(ctx, config)
  const createTool = ctx.registered.find(t => t.name === 'ddi_task_create')
  const result = await createTool.execute({ id: 'dti-daily-news', date: '2026-12-04' }, {})
  assert.equal(result.id, 'ddi_builtin_dti-daily-news')
  assert.equal(result.title, '数字孪生日报')
  assert.equal(result.status, 'active')
  assert.ok(result.scheduledAt, 'next fire is derived from the local trigger')
  assert.equal('agentPreset' in result, false, 'no preset pointer in the create result')
  assert.equal(ctx.calls.create.length, 0, 'the host schedule must not be called')
  assert.equal(ctx.calls.list, 0)
})

test('secret is write-only and masked', async () => {
  const file = join(tmpdir(), 'ddi-secret-test-' + process.pid + '.json')
  process.env.DDI_MASTER_KEY = Buffer.alloc(32, 7).toString('base64')
  process.env.DDI_SECRET_FILE = file
  const ctx = fakeCtx()
  apply(ctx, config)
  const statusTool = ctx.registered.find(t => t.name === 'ddi_secret_status')
  const before = await statusTool.execute({}, {})
  assert.equal(before.configured, false)
  assert.equal(before.mask, '••••••••')

  const setTool = ctx.registered.find(t => t.name === 'ddi_secret_set')
  const setResult = await setTool.execute({ value: 'test-secret-123' }, {})
  assert.equal(setResult.configured, true)
  assert.equal(setResult.mask, '••••••••')
  assert.equal(JSON.stringify(setResult).includes('test-secret-123'), false)

  const after = await statusTool.execute({}, {})
  assert.equal(after.configured, true)

  const clearTool = ctx.registered.find(t => t.name === 'ddi_secret_clear')
  await clearTool.execute({}, {})
  const cleared = await statusTool.execute({}, {})
  assert.equal(cleared.configured, false)
  delete process.env.DDI_MASTER_KEY
  delete process.env.DDI_SECRET_FILE
  await rm(file, { force: true })
})

test('lists tasks from the local table', async () => {
  const ctx = fakeCtx()
  apply(ctx, config)
  const createTool = ctx.registered.find(t => t.name === 'ddi_task_create')
  await createTool.execute({ id: 'dti-daily-news', date: '2026-12-04' }, {})
  const listTool = ctx.registered.find(t => t.name === 'ddi_task_list')
  const result = await listTool.execute({}, {})
  assert.equal(result.total, 1)
  assert.equal(result.tasks[0].id, 'ddi_builtin_dti-daily-news')
  assert.ok(result.tasks[0].title.startsWith('[DDI] ') || result.tasks[0].title === '数字孪生日报')
  assert.equal(ctx.calls.list, 0, 'the host schedule must not be listed')
})

test('every automation tool has a render function', () => {
  const ctx = fakeCtx()
  apply(ctx, config)
  for (const tool of ctx.registered) {
    assert.equal(typeof tool.output.render, 'function', tool.name)
    const content = tool.output.render({}, { ok: true })
    assert.equal(content[0].type, 'text')
    assert.ok(content[0].text.includes('ok'))
  }
})
