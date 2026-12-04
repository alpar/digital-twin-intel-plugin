import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { runOnce, createRunner } from '../automation/lib/runner.js'

/**
 * C3: the three runner paths (success / failure / timeout) plus the guards
 * the dev plan §7 demands (no silent subagent failure: a declared output must
 * exist). All artifacts land in gitignored .tmp roots; the production default
 * (pipeline-root runs/) is never touched here.
 */

const TMP_BASE = join(process.cwd(), '.tmp', 'runner-tests')

function freshRoot(name) {
  const root = join(TMP_BASE, name)
  rmSync(root, { force: true, recursive: true })
  mkdirSync(root, { recursive: true })
  return root
}

const readLines = (root) =>
  readFileSync(join(root, 'runs.jsonl'), 'utf8').split('\n').filter((line) => line.trim()).map((line) => JSON.parse(line))

const writeOut = (outputPath, text) => { mkdirSync(join(outputPath, '..'), { recursive: true }); writeFileSync(outputPath, text) }

const baseTask = {
  taskId: 't1',
  instruction: '写一句话到 out.txt',
  title: '[DTI] 测试任务',
  roles: [{ id: 'writer', wave: 1, output: 'out.txt' }],
}

/* ── success path ───────────────────────────────────────────────────────── */

test('success: single role writes its artifact and the run is recorded', async () => {
  const root = freshRoot('success-single')
  const record = await runOnce(baseTask, {
    runsRoot: root,
    launcher: async ({ outputPath }) => {
      writeOut(outputPath, 'hello dti\n')
      return { status: 'succeeded' }
    },
  })
  assert.equal(record.status, 'succeeded')
  assert.equal(record.waves.length, 1)
  assert.equal(record.waves[0].status, 'succeeded')
  assert.deepEqual(record.waves[0].roles, ['writer'])
  assert.equal(record.roles[0].outputOk, true)
  assert.ok(existsSync(join(root, record.runId, 'out.txt')))

  const lines = readLines(root)
  assert.equal(lines.length, 1)
  assert.equal(lines[0].runId, record.runId)
  assert.equal(lines[0].status, 'succeeded')
  assert.equal(lines[0].taskId, 't1')
})

test('success: roles of the wave run in parallel', async () => {
  const root = freshRoot('success-parallel')
  let inflight = 0
  let maxInflight = 0
  const task = {
    taskId: 't-parallel',
    instruction: 'two roles at once',
    roles: [
      { id: 'a', output: 'a.txt' },
      { id: 'b', output: 'b.txt' },
    ],
  }
  const record = await runOnce(task, {
    runsRoot: root,
    launcher: async ({ role, outputPath }) => {
      inflight += 1
      maxInflight = Math.max(maxInflight, inflight)
      await new Promise((resolve) => setTimeout(resolve, 60))
      writeOut(outputPath, role.id)
      inflight -= 1
      return { status: 'succeeded' }
    },
  })
  assert.equal(record.status, 'succeeded')
  assert.equal(maxInflight, 2)
  assert.equal(record.roles.length, 2)
  assert.ok(existsSync(join(root, record.runId, 'a.txt')))
  assert.ok(existsSync(join(root, record.runId, 'b.txt')))
})

/* ── failure path ───────────────────────────────────────────────────────── */

test('failure: launcher-reported failure is recorded with its message', async () => {
  const root = freshRoot('failure-reported')
  const record = await runOnce(baseTask, {
    runsRoot: root,
    launcher: async () => ({ status: 'failed', message: 'quota exhausted' }),
  })
  assert.equal(record.status, 'failed')
  assert.equal(record.roles[0].status, 'failed')
  assert.equal(record.roles[0].message, 'quota exhausted')
  assert.equal(record.message, 'quota exhausted')
  assert.equal(readLines(root).length, 1)
})

test('failure: a throwing launcher becomes a failed run, never a crash', async () => {
  const root = freshRoot('failure-thrown')
  const record = await runOnce(baseTask, {
    runsRoot: root,
    launcher: async () => { throw new Error('subagent exploded') },
  })
  assert.equal(record.status, 'failed')
  assert.equal(record.roles[0].message, 'subagent exploded')
  assert.equal(readLines(root).length, 1)
})

test('failure: claimed success without the declared artifact fails loudly (no silent success)', async () => {
  const root = freshRoot('failure-missing-output')
  const record = await runOnce(baseTask, {
    runsRoot: root,
    launcher: async () => ({ status: 'succeeded' }), // no file written
  })
  assert.equal(record.status, 'failed')
  assert.equal(record.roles[0].status, 'failed')
  assert.equal(record.roles[0].outputOk, false)
  assert.match(record.roles[0].message, /declared output missing/)
  assert.equal(readLines(root).length, 1)
})

