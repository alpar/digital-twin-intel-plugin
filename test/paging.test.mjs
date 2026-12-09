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

test('an unknown cursor returns the first page but flags it as invalid', () => {
  const page = pageByCursor([{ id: 'a' }, { id: 'b' }], { before: 'gone', limit: 1 }, id)
  // The rows are page one, not a continuation. A caller that appends them to
  // what it already holds duplicates a whole page, so the flag must be set.
  assert.deepEqual(page.items.map(id), ['a'])
  assert.equal(page.hasMore, true)
  assert.equal(page.invalidCursor, true)
  assert.equal(pageByCursor([{ id: 'a' }], { before: '', limit: 1 }, id).invalidCursor, false)
  assert.equal(pageByCursor([{ id: 'a' }], { before: 'a', limit: 1 }, id).invalidCursor, false)
})
