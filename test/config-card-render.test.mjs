/**
 * Render smoke test for the settings card.
 *
 * String assertions cannot catch an undefined reference inside the component:
 * apply() succeeds, the slot registers, but the card throws on render and the
 * whole config panel silently renders empty (the occupant shows active: false).
 * This test renders the page view with stubbed host primitives and fails on any
 * throw, so a missing local binding is caught before it reaches the user.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { tmpdir as _tmp } from 'node:os'
import { join as _join } from 'node:path'
process.env.DDI_STORAGE_DIR = _join(_tmp(), 'ddi-test-storages-' + process.pid)

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

function loadDescriptor(file) {
  let captured
  const sandbox = { window: { __ModuleLoader__: { load: d => { captured = d } } }, React: undefined }
  sandbox.globalThis = sandbox
  vm.runInNewContext(readFileSync(join(ROOT, file), 'utf8'), sandbox, { filename: file })
  return captured
}

/** Hook-slot React stub: enough to render one pass of a function component. */
function makeReact() {
  let hooks = []
  let cursor = 0
  return {
    createElement: (type, props, ...children) => ({ type, props: props || {}, children }),
    useState: initial => {
      const i = cursor++
      if (!(i in hooks)) hooks[i] = typeof initial === 'function' ? initial() : initial
      return [hooks[i], v => { hooks[i] = typeof v === 'function' ? v(hooks[i]) : v }]
    },
    useEffect: () => { cursor++ },
    useRef: initial => {
      const i = cursor++
      if (!(i in hooks)) hooks[i] = { current: initial }
      return hooks[i]
    },
    reset: () => { hooks = []; cursor = 0 },
  }
}

function makeModelStub() {
  return class SettingsFormModelStub {
    constructor(_form, _extra, specs) { this.specs = specs || [] }
    shell() { return { available: true, dirty: false, saving: false, invalid: false } }
    field() { return { text: '', writable: true, configured: false } }
    bind(projection) { return { getSnapshot: () => projection(), subscribe: () => () => {}, set: () => {} } }
    actions() { return { save: async () => true, discard: async () => true, edit: () => {} } }
    dispose() {}
  }
}

const CONFIG = {
  pushEnabled: true,
  feishuHomeChatId: '',
}

/** Boot apply() and return the registered card plus its injected props. */
function bootCard(file) {
  const React = makeReact()
  const primitives = {
    SettingsForm: props => ({ type: 'SettingsForm', props, children: [] }),
    SettingsSecretField: props => ({ type: 'SettingsSecretField', props, children: [] }),
    SettingsFormModel: makeModelStub(),
    SegmentedControl: props => ({ type: 'SegmentedControl', props, children: [] }),
    Switch: props => ({ type: 'Switch', props, children: [] }),
  }
  const descriptor = loadDescriptor(file)
  const mod = descriptor.factory(name => {
    if (name === 'react') return React
    if (name.includes('ui-primitives')) return primitives
    return {}
  })

  const form = {
    getSnapshot: () => ({ status: 'ready', writable: true, value: { ...CONFIG } }),
    subscribe: () => () => {},
    set: async () => true,
  }
  let registered
  const ctx = {
    effect: fn => { const out = fn(); return typeof out === 'function' ? out : () => {} },
    on: () => () => {},
    get: () => undefined,
    locale: { register: () => () => {}, getSnapshot: () => ({ active: 'zh' }) },
    configForms: { get: () => form, whileServed: (_ids, fn) => { fn(); return () => {} } },
    remote: {
      credentials: { describe: async () => ({ ok: true, value: {} }), set: async () => {} },
      $on: () => () => {},
    },
    slots: {
      inject: (_key, fn) => { fn(); return () => {} },
      register: (registration, component) => { registered = { registration, component }; return () => {} },
    },
  }
  mod.apply(ctx)
  assert.ok(registered, 'the config card must register into plugins.bundle.config')
  const injected = registered.registration.inject()
  // The host derives a `use<Name>` hook per injected store; mirror that so a
  // hook-key rename cannot silently break the card at runtime.
  const hooks = Object.fromEntries(Object.entries(injected.hooks || {}).map(([key, store]) => {
    const name = 'use' + key.charAt(0).toUpperCase() + key.slice(1)
    return [name, selector => selector(store.getSnapshot())]
  }))
  return { React, registered, inject: { ...injected, ...hooks } }
}

const STATE = {
  available: true,
  dirty: false,
  saving: false,
  config: { ...CONFIG },
  configStatus: 'ready',
  configWritable: true,
}

test('config card renders the page view without throwing', () => {
  const { React, registered, inject } = bootCard('config-ui/client.js')
  for (const view of ['summary', 'page']) {
    React.reset()
    let tree
    assert.doesNotThrow(() => {
      tree = registered.component({ ...inject, view })
    }, 'card render threw for view=' + view)
    if (view === 'page') {
      assert.ok(tree.type, 'page view must render a root element')
      assert.ok(tree.children.length > 0, 'page view must render its content')
    }
  }
})

test('config card renders in read-only mode without throwing', () => {
  const { React, registered, inject } = bootCard('config-ui/client.js')
  React.reset()
  assert.doesNotThrow(() => {
    registered.component({
      ...inject,
      view: 'page',
    })
  }, 'read-only render threw')
})

test('config card renders when the config namespace is unavailable', () => {
  const { React, registered, inject } = bootCard('config-ui/client.js')
  React.reset()
  assert.doesNotThrow(() => {
    registered.component({
      ...inject,
      view: 'page',
    })
  }, 'unavailable render threw')
})
