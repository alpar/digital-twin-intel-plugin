import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { BUNDLED_TEMPLATE_DIR, createPageHandler } from '../plugin-page/index.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

function res() {
  return {
    statusCode: 200,
    headers: {},
    setHeader(key, value) { this.headers[key] = value },
    end(body) { this.body = body },
  }
}

function req(method, url, body) {
  const text = body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body))
  return {
    method,
    url,
    headers: text === undefined ? {} : { 'content-length': String(Buffer.byteLength(text)) },
    on(event, fn) {
      if (text === undefined) return
      if (event === 'data') fn(Buffer.from(text))
      if (event === 'end') fn()
    },
  }
}

async function call(handler, method, url, body) {
  const response = res()
  await handler(req(method, url, body), response)
  return {
    status: response.statusCode,
    headers: response.headers,
    body: response.body === undefined ? undefined : JSON.parse(response.body),
  }
}

function taskRow(id, title) {
  const trigger = { cadence: 'daily', time: '08:00', timeZone: 'Asia/Shanghai' }
  return {
    id,
    origin: 'custom',
    state: 'active',
    category: 'daily',
    custom: {
      title,
      description: '',
      instruction: '生成日报',
      category: 'daily',
      trigger,
      notifications: { inApp: true, onFailure: true, onSuccess: false },
    },
    trigger,
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  }
}

function boardFixture() {
  const dir = mkdtempSync(join(tmpdir(), 'dti-router-'))
  mkdirSync(join(dir, 'reports'), { recursive: true })
  mkdirSync(join(dir, 'runs'), { recursive: true })
  writeFileSync(join(dir, 'reports/2026-12-05-daily.md'), '# 日报\n\n> 2026-12-05 | 共 6 条\n\n正文内容足够长，用于看板卡片摘要。\n')
  writeFileSync(join(dir, 'reports/2026-12-04-daily.md'), '# 昨日日报\n\n> 2026-12-04 | 共 3 条\n\n另一天的正文内容。\n')
  writeFileSync(join(dir, 'runs/runs.jsonl'), [
    JSON.stringify({ runId: 'r1', taskId: 't1', status: 'succeeded', startedAt: '2026-12-05T08:00:00Z', errorCount: 0 }),
    JSON.stringify({ runId: 'r2', taskId: 't1', status: 'failed', startedAt: '2026-12-04T08:00:00Z', errorCount: 2 }),
  ].join('\n') + '\n')
  writeFileSync(join(dir, 'tasks.json'), JSON.stringify({ schemaVersion: 1, tasks: [taskRow('t1', '日报任务')] }))
  return dir
}

