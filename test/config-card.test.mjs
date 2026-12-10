import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

test('config card entry, package key and slot stay aligned', async () => {
  const client = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  const config = await readFile(join(ROOT, 'src/config/fields.ts'), 'utf8')
  const patch = await readFile(join(ROOT, 'cordis.patch.yml'), 'utf8')
  assert.match(client, /const\s+ENTRY_ID\s*=\s*'dti-config'/)
  assert.match(client, /const\s+BUNDLE_NAME\s*=\s*'@alpar\/dsh-dti-intel'/)
  assert.match(client, /name:\s*'plugins\.bundle\.config'/)
  const code = config
    .split('\n')
    .filter(line => !line.trim().startsWith('*') && !line.trim().startsWith('//'))
    .join('\n')
  const fields = (code.match(/^\s{2}\w+: z\./gm) || []).length
  const volatile = (code.match(/\.volatile\(\)/g) || []).length
  assert.equal(volatile, fields, 'every Config field needs .volatile()')
  assert.equal(volatile, 8)
  assert.ok(patch.includes('id: dti-config'))
  assert.ok(patch.includes('id: dti-config-ui'))
})

test('every config field stays registered so the settings panel is not empty', async () => {
  const client = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  const built = await readFile(join(ROOT, 'config-ui/client.js'), 'utf8')
  const block = client.slice(client.indexOf('const configFields'), client.indexOf('const projection ='))
  const names = ['pushEnabled', 'feishuHomeChatId', 'defaultWorkspace', 'runTimeoutMinutes',
    'idleTimeoutMinutes', 'maxSteps', 'maxToolCalls', 'inAppNotify']
  for (const name of names) {
    assert.ok(block.includes("'" + name + "'"), name + ' missing from model registration')
  }
  assert.equal(names.length, 8)
  assert.ok(block.includes('configFields'), 'configFields must feed the model')
  for (const name of names) {
    assert.ok(built.includes(name), 'bundle lost config field registration: ' + name)
  }
})

test('removed preference fields are not editable anywhere', async () => {
  const client = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  for (const removed of ['pushTimeoutMs', 'pushRetryCount', 'quietHoursStart', 'quietHoursEnd',
    'reportLimit', 'dedupWindowDays', 'autoPublish', 'notifyOnFailure', 'dailySchedule', 'weeklySchedule']) {
    assert.equal(client.includes("'" + removed + "'"), false, 'removed field still staged in UI: ' + removed)
  }
})
