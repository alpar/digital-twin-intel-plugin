import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { stats, normalizeTitle, normalizeUrl } from '../automation/lib/dedup.js'
import { NOTIFICATION_DEFAULTS } from '../automation/lib/task-model.js'

const tmp = name => {
  const dir = join('/tmp', 'dti-' + name + '-' + Date.now())
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })
  return dir
}

test('dedup recognises a title across punctuation and tracking params', () => {
  assert.equal(normalizeTitle('数字孪生，进入量产。'), normalizeTitle('数字孪生进入量产'))
  assert.equal(normalizeUrl('https://a.com/x?utm=1#f'), normalizeUrl('https://a.com/x'))
})

test('stats reports an empty store before anything is recorded', () => {
  const dir = tmp('dedup-stats')
  try { assert.equal(stats(dir).total, 0) } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('the feishu switch is on by default and holds no credential', () => {
  assert.equal(NOTIFICATION_DEFAULTS.feishu, true)
  // The record carries booleans only; a URL here would mean the secret leaked
  // into every task copy.
  for (const value of Object.values(NOTIFICATION_DEFAULTS)) assert.equal(typeof value, 'boolean')
})

