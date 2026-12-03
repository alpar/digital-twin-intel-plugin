import test from 'node:test'
import assert from 'node:assert/strict'
import { ACTIVE, TERMINAL, isActive, isTerminal, outcomeOf, occurrenceKeyOf, scheduleVersionOf, settle } from '../automation/lib/run-status.js'

test('status sets are disjoint and complete', () => {
  assert.deepEqual(ACTIVE, ['queued', 'starting', 'running'])
  assert.ok(TERMINAL.includes('succeeded'))
  assert.ok(TERMINAL.includes('unknown_after_restart'))
  assert.equal(isActive('running'), true)
  assert.equal(isTerminal('running'), false)
  assert.equal(isTerminal('succeeded'), true)
})

test('outcomeOf maps every observed signal to a terminal status', () => {
  assert.equal(outcomeOf({ kind: 'completed', hasTurnBoundary: true }), 'succeeded')
  assert.equal(outcomeOf({ kind: 'error', hasTurnBoundary: true }), 'failed')
  assert.equal(outcomeOf({ kind: 'max-tokens', hasTurnBoundary: true }), 'failed')
  assert.equal(outcomeOf({ kind: 'blocked', hasTurnBoundary: true }), 'blocked_requires_user')
  assert.equal(outcomeOf({ blocked: true, hasTurnBoundary: true }), 'blocked_requires_user')
  assert.equal(outcomeOf({ kind: 'aborted', timeout: true, hasTurnBoundary: true }), 'timed_out')
  assert.equal(outcomeOf({ kind: 'aborted', hasTurnBoundary: true }), 'canceled')
  assert.equal(outcomeOf({ kind: 'interrupted', hasTurnBoundary: true }), 'unknown_after_restart')
})

test('a missing turn boundary is unknown, never a guess', () => {
  assert.equal(outcomeOf({ kind: 'completed' }), 'unknown_after_restart')
  assert.equal(outcomeOf({}), 'unknown_after_restart')
})

test('occurrenceKey is stable and includes all four parts', () => {
  // CapGen order: profileKey:taskId:scheduleVersion:scheduledFor
  const key = occurrenceKeyOf('p_abc', 't1', 'v1', '2026-12-03T08:30:00Z')
  assert.equal(key, 'p_abc:t1:v1:2026-12-03T08:30:00Z')
  assert.equal(key, occurrenceKeyOf('p_abc', 't1', 'v1', '2026-12-03T08:30:00Z'))
})

test('scheduleVersion ignores weekday order and object key order', () => {
  const a = scheduleVersionOf({ cadence: 'weekly', time: '09:00', timeZone: 'Asia/Shanghai', weekdays: [3, 1] })
  const b = scheduleVersionOf({ timeZone: 'Asia/Shanghai', weekdays: [1, 3], time: '09:00', cadence: 'weekly' })
  assert.equal(a, b)
  const c = scheduleVersionOf({ cadence: 'weekly', time: '10:00', timeZone: 'Asia/Shanghai', weekdays: [1, 3] })
  assert.notEqual(a, c)
  assert.match(a, /^[0-9a-f]{8}$/)
})

test('settle keeps the first terminal status and is idempotent', () => {
  assert.equal(settle('running', 'succeeded'), 'succeeded')
  assert.equal(settle('succeeded', 'failed'), 'succeeded', 'late failure cannot downgrade success')
  assert.equal(settle('failed', 'succeeded'), 'failed')
  assert.equal(settle('queued', undefined), 'queued')
  assert.equal(settle('queued', 'running'), 'running')
})
