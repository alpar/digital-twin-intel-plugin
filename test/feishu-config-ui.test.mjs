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
  assert.ok(source.includes('h(SettingsForm,'), 'native SettingsForm must own the single save button')
  assert.equal(source.includes('dti-config-save'), false, 'no second manual save button')
})

test('the push gate is the first control in the push panel', async () => {
  const source = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  const panel = source.slice(source.indexOf("panel('push'"))
  const gate = panel.indexOf('onTogglePush')
  const plugin = panel.indexOf("ct('pluginTitle')")
  const chat = panel.indexOf("stageField('feishuHomeChatId'")
  assert.ok(gate >= 0, 'push gate missing from push panel')
  assert.ok(gate < plugin, 'push gate must precede the plugin detection card')
  assert.ok(chat > plugin, 'chat id stays under the push section')
})

test('preference edits stage into the model for unified save', async () => {
  const source = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  assert.ok(source.includes('defaultValue: value'), 'preference inputs must be uncontrolled')
  assert.ok(source.includes('const stageField ='), 'edits must stage into the model')
  assert.ok(source.includes('const commitField ='), 'blurred fields must be validated')
  assert.ok(source.includes('onSave: props.save'), 'native SettingsForm owns the single save action')
  assert.ok(source.includes("props.edit(key, String(raw))"), 'staging must pass a non-empty string to light dirty')
})

test('connection section detects feishu-im and keeps the chat id', async () => {
  const source = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  assert.ok(source.includes('FEISHU_IM_PACKAGE'), 'must name the feishu-im plugin')
  assert.ok(source.includes('listBundles'), 'must query installed bundles')
  assert.ok(source.includes('plugin-manager/changed'), 'must refresh on plugin install changes')
  assert.ok(source.includes('FEISHU_IM_REPO'), 'must offer an install guide link')
  assert.ok(source.includes('pluginRecheck'), 'must offer a recheck action')
  assert.ok(source.includes("stageField('feishuHomeChatId'"), 'chat id must stay editable')
  const panel = source.slice(source.indexOf("panel('push'"))
  for (const removed of ["feishuApi('/feishu/connect'", "feishuApi('/feishu/test'", 'SettingsSecretField', 'dti-feishu-secret']) {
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
      'pluginMissing', 'pluginInstallDocs', 'pluginRecheck']) {
      assert.equal(typeof copy[lang][key], 'string', `${lang}.${key} missing`)
      assert.ok(copy[lang][key].length > 0)
    }
  }
})

test('push switch auto-saves and the components tab bridges the host rows', async () => {
  const source = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  assert.ok(source.includes("'data-dti-config-tab': tab"), 'card must expose the active tab for the host-rows rule')
  assert.ok(source.includes("panel('components'"), 'components panel missing')
  assert.ok(source.includes('bundleRowCount'), 'component count reader missing')
  assert.ok(source.includes('saveConfig({ pushEnabled: value })'), 'push switch must write through saveConfig')
  assert.ok(source.includes('clearTimeout(pushTimer.current)'), 'push auto-save must debounce')
})
