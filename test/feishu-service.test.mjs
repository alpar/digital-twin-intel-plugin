import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, statSync, existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import {
  validateAppId,
  validateAppSecret,
  validateWebhook,
  validateChatId,
  validateDomain,
  validateQuietHours,
  maskWebhook,
  createFeishuService,
} from '../lib/feishu/service.js'
import { readFeishuState, writeFeishuState, clearFeishuState, feishuStatePath } from '../lib/feishu/state.js'

const WEBHOOK = 'https://open.feishu.cn/open-apis/bot/v2/hook/abcdef-1234'

function baseConfig(overrides = {}) {
  return {
    feishuWebhook: '',
    feishuAppId: '',
    feishuHomeChatId: '',
    feishuDomain: 'feishu',
    feishuAppSecretRef: 'FEISHU_APP_SECRET',
    pushTimeoutMs: 1000,
    pushRetryCount: 0,
    quietHoursStart: '22:00',
    quietHoursEnd: '08:00',
    ...overrides,
  }
}

function memoryCredentials(initial = {}) {
  const store = new Map(Object.entries(initial))
  return {
    store,
    describe: ref => ({ configured: store.has(ref), writable: true }),
    set: (ref, value) => { store.set(ref, value) },
    unset: ref => { store.delete(ref) },
    resolve: ref => (store.has(ref) ? { value: store.get(ref) } : undefined),
  }
}

function tempRoot() {
  const dir = mkdtempSync(join(tmpdir(), 'dti-feishu-'))
  return { dir, cleanup: () => rmSync(dir, { recursive: true, force: true }) }
}

test('feishu validators follow the documented rules', () => {
  assert.equal(validateAppId('cli_abc123'), undefined)
  assert.match(validateAppId('abc'), /cli_/)
  assert.equal(validateAppSecret('secret123'), undefined)
  assert.match(validateAppSecret('short'), /不完整/)
  assert.match(validateAppSecret('has space'), /空白/)
  assert.equal(validateWebhook(WEBHOOK), undefined)
  assert.match(validateWebhook('https://evil.example.com/hook'), /飞书机器人/)
  assert.equal(validateChatId('oc_abc'), undefined)
  assert.match(validateChatId('chat1'), /oc_/)
  assert.equal(validateDomain('lark'), undefined)
  assert.match(validateDomain('dingtalk'), /feishu 或 lark/)
  assert.equal(validateQuietHours('22:00', '08:00'), undefined)
  assert.match(validateQuietHours('22:00', '22:00'), /不能相同/)
  assert.match(validateQuietHours('25:00', '08:00'), /HH:mm/)
})

test('webhook masking keeps the prefix and hides the token', () => {
  const masked = maskWebhook(WEBHOOK)
  assert.ok(masked.startsWith('https://open.feishu.cn/open-apis/bot/v2/hook/'))
  assert.ok(masked.includes('••••••••'))
  assert.ok(!masked.includes('abcdef'))
  assert.equal(maskWebhook(''), '')
})

test('state file round-trips and is written 0600', () => {
  const { dir, cleanup } = tempRoot()
  try {
    assert.equal(readFeishuState(dir), undefined)
    const file = writeFeishuState(dir, { mode: 'app', appId: 'cli_x', domain: 'feishu', botName: 'Bot', verifiedAt: '2026-01-01T00:00:00Z' })
    assert.equal(file, feishuStatePath(dir))
    assert.equal(statSync(file).mode & 0o777, 0o600)
    assert.deepEqual(readFeishuState(dir), { mode: 'app', appId: 'cli_x', domain: 'feishu', botName: 'Bot', verifiedAt: '2026-01-01T00:00:00Z' })
    assert.equal(clearFeishuState(dir), true)
    assert.equal(clearFeishuState(dir), false)
    assert.equal(readFeishuState(dir), undefined)

    mkdirSync(join(dir, 'state'), { recursive: true })
    writeFileSync(feishuStatePath(dir), '{not json')
    assert.equal(readFeishuState(dir), undefined)
  } finally {
    cleanup()
  }
})

