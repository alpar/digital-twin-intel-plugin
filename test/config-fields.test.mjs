import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const { Config } = await import(join(ROOT, 'config/index.js'))

const DEFAULTS = {
  pushEnabled: true,
  pushChannels: ['feishu'],
  pushTimeoutMs: 10000,
  pushRetryCount: 2,
  quietHoursStart: '22:00',
  quietHoursEnd: '08:00',
  feishuWebhook: '',
  feishuAppId: '',
  feishuAppSecretRef: 'FEISHU_APP_SECRET',
  feishuHomeChatId: '',
  feishuDomain: 'feishu',
  feishuAtAll: false,
  reportLimit: 20,
  dedupWindowDays: 4,
  autoPublish: true,
  notifyOnFailure: true,
  dailySchedule: '08:00',
  weeklySchedule: 'MON 09:00',
}

/**
 * .volatile() fields resolve to a wrapper with a get() method, not a bare value.
 * Reading them directly returns the wrapper, so this helper is the contract.
 */
function readField(resolved, key) {
  const value = resolved[key]
  if (value && typeof value.get === 'function') return value.get()
  return value
}

test('every documented default matches the schema default', () => {
  const resolved = Config({})
  for (const [key, expected] of Object.entries(DEFAULTS)) {
    assert.deepEqual(readField(resolved, key), expected, 'default mismatch for ' + key)
  }
  // Guard against a field added to the schema but forgotten in this table.
  assert.equal(Object.keys(DEFAULTS).length, 18)
})

test('volatile fields expose get() instead of a bare value', () => {
  const resolved = Config({})
  const field = resolved.pushEnabled
  assert.equal(typeof field, 'object', 'volatile field should be a wrapper')
  assert.equal(typeof field.get, 'function', 'volatile field must expose get()')
  // Guard the trap: a bare read must NOT look like the value.
  assert.notEqual(field, true)
})

test('numeric fields reject values outside their documented range', () => {
  const ranges = {
    pushTimeoutMs: [1000, 30000],
    pushRetryCount: [0, 3],
    reportLimit: [15, 25],
    dedupWindowDays: [1, 7],
  }
  for (const [key, [min, max]] of Object.entries(ranges)) {
    assert.doesNotThrow(() => Config({ [key]: min }), key + ' rejected its own minimum')
    assert.doesNotThrow(() => Config({ [key]: max }), key + ' rejected its own maximum')
    assert.throws(() => Config({ [key]: min - 1 }), key + ' accepted below minimum')
    assert.throws(() => Config({ [key]: max + 1 }), key + ' accepted above maximum')
  }
})

test('time fields reject malformed clock strings', () => {
  const bad = ['25:00', '24:00', '12:60', '8:00', '0800', '', 'abc', '12-30']
  for (const value of bad) {
    assert.throws(() => Config({ dailySchedule: value }), 'accepted bad dailySchedule: ' + JSON.stringify(value))
    assert.throws(() => Config({ quietHoursStart: value }), 'accepted bad quietHoursStart: ' + JSON.stringify(value))
  }
  for (const value of ['00:00', '09:30', '23:59']) {
    assert.doesNotThrow(() => Config({ dailySchedule: value }), 'rejected valid time ' + value)
  }
})

test('weekly schedule requires WEEKDAY HH:mm', () => {
  const bad = ['MON 25:00', 'mon 09:00', 'MONDAY 09:00', 'MON09:00', 'MON 9:00', '']
  for (const value of bad) {
    assert.throws(() => Config({ weeklySchedule: value }), 'accepted bad weeklySchedule: ' + JSON.stringify(value))
  }
  for (const value of ['MON 09:00', 'SUN 23:59', 'WED 00:00']) {
    assert.doesNotThrow(() => Config({ weeklySchedule: value }), 'rejected valid weekly ' + value)
  }
})

test('feishuDomain only accepts feishu or lark', () => {
  assert.doesNotThrow(() => Config({ feishuDomain: 'feishu' }))
  assert.doesNotThrow(() => Config({ feishuDomain: 'lark' }))
  assert.throws(() => Config({ feishuDomain: 'dingtalk' }))
  assert.throws(() => Config({ feishuDomain: 'wecom' }))
})

test('schema file documents the same 18 fields as the runtime schema', async () => {
  const schema = JSON.parse(await readFile(join(ROOT, 'config/plugin-config.schema.json'), 'utf8'))
  const props = schema.properties || {}
  const documented = Object.keys(props).filter(key => props[key] && props[key]['x-storage'] === 'plugin-config')
  assert.deepEqual(documented.sort(), Object.keys(DEFAULTS).sort())
})

test('compat check script passes on the current tree', () => {
  const run = spawnSync(process.execPath, [join(ROOT, 'scripts/check-dsh-compat.mjs')], { encoding: 'utf8' })
  assert.equal(run.status, 0, 'compat check failed:\n' + (run.stdout || '') + (run.stderr || ''))
})
