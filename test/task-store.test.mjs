import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createTaskStore } from '../automation/lib/task-store.js'

async function scratch() {
  const dir = await mkdtemp(join(tmpdir(), 'ddi-store-'))
  return { dir, file: join(dir, 'tasks.json') }
}

test('store persists tasks and round-trips them', async () => {
  const { dir, file } = await scratch()
  let clock = Date.parse('2026-12-03T00:00:00Z')
  const store = createTaskStore({ file, now: () => clock })
  await store.put({ id: 't1', origin: 'custom', state: 'active', category: 'daily', title: 'A' })
  clock += 1000
  await store.put({ id: 't2', origin: 'builtin', state: 'dormant', category: 'weekly', title: 'B' })
  const rows = await store.list()
  assert.deepEqual(rows.map(r => r.id), ['t1', 't2'])
  assert.equal(rows[1].createdAt, '2026-12-03T00:00:01.000Z')
  const raw = JSON.parse(await readFile(file, 'utf8'))
  assert.equal(raw.schemaVersion, 1)
  assert.equal(raw.tasks.length, 2)
  await rm(dir, { recursive: true, force: true })
})

test('patch preserves identity and bumps updatedAt; remove deletes', async () => {
  const { dir, file } = await scratch()
  let clock = 1000
  const store = createTaskStore({ file, now: () => clock })
  await store.put({ id: 't1', origin: 'custom', state: 'active', category: 'daily', title: 'A' })
  clock += 500
  const patched = await store.patch('t1', row => ({ ...row, category: 'monthly' }))
  assert.equal(patched.category, 'monthly')
  assert.equal(patched.createdAt, '1970-01-01T00:00:01.000Z')
  assert.equal(patched.updatedAt, '1970-01-01T00:00:01.500Z')
  assert.equal(await store.patch('missing', row => row), undefined)
  assert.equal(await store.remove('t1'), true)
  assert.equal(await store.remove('t1'), false)
  assert.equal((await store.list()).length, 0)
  await rm(dir, { recursive: true, force: true })
})

test('serialize prevents interleaved writes', async () => {
  const { dir, file } = await scratch()
  const store = createTaskStore({ file })
  await Promise.all([
    store.put({ id: 'a', origin: 'custom', state: 'active', category: 'daily', title: 'A' }),
    store.put({ id: 'b', origin: 'custom', state: 'active', category: 'daily', title: 'B' }),
    store.put({ id: 'c', origin: 'custom', state: 'active', category: 'daily', title: 'C' }),
  ])
  const raw = JSON.parse(await readFile(file, 'utf8'))
  assert.deepEqual(raw.tasks.map(t => t.id).sort(), ['a', 'b', 'c'])
  await rm(dir, { recursive: true, force: true })
})

test('repair clamps stored limits on read instead of failing the table', async () => {
  const { dir, file } = await scratch()
  await writeFile(file, JSON.stringify({
    schemaVersion: 1,
    tasks: [
      { id: 'ok', origin: 'custom', state: 'active', category: 'daily', title: 'OK' },
      { id: 'bad', origin: 'weird', state: '??', category: 'daily', title: 'BAD',
        limits: { runTimeoutMinutes: 9999, idleTimeoutMinutes: -5 } },
    ],
  }), 'utf8')
  const store = createTaskStore({ file })
  const rows = await store.list()
  assert.equal(rows.length, 2)
  const bad = rows.find(r => r.id === 'bad')
  assert.equal(bad.origin, 'custom')
  assert.equal(bad.state, 'active')
  assert.equal(bad.limits.runTimeoutMinutes, 120)
  assert.equal(bad.limits.idleTimeoutMinutes, 1)
  await rm(dir, { recursive: true, force: true })
})

test('a fresh store with no file starts empty', async () => {
  const { dir, file } = await scratch()
  const store = createTaskStore({ file })
  assert.deepEqual(await store.list(), [])
  assert.equal(await store.get('missing'), undefined)
  await rm(dir, { recursive: true, force: true })
})

test('a row written before the version field is migrated and stamped', async () => {
  // Repair-on-read fixes values; a migration fixes shape. A legacy row has no
  // version at all, and every write has to leave a baseline behind.
  const { dir, file } = await scratch()
  try {
    await writeFile(file, JSON.stringify({
      schemaVersion: 1,
      tasks: [{
        id: 'legacy-1', origin: 'custom', state: 'active', category: 'daily',
        title: '旧记录', keepMe: 'forward-compatible',
      }],
    }), 'utf8')

    const store = createTaskStore({ file })
    const rows = await store.list()
    assert.equal(rows.length, 1)
    assert.equal(rows[0].schemaVersion, 1, 'a legacy row is stamped on read')
    assert.equal(rows[0].keepMe, 'forward-compatible', 'unknown fields survive')
    assert.equal(rows[0].title, '旧记录')

    // Stamping is idempotent: reading again must not double-apply.
    const again = await store.list()
    assert.equal(again[0].schemaVersion, 1)
  } finally { await rm(dir, { recursive: true, force: true }) }
})
