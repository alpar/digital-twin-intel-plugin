import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import {
  buildActivationSpec, spawnRole, createLauncher, mapStopReason, resultToStatus,
} from '../automation/lib/subagent-orchestrator.js'
import { roleGuardReasonFor } from '../automation/lib/role-guard.js'
import { runOnce } from '../automation/lib/runner.js'

/**
 * C4 — S3 subagent orchestration.
 *
 * These are behavioural tests, not a smoke check: they bound the exact spec the
 * orchestrator hands to `ctx.subagents.startActivation` (flat rc.5 shape, a
 * ContentBlock prompt, no nested `request`, and — the load-bearing assertion —
 * no preset pointer field), the stop-reason -> runner-status mapping through the
 * `activation.result` close-out, the launcher the runner binds, and the
 * role-guard path that identifies a leaf by its runtime activation name.
 */

const PARENT = { id: 'parent-agent' }
const signalOf = () => new AbortController().signal

function contextWith(startActivation, extra = {}) {
  return { subagents: { startActivation }, provider: 'prov-1', parent: PARENT, signal: signalOf(), ...extra }
}

/* ── spec shape ─────────────────────────────────────────────────────────── */

test('buildActivationSpec emits the flat rc.5 shape with a ContentBlock prompt', () => {
  const signal = signalOf()
  const spec = buildActivationSpec({ id: 'writer', prompt: 'do it' }, { provider: 'prov', parent: PARENT, signal })
  assert.equal(spec.provider, 'prov')
  assert.equal(spec.name, 'writer')
  assert.equal(spec.delivery, 'parent')
  assert.equal(spec.parent, PARENT)
  assert.equal(spec.signal, signal)
  assert.ok(Array.isArray(spec.prompt) && spec.prompt.length === 1)
  assert.deepEqual(spec.prompt[0], { type: 'text', text: 'do it' })
  assert.ok(!('request' in spec), 'rc.5 spec must be flat (no nested request wrapper)')
})

test('spec never carries a preset pointer field', () => {
  const spec = buildActivationSpec({ id: 'analyst' }, { provider: 'p', parent: PARENT, signal: signalOf() })
  assert.ok(!('agentPreset' in spec))
  assert.ok(!('agentPresets' in spec))
  assert.ok(!JSON.stringify(spec).includes('agentPreset'), 'serialized spec must not mention the preset field')
})

test('optional fields pass through and the resolved output path is embedded in the prompt', () => {
  const spec = buildActivationSpec(
    { id: 'writer', output: 'out.txt' },
    {
      provider: 'p', parent: PARENT, signal: signalOf(), cwd: '/tmp/run',
      agentOptions: { model: 'm' }, maxDepth: 3, outputPath: '/tmp/run/out.txt',
    },
  )
  assert.equal(spec.cwd, '/tmp/run')
  assert.deepEqual(spec.agentOptions, { model: 'm' })
  assert.equal(spec.maxDepth, 3)
  assert.match(spec.prompt[0].text, /\/tmp\/run\/out\.txt/)
})

test('invalid context is rejected with INVALID_INPUT before any spawn', () => {
  const cases = [
    [() => buildActivationSpec({}, { provider: 'p', parent: PARENT, signal: signalOf() }), 'missing role.id'],
    [() => buildActivationSpec({ id: 'a' }, { parent: PARENT, signal: signalOf() }), 'missing provider'],
    [() => buildActivationSpec({ id: 'a' }, { provider: 'p', signal: signalOf() }), 'missing parent'],
    [() => buildActivationSpec({ id: 'a' }, { provider: 'p', parent: PARENT }), 'missing signal'],
  ]
  for (const [fn, label] of cases) {
    let caught = null
    try { fn() } catch (error) { caught = error }
    assert.ok(caught, 'expected a throw for ' + label)
    assert.equal(caught.code, 'INVALID_INPUT', label)
  }
})

/* ── spawn + close-out ──────────────────────────────────────────────────── */

test('spawnRole calls startActivation with the flat spec and no preset field, then closes out', async () => {
  const signal = signalOf()
  let captured = null
  const startActivation = async (spec) => {
    captured = spec
    return { name: 'lead/writer', childId: 'child-1', result: Promise.resolve({ stopReason: 'completed', output: [] }) }
  }
  const result = await spawnRole({ id: 'writer', prompt: 'write' }, contextWith(startActivation, { signal }))
  assert.ok(captured, 'startActivation must be called')
  assert.equal(captured.provider, 'prov-1')
  assert.equal(captured.name, 'writer')
  assert.equal(captured.delivery, 'parent')
  assert.deepEqual(captured.prompt, [{ type: 'text', text: 'write' }])
  assert.ok(!('agentPreset' in captured))
  assert.ok(!('request' in captured))
  assert.equal(result.status, 'succeeded')
  assert.equal(result.name, 'lead/writer')
  assert.equal(result.childId, 'child-1')
})

