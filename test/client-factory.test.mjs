import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

/**
 * Execute the plugin-page client factory in a sandbox with the host symbols it
 * expects. Static `node --check` only proves syntax; this proves the factory
 * runs, returns its exports, and the rewritten task/board code paths are wired.
 */
function loadFactory(file) {
  let captured
  const sandbox = {
    window: {
      __ModuleLoader__: {
        load: descriptor => { captured = descriptor },
      },
    },
    React: undefined,
  }
  sandbox.globalThis = sandbox
  const code = readFileSync(join(ROOT, file), 'utf8')
  vm.runInNewContext(code, sandbox, { filename: file })
  return captured
}

import { readFileSync } from 'node:fs'
import { tmpdir as _tmp } from 'node:os'
import { join as _join } from 'node:path'
process.env.DDI_STORAGE_DIR = _join(_tmp(), 'ddi-test-storages-' + process.pid)

const stubComponent = () => null
const primitives = new Proxy({}, { get: () => stubComponent })

function runFactory(descriptor) {
  const react = { createElement: (...args) => ({ type: args[0], props: args[1] }), useRef: () => ({ current: null }) }
  const require = name => {
    if (name === 'react') return react
    if (name.includes('ui-primitives')) return primitives
    return {}
  }
  return descriptor.factory(require)
}

test('plugin-page client factory loads and exports its components', () => {
  const descriptor = loadFactory('plugin-page/client.js')
  assert.ok(descriptor, 'module loader must receive a descriptor')
  assert.equal(descriptor.id, '@alpar/dsh-dti-intel-page')
  const mod = runFactory(descriptor)
  assert.equal(typeof mod.apply, 'function')
  assert.equal(typeof mod.DdiDailyPage, 'function')
  assert.equal(typeof mod.DdiPanelIcon, 'function')
  const injected = Array.from(mod.inject)
  assert.ok(injected.includes('slots'), 'page must inject slots')
  assert.ok(injected.includes('locale'), 'page must follow the host locale channel')
})

test('config client factory loads and wires the host locale channel', async () => {
  const descriptor = loadFactory('lib/client.js')
  assert.ok(descriptor, 'module loader must receive a descriptor')
  assert.equal(descriptor.id, '@alpar/dsh-dti-intel')
  const mod = runFactory(descriptor)
  assert.ok(Array.from(mod.inject).includes('locale'), 'config card must inject the host locale channel')
  assert.equal(typeof mod.apply, 'function')
  // apply() needs the full host (configForms/remote), so assert its wiring in
  // source rather than constructing a partial mock that would fail for the
  // wrong reason. The strings are the contract with the host locale service.
  const src = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  assert.ok(src.includes("ctx.locale.register(LOCALE_NS"), 'must register dictionaries')
  assert.ok(src.includes("locale: LOCALE_NS"), 'card register must bind the locale namespace')
  assert.equal(src.includes("const LOCALE ="), false, 'fixed LOCALE constant must be gone')
  assert.ok(src.includes("locale/change"), 'must follow host locale changes')
})

test('page follows the host locale channel', async () => {
  const src = await readFile(join(ROOT, 'plugin-page/client.src.js'), 'utf8')
  assert.ok(src.includes("ctx.locale.register(PAGE_LOCALE_NS"), 'page must register its dictionaries')
  assert.ok(src.includes("ctx.on('locale/change'"), 'page must follow locale switches')
  assert.equal(src.includes("navigator.language"), true, 'browser language stays as a fallback')

  const descriptor = loadFactory('plugin-page/client.js')
  const mod = runFactory(descriptor)
  const registered = []
  const listeners = {}
  const ctx = {
    locale: {
      register: (ns, tables) => registered.push([ns, Object.keys(tables)]),
      getSnapshot: () => ({ active: 'en' }),
    },
    on: (event, fn) => { listeners[event] = fn },
    slots: { inject: () => {}, register: () => ({}) },
  }
  mod.apply(ctx)
  assert.equal(registered.length, 1)
  assert.equal(registered[0][0], 'ddi.page')
  assert.deepEqual(registered[0][1], ['zh', 'en'])
  assert.equal(typeof listeners['locale/change'], 'function')
})

test('rewritten task and board code is present in the client source', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.src.js'), 'utf8')
  for (const marker of [
    'filterAll', 'searchPlaceholder', 'ddi-filter-row', 'noMatch',
    'ddi-anchor-notices', 'ddi-anchor-heatmap', 'ddi-anchor-reports',
    'jumpTo', 'onGotoTasks', 'ddi-stat-btn', 'copyMine', 'hibernate',
    'taskDescription', 'categoryField', 'autosaveHint',
  ]) {
    assert.ok(page.includes(marker), 'client source missing ' + marker)
  }
})
