import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

function loadFactory(file) {
  let captured
  const sandbox = {
    window: { __ModuleLoader__: { load: descriptor => { captured = descriptor } } },
    React: undefined,
    localStorage: { getItem: () => null, setItem: () => {} },
  }
  sandbox.globalThis = sandbox
  vm.runInNewContext(readFileSync(join(ROOT, file), 'utf8'), sandbox, { filename: file })
  return captured
}

const primitives = new Proxy({}, { get: () => () => null })
function runFactory(descriptor) {
  const react = { createElement: () => null, useState: value => [typeof value === 'function' ? value() : value, () => {}], useEffect: () => {} }
  return descriptor.factory(name => (name === 'react' ? react : primitives))
}

test('config card has push and components tabs with the push gate first', async () => {
  const source = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  assert.ok(source.includes("value: 'push'"), 'push tab missing')
  assert.ok(source.includes("value: 'components'"), 'components tab missing')
  assert.equal(source.includes("value: 'report'"), false, 'report tab must be removed')
  assert.ok(source.includes('tabPush'), 'push tab copy missing')
  assert.ok(source.includes('componentsTitle'), 'components tab copy missing')
  assert.equal(source.includes("panel('quiet'"), false, 'quiet hours must not have its own tab')
  assert.ok(source.includes('.ddi-config-panel[hidden]'), 'hidden tab panels must actually hide')
  assert.ok(source.includes('const persist ='), 'every field must auto-save through one path')
  assert.equal(source.includes('h(SettingsForm,'), false, 'no host SettingsForm save button')
  assert.equal(source.includes('ddi-config-save'), false, 'no manual save button')
})

test('the push gate is the first control in the push panel', async () => {
  const source = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  const panel = source.slice(source.indexOf("panel('push'"))
  const gate = panel.indexOf('onTogglePush')
  const chat = panel.indexOf("ct('chatIdLabel')")
  const plugin = panel.indexOf("ct('pluginTitle')")
  assert.ok(gate >= 0, 'push gate missing from push panel')
  assert.ok(chat > gate, 'chat id must sit after the push gate')
  assert.ok(chat < plugin, 'chat id must precede the plugin detection card')
})

test('every field auto-saves without a manual save button', async () => {
  const source = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  assert.ok(source.includes('const persist ='), 'single persist path missing')
  assert.ok(source.includes('onChatIdChange'), 'chat id must auto-save')
  assert.ok(source.includes('onWorkspaceChange'), 'default workspace must auto-save')
  assert.equal(source.includes('onSave: props.save'), false, 'no SettingsForm save action')
  assert.equal(source.includes('h(SettingsForm,'), false, 'no SettingsForm save button')
})

test('connection section detects feishu-im and keeps the chat id', async () => {
  const source = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  assert.ok(source.includes('FEISHU_IM_PACKAGE'), 'must name the feishu-im plugin')
  assert.ok(source.includes('listBundles'), 'must query installed bundles')
  assert.ok(source.includes('plugin-manager/changed'), 'must refresh on plugin install changes')
  assert.ok(source.includes('FEISHU_IM_REPO'), 'must offer an install guide link')
  assert.ok(source.includes('pluginRecheck'), 'must offer a recheck action')
  assert.ok(source.includes('onChatIdChange'), 'chat id must stay editable')
  const panel = source.slice(source.indexOf("panel('push'"))
  for (const removed of ["feishuApi('/feishu/connect'", "feishuApi('/feishu/test'", 'SettingsSecretField', 'ddi-feishu-secret']) {
    assert.equal(panel.includes(removed), false, 'obsolete Feishu config remains in UI: ' + removed)
  }
})

test('removed preference controls are gone from the UI', async () => {
  const source = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  for (const removed of ['quietHoursStart', 'quietHoursEnd', 'reportLimit', 'dedupWindowDays',
    'autoPublish', 'notifyOnFailure', 'dailySchedule', 'weeklySchedule', 'pushTimeoutMs', 'pushRetryCount']) {
    assert.equal(source.includes(removed), false, 'removed preference still in UI: ' + removed)
  }
})

test('connection copy is bilingual', async () => {
  const mod = runFactory(loadFactory('config-ui/client.js'))
  const copy = mod.__test__.CONNECT_COPY
  assert.deepEqual(Object.keys(copy).sort(), ['en', 'zh'])
  for (const lang of ['zh', 'en']) {
    for (const key of ['tabPush', 'chatIdLabel', 'chatIdHint', 'pluginTitle', 'pluginInstalled',
      'pluginMissing', 'pluginInstallDocs', 'pluginRecheck', 'recheckPushOff',
      'recheckSuccess', 'recheckMissing', 'recheckFailed']) {
      assert.equal(typeof copy[lang][key], 'string', `${lang}.${key} missing`)
      assert.ok(copy[lang][key].length > 0)
    }
  }
})

test('push switch auto-saves and the components tab bridges the host rows', async () => {
  const source = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  assert.ok(source.includes("'data-ddi-config-tab': tab"), 'card must expose the active tab for the host-rows rule')
  assert.ok(source.includes("panel('components'"), 'components panel missing')
  assert.ok(source.includes('bundleRowCount'), 'component count reader missing')
  // Every field now shares one debounced path, the push switch included.
  assert.ok(source.includes("scheduleSave('push', { pushEnabled: value }, 1200"), 'push switch must debounce through scheduleSave')
  assert.ok(source.includes('clearTimeout(saveTimers.current[key])'), 'fields debounce through one path')
  // Leaving the panel or hiding the tab must persist, not drop, pending edits.
  assert.ok(source.includes('const flushAll = () =>'), 'a flush path must exist')
  assert.ok(source.includes('React.useEffect(() => () => { flushAll(); }, [])'), 'unmount must flush')
  assert.ok(source.includes("addEventListener('visibilitychange'"), 'hiding the tab must flush')
})
