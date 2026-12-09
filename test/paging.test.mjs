import test from 'node:test'
import assert from 'node:assert/strict'
import { pageByCursor } from '../lib/plugin-page/server/paging.js'

const id = row => row.id

test('a cursor is stable when a row is inserted at the top', () => {
  // The whole reason for a cursor: offset would repeat `b` after the insert.
  const first = pageByCursor([{ id: 'a' }, { id: 'b' }, { id: 'c' }], { before: '', limit: 2 }, id)
  assert.deepEqual(first.items.map(id), ['a', 'b'])
  assert.equal(first.nextBefore, 'b')
  assert.equal(first.hasMore, true)

  const withNew = [{ id: 'z' }, { id: 'a' }, { id: 'b' }, { id: 'c' }]
  const second = pageByCursor(withNew, { before: first.nextBefore, limit: 2 }, id)
  assert.deepEqual(second.items.map(id), ['c'], 'the page continues after b, not after a shifted offset')
  assert.equal(second.hasMore, false)
})

test('an unknown cursor restarts from the top instead of returning nothing', () => {
  const page = pageByCursor([{ id: 'a' }, { id: 'b' }], { before: 'gone', limit: 1 }, id)
  assert.deepEqual(page.items.map(id), ['a'])
  assert.equal(page.hasMore, true)
})