test('stop reasons map onto the runner status vocabulary with a message on non-success', async () => {
  const expectations = [
    ['completed', 'succeeded'],
    ['error', 'failed'],
    ['aborted', 'failed'],
    ['max-tokens', 'failed'],
    ['refusal', 'blocked_requires_user'],
  ]
  for (const [stopReason, status] of expectations) {
    const startActivation = async () => ({
      name: 'x', childId: 'c', result: Promise.resolve({ stopReason, diagnostic: 'why-' + stopReason }),
    })
    const result = await spawnRole({ id: 'r' }, contextWith(startActivation))
    assert.equal(result.status, status, 'stopReason ' + stopReason)
    if (status !== 'succeeded') {
      assert.ok(typeof result.message === 'string' && result.message.length > 0, stopReason + ' must carry a message')
    }
  }
})

test('resultToStatus / mapStopReason treat unknown reasons as failed', () => {
  assert.equal(mapStopReason('completed'), 'succeeded')
  assert.equal(mapStopReason('refusal'), 'blocked_requires_user')
  assert.equal(mapStopReason('weird'), 'failed')
  assert.equal(mapStopReason(undefined), 'failed')
  assert.equal(resultToStatus({ stopReason: 'completed' }).status, 'succeeded')
  assert.equal(resultToStatus({ stopReason: 'error', diagnostic: 'boom' }).message, 'boom')
})

test('spawnRole refuses without a subagent service', async () => {
  let caught = null
  try { await spawnRole({ id: 'r' }, { provider: 'p', parent: PARENT, signal: signalOf() }) } catch (error) { caught = error }
  assert.ok(caught)
  assert.equal(caught.code, 'NOT_CONFIGURED')
})

test('a throwing startActivation propagates from spawnRole', async () => {
  const startActivation = async () => { throw new Error('provider down') }
  let caught = null
  try { await spawnRole({ id: 'r' }, contextWith(startActivation)) } catch (error) { caught = error }
  assert.ok(caught)
  assert.match(caught.message, /provider down/)
})

test('createLauncher turns a spawn failure into a failed role result and never throws', async () => {
  const launcher = createLauncher(contextWith(async () => { throw new Error('nope') }))
  const result = await launcher({ role: { id: 'r' }, instruction: 'x', outputPath: '/tmp/x' })
  assert.equal(result.status, 'failed')
  assert.match(result.message, /nope/)
})

/* ── integration with the runner (real runOnce) ─────────────────────────── */

const TMP_BASE = join(process.cwd(), '.tmp', 'subagent-orchestrator-tests')
function freshRoot(name) {
  const root = join(TMP_BASE, name)
  rmSync(root, { force: true, recursive: true })
  mkdirSync(root, { recursive: true })
  return root
}

test('createLauncher + runOnce: a completed leaf writes its artifact and the run succeeds', async () => {
  const root = freshRoot('integration-success')
  const startActivation = async (spec) => {
    const match = /写入这个文件：(.+)$/m.exec(spec.prompt[0].text)
    if (match) {
      const target = match[1].trim()
      mkdirSync(dirname(target), { recursive: true })
      writeFileSync(target, 'report\n')
    }
    return { name: 'lead/writer', childId: 'c1', result: Promise.resolve({ stopReason: 'completed' }) }
  }
  const launcher = createLauncher(contextWith(startActivation))
  const record = await runOnce(
    { taskId: 't-orch', instruction: '写一份报告', roles: [{ id: 'writer', output: 'report.txt' }] },
    { runsRoot: root, launcher },
  )
  assert.equal(record.status, 'succeeded')
  assert.equal(record.roles[0].outputOk, true)
  assert.ok(existsSync(join(root, record.runId, 'report.txt')))
})

test('createLauncher + runOnce: an errored leaf marks the run failed with its diagnostic', async () => {
  const root = freshRoot('integration-failure')
  const launcher = createLauncher(contextWith(async () => ({
    name: 'x', childId: 'c', result: Promise.resolve({ stopReason: 'error', diagnostic: 'boom' }),
  })))
  const record = await runOnce({ taskId: 't-fail', instruction: 'x', roles: [{ id: 'r' }] }, { runsRoot: root, launcher })
  assert.equal(record.status, 'failed')
  assert.equal(record.roles[0].message, 'boom')
})

/* ── role-guard activation-name identity (S3 identity change seam) ───────── */

test('role-guard denies a leaf identified only by its activation name', () => {
  const ctx = {
    get: (key) => {
      if (key === 'agentPresets') return { composedPreset: () => 'digital-twin-intel' } // inherited parent preset
      if (key === 'subagents') return { namesOf: () => ({ self: 'lead/dti-collector-cn', parent: 'lead' }) }
      return undefined
    },
  }
  const reason = roleGuardReasonFor(ctx)
  const write = reason({ name: 'write', agent: { ctx: {} } })
  assert.ok(typeof write === 'string' && write.includes('dti-collector-cn'), 'activation-named leaf must be denied workspace write')
  const sibling = reason({ name: 'interrupt_agent', agent: { ctx: {} } })
  assert.ok(typeof sibling === 'string' && sibling.includes('dti-collector-cn'))
})

test('role-guard lets the root (self = lead) keep its tools', () => {
  const ctx = {
    get: (key) => {
      if (key === 'agentPresets') return { composedPreset: () => 'digital-twin-intel' }
      if (key === 'subagents') return { namesOf: () => ({ self: 'lead' }) }
      return undefined
    },
  }
  assert.equal(roleGuardReasonFor(ctx)({ name: 'write', agent: { ctx: {} } }), undefined)
})
