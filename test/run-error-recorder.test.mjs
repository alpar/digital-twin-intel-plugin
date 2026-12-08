import test from 'node:test'
import assert from 'node:assert/strict'
import { classifyFailure, failureFromEvent } from '../preset/dsh-dti-intel/run-error-recorder.js'

test('classifyFailure recognises command and network failures returned as success', () => {
  assert.equal(classifyFailure('cat: x: No such file or directory').code, 'PATH_NOT_FOUND')
  assert.equal(classifyFailure('boom\n[exit code: 1]').code, 'COMMAND_FAILED')
  assert.equal(classifyFailure('Error: SSRF blocked: a.b').code, 'SSRF_BLOCKED')
  assert.equal(classifyFailure('tool call timed out after 30000ms').code, 'TOOL_TIMEOUT')
  assert.equal(classifyFailure('fetch failed').code, 'NETWORK_ERROR')
  assert.equal(classifyFailure('=== https://x HTTP:404').code, 'HTTP_ERROR')
  assert.equal(classifyFailure('all good, 12 items'), undefined)
})

test('failureFromEvent flags both isError and inferred failures', () => {
  const flagged = failureFromEvent({ type: 'tool/result', data: { message: { isError: true, toolCallId: 'c1', content: [{ type: 'text', text: 'boom' }] }, error: { code: 'X' } } })
  assert.equal(flagged.code, 'X')
  assert.equal(flagged.callId, 'c1')
  const inferred = failureFromEvent({ type: 'tool/result', data: { message: { isError: false, toolCallId: 'c2', content: [{ type: 'text', text: '[exit code: 2]' }] } } })
  assert.equal(inferred.code, 'COMMAND_FAILED')
  assert.equal(inferred.severity, 'error')
  assert.equal(failureFromEvent({ type: 'tool/result', data: { message: { isError: false, content: [{ type: 'text', text: 'fine' }] } } }), undefined)
})
