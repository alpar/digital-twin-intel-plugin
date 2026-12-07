import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = join(ROOT, 'plugin-page', 'client.src.js')
const BUNDLE = join(ROOT, 'plugin-page', 'client.js')

/** The source bundle must be newer than its source; rebuild only when stale. */
function ensureBundle() {
  const fresh = existsSync(BUNDLE) && statSync(BUNDLE).mtimeMs >= statSync(SOURCE).mtimeMs
  if (!fresh) {
    execFileSync(process.execPath, [join(ROOT, 'scripts', 'build-client.mjs')], {
      cwd: ROOT,
      stdio: 'ignore',
    })
  }
}

function createStorage() {
  const data = new Map()
  return {
    getItem(key) { return data.has(key) ? data.get(key) : null },
    setItem(key, value) { data.set(key, String(value)) },
    removeItem(key) { data.delete(key) },
    clear() { data.clear() },
    key(index) { return Array.from(data.keys())[index] ?? null },
    get length() { return data.size },
    _data: data,
  }
}

/**
 * Execute the built page bundle in a vm sandbox with the host symbols a real
 * page gets. Only the module-level test hooks are exercised here; React is a
 * stub because the snapshot layer is deliberately DOM-free.
 */
function loadModule() {
  ensureBundle()
  let captured
  const storage = createStorage()
  const sandbox = {
    window: { __ModuleLoader__: { load(descriptor) { captured = descriptor } } },
    localStorage: storage,
    console,
    performance: { now: () => 1000 },
    setTimeout: () => 0,
  }
  sandbox.globalThis = sandbox
  const code = readFileSync(BUNDLE, 'utf8')
  vm.runInNewContext(code, sandbox, { filename: BUNDLE })
  assert.ok(captured, 'client bundle must register through window.__ModuleLoader__')
  const React = {
    createElement: () => ({}),
    useState: value => [typeof value === 'function' ? value() : value, () => {}],
    useEffect: () => {},
    useRef: value => ({ current: value }),
    useCallback: fn => fn,
    useMemo: fn => fn(),
  }
  const primitives = new Proxy({}, { get: () => () => null })
  const mod = captured.factory(name => {
    if (name === 'react') return React
    if (name.includes('ui-primitives')) return primitives
    return {}
  })
  return { mod, storage }
}

test('snapshot write/read round-trips display fields under the versioned key', () => {
  const { mod, storage } = loadModule()
  const api = mod.__lazyTest__
  assert.ok(api, '__lazyTest__ hooks must be exported')
  const now = 1_000_000
  assert.equal(api.snapshotKey(), 'ddi.page.snapshot.v1', 'versioned storage key')
  assert.equal(api.snapshotKey('/summary'), 'ddi.page.snapshot.v1:/summary')
  assert.equal(api.SNAPSHOT_TTL_MS, 10 * 60 * 1000)
  assert.equal(api.SNAPSHOT_MAX_BYTES, 200 * 1024)

  assert.equal(api.writeSnapshot('/summary', {
    reportCount: 7,
    latestReport: '2026-12-06',
    title: '数字孪生情报',
  }, now), true)
  assert.deepEqual([...storage._data.keys()], ['ddi.page.snapshot.v1:/summary'])

  const restored = api.readSnapshot('/summary', now + 1000)
  assert.equal(restored.reportCount, 7)
  assert.equal(restored.latestReport, '2026-12-06')
  assert.equal(restored.title, '数字孪生情报')
})

test('snapshot TTL expires using the injectable clock', () => {
  const { mod } = loadModule()
  const api = mod.__lazyTest__
  const now = 2_000_000
  assert.equal(api.writeSnapshot('/tasks', { tasks: [{ id: 'a', title: 'A' }] }, now), true)
  assert.ok(api.readSnapshot('/tasks', now + api.SNAPSHOT_TTL_MS - 1), 'inside TTL must read')
  assert.equal(api.readSnapshot('/tasks', now + api.SNAPSHOT_TTL_MS + 1), undefined, 'expired TTL must miss')
})

test('snapshot refuses a payload over 200KB and writes nothing', () => {
  const { mod, storage } = loadModule()
  const api = mod.__lazyTest__
  const before = storage.length
  const huge = { rows: 'x'.repeat(api.SNAPSHOT_MAX_BYTES + 1024) }
  assert.equal(api.writeSnapshot('/reports', huge, 3_000_000), false)
  assert.equal(storage.length, before, 'oversize payload must not create a key')
  assert.equal(api.readSnapshot('/reports', 3_000_000), undefined)
})

test('snapshot drops secrets and raw text but keeps display fields', () => {
  const { mod } = loadModule()
  const api = mod.__lazyTest__
  const now = 4_000_000
  assert.equal(api.writeSnapshot('/tasks', {
    token: 'sk-live-secret',
    instruction: 'raw prompt text',
    html: '<p>raw report</p>',
    tasks: [{ id: 't1', title: '周报', summary: '展示摘要', prompt: '内部指令' }],
  }, now), true)
  const restored = api.readSnapshot('/tasks', now + 1)
  assert.equal(restored.token, undefined, 'token must never persist')
  assert.equal(restored.instruction, undefined, 'instruction text must never persist')
  assert.equal(restored.html, undefined, 'raw html must never persist')
  assert.equal(restored.tasks[0].title, '周报')
  assert.equal(restored.tasks[0].summary, '展示摘要')
  assert.equal(restored.tasks[0].prompt, undefined, 'nested prompt must never persist')
})

test('a changed snapshot version invalidates old entries', () => {
  const { mod, storage } = loadModule()
  const api = mod.__lazyTest__
  const key = api.snapshotKey('/summary')
  assert.match(key, /^ddi\.page\.snapshot\.v1:/)
  storage.setItem(key, JSON.stringify({ v: 999, at: Date.now(), data: { reportCount: 1 } }))
  assert.equal(api.readSnapshot('/summary'), undefined, 'unknown version must be ignored')
})

test('client source carries the six page skeletons and lazy-loading contract', async () => {
  const source = readFileSync(SOURCE, 'utf8')
  for (const name of ['BoardSkeleton', 'TasksSkeleton', 'RunsSkeleton', 'ReportsSkeleton', 'DetailSkeleton', 'ReportViewSkeleton']) {
    assert.match(source, new RegExp('function ' + name + '\\('), 'missing skeleton: ' + name)
  }
  for (const marker of [
    'requestIdleCallback(startWarm', 'timeout: 4000', 'setTimeout(startWarm, 2000)',
    'prefers-reduced-motion', '__DDI_LAST_TIMING__', 'in-flight', 'PAGE_CACHE', 'IN_FLIGHT',
    'SNAPSHOT_TTL_MS', 'SNAPSHOT_MAX_BYTES', 'ddi.page.snapshot.v1',
  ]) {
    assert.ok(source.includes(marker), 'client source missing ' + marker)
  }
  assert.match(source, /const PAGE_CACHE = new Map\(\)/)
  assert.match(source, /const IN_FLIGHT = new Map\(\)/)
  assert.match(source, /SNAPSHOT_TTL_MS = 10 \* 60 \* 1000/)
  assert.match(source, /if \(state\.status === 'error'\)[\s\S]{0,200}state\.data != null/)
})
