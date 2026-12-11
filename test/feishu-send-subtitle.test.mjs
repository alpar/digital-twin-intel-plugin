import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, utimesSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/**
 * The card subtitle carries when the report was written: "DSH 自动生成 ·
 * 2026-12-11 09:41". The stamp is the delivered file's own mtime, not the send
 * time, so a report pushed hours later still says when it was produced.
 */
const repoRoot = join(import.meta.dirname, '..')
const script = join(repoRoot, 'preset', 'dsh-dti-intel', 'skills', 'dti-feishu-delivery', 'scripts', 'dsh_feishu_send.mjs')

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

/** The same stamp shape the script prints, computed the same way. */
function expectedStamp(date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type) => (parts.find((p) => p.type === type) || {}).value || ''
  return `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')}`
}

/** Run the send script against a report with a pinned mtime; return its verdict. */
function dryRun(mtime, extra = []) {
  const dir = mkdtempSync(join(tmpdir(), 'dti-feishu-subtitle-'))
  const state = join(dir, 'state.json')
  writeFileSync(state, JSON.stringify({ appId: 'test', appSecret: 'test', homeChatId: 'oc_test' }))
  const report = join(dir, '2026-12-11-digital-twin-intel.md')
  writeFileSync(report, '## 📰 数字孪生日报 2026-12-11\n\n正文\n')
  utimesSync(report, mtime, mtime)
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

test('the subtitle carries the report file time after "DSH 自动生成"', { skip: !pluginRoot && 'dsh-plugin-feishu-im not installed' }, () => {
  const mtime = new Date('2026-12-11T01:41:00Z')
  const out = dryRun(mtime)
  assert.equal(out.subtitle, 'DSH 自动生成 · ' + expectedStamp(mtime))
  assert.match(out.subtitle, /^DSH 自动生成 · \d{4}-\d{2}-\d{2} \d{2}:\d{2}/)
})

test('an explicit --subtitle is kept as given', { skip: !pluginRoot && 'dsh-plugin-feishu-im not installed' }, () => {
  const out = dryRun(new Date('2026-12-11T01:41:00Z'), ['--subtitle', '自定义副标题'])
  assert.equal(out.subtitle, '自定义副标题')
})