test('dispatcher returns 404 for unknown routes and 405 for unsupported methods', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'dti-router-'))
  try {
    const handler = createPageHandler({ pipelineRoot: dir })
    const unknown = await call(handler, 'GET', '/dti-page/nope')
    assert.equal(unknown.status, 404)
    assert.deepEqual(unknown.body, { error: 'not_found', path: '/dti-page/nope' })

    const put = await call(handler, 'PUT', '/dti-page/reports')
    assert.equal(put.status, 405)
    assert.deepEqual(put.body, { error: 'method_not_allowed' })

    // A read route has no POST branch: the legacy contract is 404, not 405.
    const postToRead = await call(handler, 'POST', '/dti-page/reports')
    assert.equal(postToRead.status, 404)

    const getToWrite = await call(handler, 'GET', '/dti-page/task/save')
    assert.equal(getToWrite.status, 404)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('dispatcher refuses an oversized body before buffering it', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'dti-router-'))
  try {
    const handler = createPageHandler({ pipelineRoot: dir })
    let readStarted = false
    const oversized = {
      method: 'POST',
      url: '/dti-page/task/save',
      headers: { 'content-length': String(200 * 1024) },
      on() { readStarted = true },
    }
    const response = res()
    await handler(oversized, response)
    const body = JSON.parse(response.body)
    assert.equal(response.statusCode, 413)
    assert.equal(body.error, 'body_too_large')
    assert.equal(body.reason, 'body_too_large')
    assert.equal(readStarted, false, 'the cap must be enforced from content-length before reading')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('dispatcher maps invalid JSON and domain errors to stable codes', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'dti-router-'))
  try {
    const handler = createPageHandler({ pipelineRoot: dir })
    const badJson = await call(handler, 'POST', '/dti-page/task/create', '{not json')
    assert.equal(badJson.status, 400)
    assert.equal(badJson.body.error, 'invalid_json')

    const missingReport = await call(handler, 'GET', '/dti-page/report?date=1999-01-01')
    assert.equal(missingReport.status, 404)
    assert.equal(missingReport.body.error, 'report_not_found')
    assert.equal(missingReport.body.date, '1999-01-01')

    const noKey = await call(handler, 'GET', '/dti-page/run/detail')
    assert.equal(noKey.status, 400)
    assert.equal(noKey.body.error, 'invalid_request')
    assert.equal(noKey.body.reason, 'key is required')

    const badDate = await call(handler, 'GET', '/dti-page/report/verify?date=12-05')
    assert.equal(badDate.status, 400)
    assert.equal(badDate.body.error, 'invalid_request')

    const missingTask = await call(handler, 'GET', '/dti-page/task/prompt?id=missing')
    assert.equal(missingTask.status, 404)
    assert.equal(missingTask.body.error, 'task_not_found')

    const unknownAction = await call(handler, 'POST', '/dti-page/task/action', { id: 'x', action: 'nonsense' })
    assert.equal(unknownAction.status, 400)
    assert.equal(unknownAction.body.error, 'unknown_action')

    const missingActionId = await call(handler, 'POST', '/dti-page/task/action', { action: 'pause' })
    assert.equal(missingActionId.status, 400)
    assert.equal(missingActionId.body.error, 'invalid_request')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('authorizer fails closed and maps 401/403', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'dti-router-'))
  try {
    const throwing = createPageHandler({ pipelineRoot: dir, authorize: () => { throw new Error('boom') } })
    const unauthorized = await call(throwing, 'GET', '/dti-page/reports')
    assert.equal(unauthorized.status, 401)
    assert.deepEqual(unauthorized.body, { error: 'unauthorized' })

    const forbidding = createPageHandler({ pipelineRoot: dir, authorize: () => 403 })
    const forbidden = await call(forbidding, 'GET', '/dti-page/reports')
    assert.equal(forbidden.status, 403)
    assert.deepEqual(forbidden.body, { error: 'forbidden' })

    const open = createPageHandler({ pipelineRoot: dir })
    const allowed = await call(open, 'GET', '/dti-page/reports')
    assert.equal(allowed.status, 200)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('opening a report hands the rendered .html to the host opener', async () => {
  const dir = boardFixture()
  const opened = []
  try {
    const handler = createPageHandler({ pipelineRoot: dir, openPath: path => { opened.push(path) } })
    const openedRes = await call(handler, 'POST', '/dti-page/report/open', { date: '2026-12-05' })
    assert.equal(openedRes.status, 200)
    assert.equal(openedRes.body.ok, true)
    assert.ok(openedRes.body.path.endsWith('2026-12-05-daily.html'), openedRes.body.path)
    assert.deepEqual(opened, [openedRes.body.path], 'the host opener receives the html path')
    assert.ok(existsSync(openedRes.body.path), 'the rendered html file must exist')
    assert.ok(readFileSync(openedRes.body.path, 'utf8').includes('<html'), 'the opened file is an html document')

    const missing = await call(handler, 'POST', '/dti-page/report/open', { date: '1999-01-01' })
    assert.equal(missing.status, 404)
    assert.equal(missing.body.error, 'report_not_found')

    const wrongMethod = await call(handler, 'GET', '/dti-page/report/open?date=2026-12-05')
    assert.equal(wrongMethod.status, 404)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('/board returns the full home-page aggregate in one response', async () => {
  const dir = boardFixture()
  try {
    const handler = createPageHandler({ pipelineRoot: dir })
    const board = await call(handler, 'GET', '/dti-page/board')
    assert.equal(board.status, 200)
    assert.deepEqual(Object.keys(board.body).sort(), [
      'cards', 'generatedAt', 'health', 'notices', 'ok', 'reports', 'runs', 'summary', 'tasks',
    ])
    assert.equal(board.body.ok, true)
    assert.equal(Number.isNaN(Date.parse(board.body.generatedAt)), false, 'generatedAt must be ISO')

    const summary = await call(handler, 'GET', '/dti-page/summary')
    assert.equal(summary.status, 200)
    const { health, cards, notices, ...summaryCounts } = summary.body
    assert.deepEqual(board.body.summary, summaryCounts, 'board.summary must equal the old /summary counts')
    assert.deepEqual(board.body.health, health, 'board.health must equal /summary health')
    assert.deepEqual(board.body.cards, cards, 'board.cards must equal /summary cards')
    assert.deepEqual(board.body.notices, notices, 'board.notices must equal /summary notices')

    assert.equal(board.body.summary.reportCount, 2)
    assert.equal(board.body.summary.runCount, 2)
    assert.equal(board.body.summary.taskCount, 1)
    assert.equal(board.body.tasks.length, 1)
    assert.equal(board.body.tasks[0].id, 't1')
    assert.equal(board.body.runs.length, 2)
    assert.equal(board.body.reports.length, 2)
    for (const card of board.body.cards) {
      assert.deepEqual(Object.keys(card).sort(), ['bytes', 'date', 'items', 'title'])
    }
    for (const notice of board.body.notices) assert.ok('kind' in notice && 'taskId' in notice)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('/board is empty-safe on a fresh pipeline root', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'dti-router-'))
  try {
    const handler = createPageHandler({ pipelineRoot: dir })
    const board = await call(handler, 'GET', '/dti-page/board')
    assert.equal(board.status, 200)
    assert.equal(board.body.ok, true)
    assert.equal(board.body.summary.reportCount, 0)
    assert.deepEqual(board.body.tasks, [])
    assert.deepEqual(board.body.runs, [])
    assert.deepEqual(board.body.reports, [])
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('feishu status reports an unconfigured view when no service is wired', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'dti-router-'))
  try {
    const handler = createPageHandler({ pipelineRoot: dir })
    const status = await call(handler, 'GET', '/dti-page/feishu/status')
    assert.equal(status.status, 200)
    assert.equal(status.body.configured, false)
    assert.equal(status.body.mode, 'webhook')
    assert.deepEqual(status.body.secret, { configured: false, writable: false })

    for (const [method, url] of [['POST', '/dti-page/feishu/test'], ['POST', '/dti-page/feishu/connect'], ['POST', '/dti-page/feishu/disconnect']]) {
      const response = await call(handler, method, url, {})
      assert.equal(response.status, 503, url + ' must be unavailable without a service')
      assert.deepEqual(response.body, { error: 'feishu_unavailable' })
    }
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('feishu routes delegate to the injected service', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'dti-router-'))
  const calls = []
  const status = {
    mode: 'app', configured: true, verifiedAt: '2026-12-06T00:00:00.000Z', botName: 'DTI Bot',
    domain: 'feishu', webhookMasked: '', secret: { configured: true, writable: true },
  }
  const fake = {
    async status() { calls.push(['status']); return status },
    async connect(input) { calls.push(['connect', input]); return { ok: true, code: 'connected', status } },
    async test() { calls.push(['test']); return { ok: true, code: 'sent', status } },
    async disconnect() { calls.push(['disconnect']); return { ok: true, status } },
  }
  try {
    const handler = createPageHandler({ pipelineRoot: dir, feishuService: fake })
    const got = await call(handler, 'GET', '/dti-page/feishu/status')
    assert.equal(got.status, 200)
    assert.equal(got.body.configured, true)
    assert.equal(got.body.botName, 'DTI Bot')

    const connected = await call(handler, 'POST', '/dti-page/feishu/connect', { mode: 'webhook', webhook: 'https://open.feishu.cn/open-apis/bot/v2/hook/x' })
    assert.equal(connected.status, 200)
    assert.equal(connected.body.ok, true)

    const tested = await call(handler, 'POST', '/dti-page/feishu/test', {})
    assert.equal(tested.status, 200)
    assert.equal(tested.body.code, 'sent')

    const disconnected = await call(handler, 'POST', '/dti-page/feishu/disconnect', {})
    assert.equal(disconnected.status, 200)
    assert.deepEqual(calls.map(callRow => callRow[0]), ['status', 'connect', 'test', 'disconnect'])
    assert.equal(calls[1][1].mode, 'webhook')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('feishu connect and test failures map to a 400 with the service code', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'dti-router-'))
  const fake = {
    async status() { return { mode: 'webhook', configured: false, verifiedAt: '', botName: '', domain: 'feishu', webhookMasked: '', secret: { configured: false, writable: false } } },
    async connect() { return { ok: false, code: 'invalid_webhook', detail: 'bad webhook' } },
    async test() { return { ok: false, code: 'not_configured', detail: '未配置' } },
    async disconnect() { return { ok: true, status: null } },
  }
  try {
    const handler = createPageHandler({ pipelineRoot: dir, feishuService: fake })
    const connect = await call(handler, 'POST', '/dti-page/feishu/connect', {})
    assert.equal(connect.status, 400)
    assert.equal(connect.body.error, 'invalid_webhook')
    assert.equal(connect.body.message, 'bad webhook')

    const testResult = await call(handler, 'POST', '/dti-page/feishu/test', {})
    assert.equal(testResult.status, 400)
    assert.equal(testResult.body.error, 'not_configured')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('the bundled template directory resolves next to the compiled host', () => {
  assert.ok(existsSync(BUNDLED_TEMPLATE_DIR), 'BUNDLED_TEMPLATE_DIR must exist after build: ' + BUNDLED_TEMPLATE_DIR)
  assert.ok(BUNDLED_TEMPLATE_DIR.endsWith(join('lib', 'automation', 'templates')), BUNDLED_TEMPLATE_DIR)
})

test('apply keeps name/apply exports and registers the page prefix', async () => {
  const host = await import('../plugin-page/index.js')
  assert.equal(host.name, 'dti-daily-page')
  assert.equal(host.PANEL_ID, 'dti-daily')
  assert.equal(host.PAGE_ROUTE, '/dti-page')
  assert.equal(typeof host.apply, 'function')

  let registration
  const credentials = {
    describe: () => ({ configured: false, writable: true }),
    set: () => {},
    unset: () => {},
    resolve: () => undefined,
  }
  const ctx = {
    credentials,
    get(name) {
      if (name === 'connection') return undefined
      if (name === 'credentials') return credentials
      return undefined
    },
    inject(deps, fn) {
      assert.deepEqual(deps, ['webServer'])
      fn({
        effect: callback => callback(),
        webServer: { register(options) { registration = options; return options } },
        get: (...args) => ctx.get(...args),
      })
    },
    logger: { info() {} },
  }
  host.apply(ctx, { pipelineRoot: '/tmp/dti-apply-test' })
  assert.equal(registration.kind, 'prefix')
  assert.equal(registration.path, '/dti-page')
  const response = res()
  await registration.handler({ method: 'GET', url: '/dti-page/feishu/status', headers: {} }, response)
  const status = JSON.parse(response.body)
  assert.equal(response.statusCode, 200)
  assert.equal(status.configured, false)
})
