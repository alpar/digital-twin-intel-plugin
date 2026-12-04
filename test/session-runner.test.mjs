import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { runTaskInNewSession } from '../automation/lib/session-runner.js'

function fakeContext(overrides = {}) {
  const calls = { create: [], prompt: [], promptSignals: [], rename: [] }
  const workspace = { id: 'ws-1', title: '投研工作区', path: '/tmp/dti-workspace' }
  const completed = [{ type: 'turn/end', data: { turn: 1, reason: { kind: 'completed' } } }]
  const agent = {
    id: 'session-1',
    session: { seq: 1, snapshotEvents: () => completed },
    whenIdle: async () => {},
  }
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
    assert.match(calls.rename[0].title, /^\d{2}-\d{2} 日报 [0-9a-f]{8}$/, 'session title is MM-DD task hash8')
    assert.equal(calls.prompt[0].sessionId, 'session-1')
    assert.ok(calls.promptSignals[0] instanceof AbortSignal, 'prompt must receive an AbortSignal as its second argument')
    assert.equal(typeof calls.promptSignals[0].throwIfAborted, 'function')
    assert.match(calls.prompt[0].content[0].text, /【数字孪生情报 · 自动任务】/)
    assert.match(calls.prompt[0].content[0].text, /工作区: "投研工作区"/)
    assert.match(calls.prompt[0].content[0].text, /任务指令（唯一可执行指令）:/)
    const runs = readFileSync(join(root, 'runs.jsonl'), 'utf8').trim().split('\n').map(JSON.parse)
    assert.equal(runs[0].status, 'running', 'the live row is published before the prompt')
    assert.equal(runs[runs.length - 1].status, 'succeeded')
    assert.equal(runs[runs.length - 1].workspace, 'ws-1')
    const schedulerState = JSON.parse(readFileSync(join(root, 'scheduler.json'), 'utf8'))
    assert.ok(schedulerState.lastFiredAt.t1, 'a manual run must advance the scheduler occurrence clock')
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('runTaskInNewSession settles a user-cancelled turn as canceled, never succeeded', async () => {
  const root = mkdtempSync(join(tmpdir(), 'dti-session-cancel-'))
  try {
    const { ctx } = fakeContext()
    const aborted = [{ type: 'turn/end', data: { turn: 1, reason: { kind: 'aborted', reason: { kind: 'user' } } } }]
    ctx.get = key => key === 'sessionController'
      ? {
          create: async () => ({ sessionId: 'session-cancel' }),
          rename: async () => {},
          resolveAgent: async () => ({ agent: {
            id: 'session-cancel',
            session: { seq: 1, snapshotEvents: () => aborted },
            whenIdle: async () => {},
          } }),
          prompt: async (_request, signal) => { signal.throwIfAborted(); return { accepted: true } },
        }
      : key === 'workspaceRegistry' ? { list: () => [{ id: 'ws-1', title: 'W', path: '/tmp/w' }] } : undefined
    const record = await runTaskInNewSession(ctx, {
      id: 't-cancel', title: '取消任务', instruction: 'x', category: 'daily',
      workspace: 'ws-1', trigger: { timeZone: 'Asia/Shanghai' },
    }, { runRoot: root, trigger: 'manual' })
    assert.equal(record.status, 'canceled')
    assert.match(record.message, /运行已取消/)
    assert.equal(record.errorCount, 0)
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('runTaskInNewSession rejects a second run of the same task while one is live', async () => {
  const root = mkdtempSync(join(tmpdir(), 'dti-session-singleflight-'))
  try {
    let release
    const gate = new Promise(resolve => { release = resolve })
    const { ctx } = fakeContext()
    ctx.get = key => key === 'sessionController'
      ? {
          create: async () => ({ sessionId: 'session-busy' }),
          rename: async () => {},
          resolveAgent: async () => ({ agent: {
            id: 'session-busy',
            session: { seq: 1, snapshotEvents: () => [{ type: 'turn/end', data: { reason: { kind: 'completed' } } }] },
            whenIdle: async () => { await gate },
          } }),
          prompt: async (_request, signal) => { signal.throwIfAborted(); return { accepted: true } },
        }
      : key === 'workspaceRegistry' ? { list: () => [{ id: 'ws-1', title: 'W', path: '/tmp/w' }] } : undefined
    const task = { id: 't-busy', title: '占用任务', instruction: 'x', category: 'daily', workspace: 'ws-1', trigger: { timeZone: 'Asia/Shanghai' } }
    const first = runTaskInNewSession(ctx, task, { runRoot: root, trigger: 'manual' })
    await new Promise(resolve => setTimeout(resolve, 10))
    await assert.rejects(
      () => runTaskInNewSession(ctx, task, { runRoot: root, trigger: 'scheduled' }),
      /task is already running: t-busy/,
    )
    release()
    const record = await first
    assert.equal(record.status, 'succeeded')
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
          resolveAgent: async () => ({ agent: {
            id: 'session-2',
            session: { seq: 1, snapshotEvents: () => [{ type: 'turn/end', data: { reason: { kind: 'completed' } } }] },
            whenIdle: async () => {},
          } }),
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


test('registers an outside pipeline root as the run workspace so no escalation is needed', async () => {
  const root = mkdtempSync(join(tmpdir(), 'dti-session-root-'))
  const pipelineRoot = join(root, 'pipeline')
  mkdirSync(pipelineRoot, { recursive: true })
  try {
    const selected = { id: 'ws-user', title: '用户工作区', path: join(root, 'user-workspace') }
    const pipeline = { id: 'ws-pipeline', title: '数字孪生情报管线', path: pipelineRoot }
    const calls = { create: [] }
    const agent = { id: 'session-p', session: { seq: 1, snapshotEvents: () => [{ type: 'turn/end', data: { reason: { kind: 'completed' } } }] }, whenIdle: async () => {} }
    const ctx = {
      get: key => key === 'workspaceRegistry'
        ? { list: () => [selected], get: () => selected, create: async (path, title) => ({ ...pipeline, path, title }) }
        : key === 'sessionController'
          ? {
              create: async request => { calls.create.push(request); return { sessionId: 'session-p' } },
              rename: async () => {},
              resolveAgent: async () => ({ agent }),
              prompt: async (_request, signal) => { signal.throwIfAborted(); return { accepted: true } },
            }
          : undefined,
      on: () => () => {},
    }
    const record = await runTaskInNewSession(ctx, {
      id: 't-pipeline', title: '管线任务', instruction: 'x', category: 'daily',
      workspace: 'ws-user', trigger: { timeZone: 'Asia/Shanghai' },
    }, { runRoot: join(pipelineRoot, 'runs'), pipelineRoot, trigger: 'manual' })
    assert.equal(record.status, 'succeeded')
    assert.equal(calls.create[0].workspaceId, 'ws-pipeline')
    assert.equal(record.workspace, 'ws-pipeline')
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('uses the current title when the selected workspace was renamed', async () => {
  const { calls, ctx } = fakeContext({
    get: key => key === 'workspaceRegistry'
      ? {
          list: () => [{ id: 'ws-1', title: '改名后的投研区', path: '/tmp/dti-workspace' }],
          get: id => (id === 'ws-1' ? { id: 'ws-1', title: '改名后的投研区', path: '/tmp/dti-workspace' } : undefined),
        }
      : key === 'sessionController'
        ? {
            create: async request => { calls.create.push(request); return { sessionId: 'session-1' } },
            rename: async () => {},
            resolveAgent: async () => ({ agent: { id: 'session-1', session: { seq: 1, snapshotEvents: () => [{ type: 'turn/end', data: { reason: { kind: 'completed' } } }] }, whenIdle: async () => {} } }),
            prompt: async (_request, signal) => { signal.throwIfAborted(); return { accepted: true } },
          }
        : undefined,
  })
  const root = mkdtempSync(join(tmpdir(), 'dti-renamed-ws-'))
  try {
    const record = await runTaskInNewSession(ctx, {
      id: 't-renamed', title: '改名任务', instruction: 'x', category: 'daily',
      workspace: 'ws-1', workspaceTitle: '旧名字', trigger: { timeZone: 'Asia/Shanghai' },
    }, { runRoot: root, trigger: 'manual' })
    assert.equal(record.status, 'succeeded')
    assert.equal(calls.create[0].workspaceId, 'ws-1')
    assert.equal(record.workspaceTitle, '改名后的投研区')
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('reuses a renamed pipeline workspace by path instead of creating another', async () => {
  const root = mkdtempSync(join(tmpdir(), 'dti-renamed-pipeline-'))
  const pipelineRoot = join(root, 'pipeline')
  mkdirSync(pipelineRoot, { recursive: true })
  try {
    const selected = { id: 'ws-user', title: '用户工作区', path: join(root, 'user-workspace') }
    const pipeline = { id: 'ws-pipeline', title: '改名后的管线', path: pipelineRoot }
    const calls = { create: [], resolve: [] }
    const agent = { id: 'session-p', session: { seq: 1, snapshotEvents: () => [{ type: 'turn/end', data: { reason: { kind: 'completed' } } }] }, whenIdle: async () => {} }
    const ctx = {
      get: key => key === 'workspaceRegistry'
        ? {
            list: () => [selected],
            get: () => selected,
            resolveByPath: async path => { calls.resolve.push(path); return path === pipelineRoot ? pipeline : undefined },
            create: async () => { throw new Error('must not create a renamed pipeline workspace') },
          }
        : key === 'sessionController'
          ? {
              create: async request => { calls.create.push(request); return { sessionId: 'session-p' } },
              rename: async () => {},
              resolveAgent: async () => ({ agent }),
              prompt: async (_request, signal) => { signal.throwIfAborted(); return { accepted: true } },
            }
          : undefined,
      on: () => () => {},
    }
    const record = await runTaskInNewSession(ctx, {
      id: 't-renamed-pipeline', title: '管线任务', instruction: 'x', category: 'daily',
      workspace: 'ws-user', trigger: { timeZone: 'Asia/Shanghai' },
    }, { runRoot: join(pipelineRoot, 'runs'), pipelineRoot, trigger: 'manual' })
    assert.equal(record.status, 'succeeded')
    assert.deepEqual(calls.resolve, [pipelineRoot])
    assert.equal(calls.create[0].workspaceId, 'ws-pipeline')
    assert.equal(record.workspaceTitle, '改名后的管线')
  } finally { rmSync(root, { recursive: true, force: true }) }
})