test('blocked: a blocked role surfaces as blocked_requires_user, not failed', async () => {
  const root = freshRoot('blocked')
  const record = await runOnce(baseTask, {
    runsRoot: root,
    launcher: async () => ({ status: 'blocked_requires_user', message: 'asked the user' }),
  })
  assert.equal(record.status, 'blocked_requires_user')
  assert.equal(record.roles[0].status, 'blocked_requires_user')
})

/* ── timeout path ───────────────────────────────────────────────────────── */

test('timeout: a hanging role is marked timed_out and the run still records', async () => {
  const root = freshRoot('timeout')
  const startedAt = Date.now()
  const record = await runOnce(baseTask, {
    runsRoot: root,
    timeoutMs: 80,
    launcher: () => new Promise(() => {}), // never settles, no pending handles
  })
  const elapsed = Date.now() - startedAt
  assert.equal(record.status, 'timed_out')
  assert.equal(record.roles[0].status, 'timed_out')
  assert.match(record.roles[0].message, /timed out/)
  assert.equal(readLines(root).length, 1)
  assert.ok(elapsed < 5000, 'timeout must not wait for the hung promise')
})

test('timeout: a role that settles before the deadline keeps its own status', async () => {
  const root = freshRoot('timeout-mixed')
  const task = {
    taskId: 't-mixed',
    instruction: 'one fast, one hung',
    roles: [{ id: 'fast' }, { id: 'hung' }],
  }
  const record = await runOnce(task, {
    runsRoot: root,
    timeoutMs: 120,
    launcher: async ({ role }) => {
      if (role.id === 'fast') return { status: 'succeeded' }
      return new Promise(() => {})
    },
  })
  assert.equal(record.status, 'timed_out')
  const fast = record.roles.find((row) => row.id === 'fast')
  const hung = record.roles.find((row) => row.id === 'hung')
  assert.equal(fast.status, 'succeeded')
  assert.equal(hung.status, 'timed_out')
})

/* ── configuration and record shape ─────────────────────────────────────── */

test('no launcher: refuses with NOT_CONFIGURED and writes nothing', async () => {
  const root = freshRoot('no-launcher')
  let caught = null
  try { await runOnce(baseTask, { runsRoot: root }) } catch (error) { caught = error }
  assert.ok(caught)
  assert.equal(caught.code, 'NOT_CONFIGURED')
  assert.equal(existsSync(join(root, 'runs.jsonl')), false)
})

test('runs.jsonl lines keep the fields the plugin page reads today', async () => {
  const root = freshRoot('compat-fields')
  await runOnce(baseTask, {
    runsRoot: root,
    launcher: async ({ outputPath }) => { writeOut(outputPath, 'ok'); return { status: 'succeeded' } },
  })
  const [row] = readLines(root)
  for (const field of ['runId', 'taskId', 'title', 'status', 'startedAt', 'finishedAt', 'durationMs', 'trigger', 'roles', 'waves']) {
    assert.ok(field in row, 'line must carry ' + field)
  }
  assert.equal(typeof row.durationMs, 'number')
  assert.ok(!Number.isNaN(Date.parse(row.startedAt)))
  assert.ok(!Number.isNaN(Date.parse(row.finishedAt)))
})

test('createRunner binds launcher and runsRoot for production wiring', async () => {
  const root = freshRoot('factory')
  const runner = createRunner({
    runsRoot: root,
    launcher: async ({ outputPath }) => { writeOut(outputPath, 'bound'); return { status: 'succeeded' } },
  })
  const record = await runner(baseTask)
  assert.equal(record.status, 'succeeded')
  assert.equal(readLines(root).length, 1)
  // per-call options still override the bound ones
  const record2 = await runner(baseTask, { runId: 'bound-override' })
  assert.equal(record2.runId, 'bound-override')
  assert.equal(readLines(root).length, 2)
})

test('invalid task shapes are rejected before anything is written', async () => {
  const root = freshRoot('invalid-task')
  const cases = [
    [{ instruction: 'x', roles: [{ id: 'a' }] }, 'missing taskId'],
    [{ taskId: 't', roles: [{ id: 'a' }] }, 'missing instruction'],
    [{ taskId: 't', instruction: 'x' }, 'missing roles'],
    [{ taskId: 't', instruction: 'x', roles: [] }, 'empty roles'],
    [{ taskId: 't', instruction: 'x', roles: [{ output: 'o' }] }, 'role without id'],
    [{ taskId: 't', instruction: 'x', roles: [{ id: 'a' }, { id: 'a' }] }, 'duplicate role id'],
  ]
  for (const [task, label] of cases) {
    let caught = null
    try { await runOnce(task, { runsRoot: root, launcher: async () => ({ status: 'succeeded' }) }) } catch (error) { caught = error }
    assert.ok(caught, 'expected throw for ' + label)
    assert.equal(caught.code, 'INVALID_INPUT', label + ' -> ' + caught.message)
  }
  assert.equal(existsSync(join(root, 'runs.jsonl')), false)
})
