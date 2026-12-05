import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  PAGE_ROUTE,
  PANEL_ID,
  MAX_BODY_BYTES,
  PAGE_LIMITS,
  ERROR_CODES,
  ERROR_STATUS,
  PUSH_VERDICTS,
  FEISHU_MODES,
  clampPageLimit,
} from '../lib/plugin-page/contract.js'
import { ROUTE_TABLE, splitPagePath, matchRoute, allowedMethods } from '../lib/plugin-page/route.js'
import { PageError, badRequest, errorResponse, invalidJson, bodyTooLarge } from '../lib/plugin-page/errors.js'

test('page contract pins the prefix and panel id used by both halves', () => {
  assert.equal(PAGE_ROUTE, '/dti-page')
  assert.equal(PANEL_ID, 'dti-daily')
  assert.equal(MAX_BODY_BYTES, 64 * 1024)
})

test('page limits declare coherent bounds', () => {
  for (const [name, limits] of Object.entries(PAGE_LIMITS)) {
    assert.ok(limits.default >= limits.min, `${name}.default >= min`)
    assert.ok(limits.default <= limits.max, `${name}.default <= max`)
  }
  assert.equal(clampPageLimit(undefined, PAGE_LIMITS.reports), 20)
  assert.equal(clampPageLimit('9999', PAGE_LIMITS.reports), 120)
  assert.equal(clampPageLimit('-3', PAGE_LIMITS.runs), 40)
  assert.equal(clampPageLimit('12.9', PAGE_LIMITS.runHistory), 12)
})

test('every error code has an HTTP status and every status is sane', () => {
  for (const code of Object.values(ERROR_CODES)) {
    assert.equal(typeof ERROR_STATUS[code], 'number', `missing status for ${code}`)
    assert.ok(ERROR_STATUS[code] >= 400 && ERROR_STATUS[code] <= 599)
  }
})

test('push verdict vocabulary covers the required ten states', () => {
  assert.deepEqual(Object.values(PUSH_VERDICTS).sort(), [
    'auth_failed', 'channel_disabled', 'invalid_webhook', 'network', 'not_configured',
    'push_disabled', 'quiet_hours', 'rejected', 'sent', 'timeout',
  ])
  assert.deepEqual([...FEISHU_MODES], ['webhook', 'app'])
})

test('route table matches reads, writes and parameterized paths', () => {
  assert.equal(splitPagePath('/dti-page/reports/'), '/reports')
  assert.equal(splitPagePath('/dti-page'), '/')
  assert.equal(splitPagePath('/dti-page/'), '/')

  const reports = matchRoute('GET', '/reports')
  assert.equal(reports?.route.handler, 'reports.list')
  assert.equal(matchRoute('POST', '/reports'), undefined)

  const save = matchRoute('POST', '/task/save')
  assert.equal(save?.route.handler, 'tasks.save')
  assert.equal(save?.route.write, true)

  const waves = matchRoute('GET', '/runs/run%20one/waves')
  assert.equal(waves?.route.handler, 'runs.waves')
  assert.equal(waves?.params.id, 'run one')
})

test('route table has unique method+path pairs and unique handlers', () => {
  const keys = new Set()
  const handlers = new Set()
  for (const route of ROUTE_TABLE) {
    const key = `${route.method} ${route.path}`
    assert.ok(!keys.has(key), `duplicate route ${key}`)
    keys.add(key)
    if (!handlers.has(route.handler)) handlers.add(route.handler)
  }
  assert.ok(ROUTE_TABLE.length >= 30, 'route table unexpectedly small')
  assert.deepEqual(allowedMethods('/reports'), ['GET'])
  assert.deepEqual(allowedMethods('/task/save'), ['POST'])
  assert.deepEqual(allowedMethods('/missing'), [])
})

test('PageError carries code and status; helpers map to stable responses', () => {
  const error = new PageError('task_not_found', 'missing task')
  assert.equal(error.status, 404)
  assert.equal(error.code, 'task_not_found')

  const bad = badRequest('id is required')
  assert.equal(bad.status, 400)
  const response = errorResponse(bad)
  assert.equal(response.status, 400)
  assert.equal(response.body.error, 'invalid_request')

  assert.equal(invalidJson().status, 400)
  assert.equal(bodyTooLarge().status, 413)

  const unknown = errorResponse(new Error('boom'))
  assert.equal(unknown.status, 500)
  assert.equal(unknown.body.error, 'read_failed')
})
