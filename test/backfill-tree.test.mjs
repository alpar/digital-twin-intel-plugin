import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SCRIPT = join(REPO_ROOT, 'scripts', 'backfill-run-errors.mjs')

function writeZstd(file, lines) {
  const plain = file.replace(/\.zstd$/, '')
  writeFileSync(plain, lines.map(line => JSON.stringify(line)).join('\n') + '\n', 'utf8')
  execFileSync('zstd', ['-q', '-f', '-o', file, plain])
}

test('backfill links a subagent across the session- prefix and records its failures', () => {
  const home = mkdtempSync(join(tmpdir(), 'ddi-backfill-home-'))
  try {
    const runRoot = join(home, '.dsh', 'automation', 'digital-twin-intel-pipeline', 'runs')
    mkdirSync(runRoot, { recursive: true })
    // One finished run whose main session id carries the session- prefix.
    writeFileSync(join(runRoot, 'runs.jsonl'), JSON.stringify({
      runId: 'run-bf-1', taskId: 't1', title: '日报', status: 'succeeded',
      startedAt: '2026-12-07T00:00:00.000Z', finishedAt: '2026-12-07T00:10:00.000Z',
      durationMs: 600000, errorCount: 0, sessionId: 'session-main-1',
    }) + '\n', 'utf8')

    // Session log directories: the main dir is prefixed, the subagent dir is not,
    // and the subagent header's parentSession keeps the prefix (the real shape).
    const group = join(home, '.dsh', 'sessions', 'grp')
    const mainDir = join(group, 'session-main-1')
    const childDir = join(group, 'kid-1')
    mkdirSync(mainDir, { recursive: true })
    mkdirSync(childDir, { recursive: true })
    writeZstd(join(mainDir, 'session.v4.jsonl.zstd'), [
      { type: 'session', version: 4, id: 'session-main-1', isSeeded: false, delegationDepth: 0 },
      { type: 'turn/end', data: { turn: 1, reason: { kind: 'completed' } } },
    ])
    writeZstd(join(childDir, 'session.v4.jsonl.zstd'), [
      { type: 'session', version: 4, id: 'kid-1', parentSession: 'session-main-1', delegationDepth: 1 },
      { type: 'tool/call', data: { callId: 'c1', name: 'web_fetch', arguments: JSON.stringify({ url: 'https://x.test/a' }) } },
      { type: 'tool/result', data: { message: { isError: true, toolCallId: 'c1', content: [{ type: 'text', text: 'Error: fetch exploded' }] }, error: { code: 'tool_error' } } },
    ])

    execFileSync(process.execPath, [SCRIPT], { cwd: REPO_ROOT, env: { ...process.env, HOME: home }, stdio: 'pipe' })

    const rows = readFileSync(join(runRoot, 'runs.jsonl'), 'utf8').trim().split('\n').map(JSON.parse)
    const row = rows.find(r => r.runId === 'run-bf-1')
    assert.ok(row, 'run row survives the rewrite')
    assert.equal(row.errorCount, 1, 'the subagent failure is counted on the run')
    assert.equal(row.errors && row.errors.length, 1)
    assert.equal(row.errors[0].tool, 'web_fetch')
    assert.match(row.errors[0].message, /fetch exploded/)
    assert.match(row.errors[0].call, /x\.test/)
  } finally {
    rmSync(home, { recursive: true, force: true })
  }
})
