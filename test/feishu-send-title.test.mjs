import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/**
 * The Feishu card title is the report's own big heading, not a title re-derived
 * from the task record. The card used to say "📰 DTi情报站 2026-12-10" while the
 * report said "📰 数字孪生日报 2026-12-10": the task table moved into the host's
 * storage domain, so the script's tasks.json fallback silently took over. These
 * tests run the real script with --dry-run (no network, no message), so the
 * heading rule cannot regress to the derived form.
 */
const repoRoot = join(import.meta.dirname, '..')
const script = join(repoRoot, 'preset', 'dsh-dti-intel', 'skills', 'dti-feishu-delivery', 'scripts', 'dsh_feishu_send.mjs')

/** The installed Feishu plugin, needed because the script imports its card builder. */
function findPlugin() {
  try {
    const profiles = join(process.env.HOME || process.env.USERPROFILE || '', '.dsh', 'profiles')
    for (const entry of readdirSync(profiles)) {
      const target = join(profiles, entry, 'node_modules', 'dsh-plugin-feishu-im')
      if (existsSync(target)) return target
    }
  } catch { /* not installed on this machine */ }
  return ''
}

const pluginRoot = findPlugin()

/** Run the send script in dry-run mode against a report body; return its verdict. */
function dryRun(name, body, extra = []) {
  const dir = mkdtempSync(join(tmpdir(), 'dti-feishu-title-'))
  const state = join(dir, 'state.json')
  writeFileSync(state, JSON.stringify({ appId: 'test', appSecret: 'test', homeChatId: 'oc_test' }))
  const report = join(dir, name)
  writeFileSync(report, body)
  const res = spawnSync(process.execPath, [script, '--report', report, '--dry-run', ...extra], {
    encoding: 'utf8',
    env: { ...process.env, DSH_FEISHU_STATE: state, DSH_FEISHU_PLUGIN_DIR: pluginRoot },
    timeout: 60_000,
  })
  const lines = String(res.stdout || '').trim().split('\n')
  const last = lines[lines.length - 1] || ''
  assert.ok(last.startsWith('{'), 'script must print a JSON verdict: ' + (res.stderr || last))
  return JSON.parse(last)
}

test('the card title is the markdown report heading', { skip: !pluginRoot && 'dsh-plugin-feishu-im not installed' }, () => {
  const out = dryRun('2026-12-11-digital-twin-intel.md', '## 📰 数字孪生日报 2026-12-11\n\n> 导语\n\n### 1. 条目\n')
  assert.equal(out.title, '📰 数字孪生日报 2026-12-11')
})

test('the card title is the html report heading', { skip: !pluginRoot && 'dsh-plugin-feishu-im not installed' }, () => {
  const out = dryRun('2026-W50-research-brief.html', '<html><body><h2>📰 数字孪生周度研究 2026-W50</h2><p>x</p></body></html>')
  assert.equal(out.title, '📰 数字孪生周度研究 2026-W50')
})

test('a body entry is not promoted to the card title', { skip: !pluginRoot && 'dsh-plugin-feishu-im not installed' }, () => {
  const out = dryRun('2026-12-11-digital-twin-intel.md', '正文没有大标题\n\n### 1. 条目\n')
  assert.notEqual(out.title, '1. 条目')
  assert.doesNotMatch(out.title, /^###/)
})

test('an over-long heading is cut to one card line', { skip: !pluginRoot && 'dsh-plugin-feishu-im not installed' }, () => {
  const heading = '很长的大标题'.repeat(30)
  const out = dryRun('long.md', `## ${heading}\n正文\n`)
  assert.ok(out.title.length <= 100, 'title must fit the card header: ' + out.title.length)
  assert.ok(out.title.endsWith('…'))
})

test('an explicit --title still wins', { skip: !pluginRoot && 'dsh-plugin-feishu-im not installed' }, () => {
  const out = dryRun('2026-12-11-digital-twin-intel.md', '## 📰 数字孪生日报 2026-12-11\n', ['--title', '手动标题'])
  assert.equal(out.title, '手动标题')
})