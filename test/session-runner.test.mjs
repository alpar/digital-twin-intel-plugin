import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { runTaskInNewSession } from '../automation/lib/session-runner.js'

function fakeContext(overrides = {}) {
  const calls = { create: [], prompt: [], promptSignals: [], rename: [] }
  const workspace = { id: 'ws-1', title: '投研工作区', path: '/tmp/dti-workspace' }
  const agent = { id: 'session-1', session: { seq: 1 }, whenIdle: async () => {} }
  const services = {
    workspaceRegistry: { list: () => [workspace], get: id => (id === 'ws-1' ? workspace : undefined) },
    sessionController: {
      create: async request => { calls.create.push(request); return { sessionId: 'session-1' } },
      rename: async request => { calls.rename.push(request); return { title: request.title, seq: 1 } },
      resolveAgent: async () => ({ agent }),
      prompt: async (request, signal) => {
        // Mirror the Host Remote implementation: this is the exact first line
        // that produced "Cannot read properties of undefined (reading
        // 'throwIfAborted')" when the runner forgot the second argument.
        signal.throwIfAborted()
        calls.prompt.push(request)
        calls.promptSignals.push(signal)
        return { accepted: true }
      },
    },
    subagents: undefined,
    sessions: undefined,
  }
  return {
    calls,
    ctx: {
      get: key => services[key],
      on: () => () => {},
      ...overrides,
    },
  }
}

test('runTaskInNewSession creates a workspace session and records the layered prompt', async () => {
  const root = mkdtempSync(join(tmpdir(), 'dti-session-run-'))
  try {
    const { calls, ctx } = fakeContext()
    const record = await runTaskInNewSession(ctx, {
      id: 't1', title: '日报', instruction: '只做当日情报', category: 'daily',
      workspace: 'ws-1', workspaceTitle: '投研工作区',
      trigger: { cadence: 'daily', time: '09:00', timeZone: 'Asia/Shanghai' },
      effectiveLimits: { runTimeoutMinutes: 60, idleTimeoutMinutes: 5 },
    }, { runRoot: root, trigger: 'manual', profileName: 'desktop' })
    assert.equal(record.status, 'succeeded')
    assert.equal(record.sessionId, 'session-1')
    assert.equal(calls.create[0].workspaceId, 'ws-1')
    assert.equal(calls.prompt[0].sessionId, 'session-1')
    assert.ok(calls.promptSignals[0] instanceof AbortSignal, 'prompt must receive an AbortSignal as its second argument')
    assert.equal(typeof calls.promptSignals[0].throwIfAborted, 'function')
    assert.match(calls.prompt[0].content[0].text, /【数字孪生情报 · 自动任务】/)
    assert.match(calls.prompt[0].content[0].text, /工作区: "投研工作区"/)
    assert.match(calls.prompt[0].content[0].text, /任务指令（唯一可执行指令）:/)
    const runs = readFileSync(join(root, 'runs.jsonl'), 'utf8').trim().split('\n').map(JSON.parse)
    assert.equal(runs[0].status, 'succeeded')
    assert.equal(runs[0].workspace, 'ws-1')
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('runTaskInNewSession records a failed run when prompt admission fails', async () => {
  const root = mkdtempSync(join(tmpdir(), 'dti-session-fail-'))
  try {
    const { ctx } = fakeContext()
    ctx.get = key => key === 'sessionController'
      ? {
          create: async () => ({ sessionId: 'session-2' }),
          rename: async () => {},
          resolveAgent: async () => ({ agent: { id: 'session-2', session: { seq: 1 }, whenIdle: async () => {} } }),
          prompt: async (request, signal) => {
            assert.ok(signal instanceof AbortSignal, 'the Remote prompt contract requires an AbortSignal')
            assert.equal(typeof signal.throwIfAborted, 'function')
            throw new Error('prompt rejected')
          },
        }
      : key === 'workspaceRegistry' ? { list: () => [{ id: 'ws-1', title: 'W', path: '/tmp/w' }] } : undefined
    const record = await runTaskInNewSession(ctx, {
      id: 't2', title: '失败任务', instruction: 'x', category: 'daily',
      workspace: 'ws-1', trigger: { timeZone: 'Asia/Shanghai' },
    }, { runRoot: root })
    assert.equal(record.status, 'failed')
    assert.match(record.message, /prompt rejected/)
  } finally { rmSync(root, { recursive: true, force: true }) }
})
