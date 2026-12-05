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

test('connection validation enforces the documented rules', async () => {
  const mod = runFactory(loadFactory('config-ui/client.js'))
  const validate = mod.__test__.validateConnection
  assert.equal(validate('webhook', { webhook: 'https://open.feishu.cn/open-apis/bot/v2/hook/abc' }, false), '')
  assert.match(validate('webhook', { webhook: 'https://evil.example.com/x' }, false), /webhook/)
  assert.equal(validate('app', { appId: 'cli_abc123', appSecret: 'secret123', chatId: 'oc_x' }, false), '')
  assert.match(validate('app', { appId: 'bad', appSecret: 'secret123', chatId: 'oc_x' }, false), /App ID/)
  assert.match(validate('app', { appId: 'cli_abc', appSecret: 'short', chatId: 'oc_x' }, false), /至少 8 位/)
  assert.match(validate('app', { appId: 'cli_abc', appSecret: 'secret123', chatId: 'nope' }, false), /oc_/)
  assert.equal(validate('app', { appId: 'cli_abc', appSecret: '', chatId: 'oc_x' }, true), '')
})

test('quiet-hours validation rejects malformed or equal endpoints', async () => {
  const mod = runFactory(loadFactory('config-ui/client.js'))
  const validate = mod.__test__.validateQuietHours
  assert.equal(validate('22:00', '08:00'), '')
  assert.match(validate('25:00', '08:00'), /HH:mm/)
  assert.match(validate('22:00', '22:00'), /不能相同/)
})

test('config card has the four tabs in the new order', async () => {
  const source = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  const order = ["value: 'connect'", "value: 'push'", "value: 'report'", "value: 'quiet'"]
  let cursor = -1
  for (const marker of order) {
    const at = source.indexOf(marker, cursor + 1)
    assert.ok(at > cursor, `tab order drifted at ${marker}`)
    cursor = at
  }
  assert.ok(source.includes('tabConnect'), 'connection tab copy missing')
})

test('connection status card and actions use the page feishu endpoints', async () => {
  const source = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  for (const marker of [
    "feishuApi('/feishu/status')",
    "feishuApi('/feishu/connect'",
    "feishuApi('/feishu/test'",
    "feishuApi('/feishu/disconnect'",
    'dti-conn-card', 'dti-conn-grid', 'dti-dot', 'dti-conn-actions',
    'statusTitle', 'saveTest', 'verifySave', 'disconnect',
  ]) {
    assert.ok(source.includes(marker), `missing connection UI marker: ${marker}`)
  }
})

test('connection copy is bilingual and mentions the secret-only-write rule', async () => {
  const mod = runFactory(loadFactory('config-ui/client.js'))
  const copy = mod.__test__.CONNECT_COPY
  assert.deepEqual(Object.keys(copy).sort(), ['en', 'zh'])
  for (const lang of ['zh', 'en']) {
    for (const key of ['tabConnect', 'statusTitle', 'saveTest', 'verifySave', 'test', 'recheck', 'disconnect']) {
      assert.equal(typeof copy[lang][key], 'string', `${lang}.${key} missing`)
      assert.ok(copy[lang][key].length > 0)
    }
  }
  assert.match(copy.zh.appHint, /只写不回显/)
})