test('webhook connect validates, persists state and reports status', async () => {
  const { dir, cleanup } = tempRoot()
  try {
    let config = baseConfig()
    const service = createFeishuService({
      pipelineRoot: dir,
      getConfig: () => config,
      updateConfig: patch => { config = { ...config, ...patch } },
      credentials: memoryCredentials(),
      now: () => new Date('2026-12-06T00:00:00.000Z'),
    })
    const before = await service.status()
    assert.equal(before.configured, false)
    assert.equal(before.mode, 'app')

    const bad = await service.connect({ mode: 'webhook', webhook: 'https://evil.example.com/hook' })
    assert.equal(bad.ok, false)
    assert.equal(bad.code, 'invalid_webhook')

    const ok = await service.connect({ mode: 'webhook', webhook: WEBHOOK })
    assert.equal(ok.ok, true)
    assert.equal(ok.status.configured, true)
    assert.equal(ok.status.verifiedAt, '2026-12-06T00:00:00.000Z')
    assert.ok(ok.status.webhookMasked.includes('••••••••'))
    assert.equal(config.feishuWebhook, WEBHOOK)
    assert.equal(readFeishuState(dir)?.mode, 'webhook')
  } finally {
    cleanup()
  }
})

test('app connect verifies token and bot before saving the secret', async () => {
  const { dir, cleanup } = tempRoot()
  try {
    let config = baseConfig({ feishuDomain: 'lark' })
    const credentials = memoryCredentials()
    const calls = []
    const fakeFetch = async (url, init) => {
      calls.push(String(url))
      if (String(url).includes('/auth/v3/tenant_access_token/internal')) {
        return { ok: true, status: 200, json: async () => ({ code: 0, tenant_access_token: 'tenant-token', expire: 7200 }) }
      }
      if (String(url).includes('/bot/v3/info')) {
        return { ok: true, status: 200, json: async () => ({ code: 0, bot: { app_name: 'DTI Bot', open_id: 'ou_x' } }) }
      }
      throw new Error('unexpected ' + url)
    }
    const service = createFeishuService({
      pipelineRoot: dir,
      getConfig: () => config,
      updateConfig: patch => { config = { ...config, ...patch } },
      credentials,
      fetchImpl: fakeFetch,
    })

    const bad = await service.connect({ mode: 'app', appId: 'cli_ok', appSecret: 'short', chatId: 'oc_x' })
    assert.equal(bad.ok, false)
    assert.equal(bad.code, 'invalid_app_secret')

    const ok = await service.connect({ mode: 'app', appId: 'cli_ok', appSecret: 'secret123', chatId: 'oc_chat', domain: 'lark' })
    assert.equal(ok.ok, true)
    assert.equal(ok.status.mode, 'app')
    assert.equal(ok.status.botName, 'DTI Bot')
    assert.equal(ok.status.secret.configured, true)
    assert.equal(credentials.store.get('FEISHU_APP_SECRET'), 'secret123')
    assert.ok(calls[0].startsWith('https://open.larksuite.com'))
    assert.equal(readFeishuState(dir)?.botName, 'DTI Bot')
  } finally {
    cleanup()
  }
})

test('test() sends through the active transport and disconnect clears state', async () => {
  const { dir, cleanup } = tempRoot()
  try {
    let config = baseConfig({ feishuWebhook: WEBHOOK })
    const credentials = memoryCredentials()
    let sent = 0
    const fakeFetch = async () => {
      sent += 1
      return { ok: true, status: 200, json: async () => ({ code: 0, msg: 'ok' }) }
    }
    const service = createFeishuService({
      pipelineRoot: dir,
      getConfig: () => config,
      updateConfig: patch => { config = { ...config, ...patch } },
      credentials,
      fetchImpl: fakeFetch,
    })
    writeFeishuState(dir, { mode: 'webhook', domain: 'feishu', verifiedAt: 'old' })
    const result = await service.test()
    assert.equal(result.ok, true)
    assert.equal(result.code, 'sent')
    assert.equal(sent, 1)
    assert.notEqual(readFeishuState(dir)?.verifiedAt, 'old')

    credentials.store.set('FEISHU_APP_SECRET', 'secret123')
    const disconnected = await service.disconnect()
    assert.equal(disconnected.ok, true)
    assert.equal(disconnected.status.configured, false)
    assert.equal(existsSync(feishuStatePath(dir)), false)
    assert.equal(credentials.store.has('FEISHU_APP_SECRET'), false)
    assert.equal(config.feishuWebhook, '')
  } finally {
    cleanup()
  }
})
