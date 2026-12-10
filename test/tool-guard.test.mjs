import test from 'node:test'
import assert from 'node:assert/strict'
import { apply } from '../preset/dsh-dti-intel/tool-guard.js'
import { tmpdir as _tmp } from 'node:os'
import { join as _join } from 'node:path'
process.env.DTI_STORAGE_DIR = _join(_tmp(), 'dti-test-storages-' + process.pid)

test('DTI subagent tool guard denies CodeBuddy and team tools but keeps role tools', () => {
  const calls = []
  const ctx = {
    tools: {
      schemas: () => [
        { name: 'codebuddy_ask' },
        { name: 'dsh_team_create' },
        { name: 'dsh_team_spawn' },
        { name: 'motion_render' },
        { name: 'read' },
        { name: 'write' },
        { name: 'bash' },
        { name: 'skill' },
        { name: 'send_message' },
      ],
      restrict: filter => { calls.push(filter); return () => {} },
    },
    effect: fn => { fn(); return () => {} },
  }
  apply(ctx)
  assert.equal(calls.length, 1)
  assert.deepEqual(calls[0].deny.sort(), ['codebuddy_ask', 'dsh_team_create', 'dsh_team_spawn', 'motion_render'])
  assert.ok(!calls[0].deny.includes('bash'))
})

test('DTI subagent tool guard is inert without a tool service', () => {
  assert.doesNotThrow(() => apply({}))
})
