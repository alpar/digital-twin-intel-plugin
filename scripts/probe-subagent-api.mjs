#!/usr/bin/env node
/**
 * E0 S0 API probe — dsh-team task E0, acceptance C1.
 *
 * Boots a disposable dsh host (CLI 0.2.2-rc.1) under a temporary DSH_HOME
 * inside this repo's gitignored .tmp/, using a minimal known-good profile
 * (dsh-base + dsh-web-app + the temporary e0 probe plugin). The probe plugin
 * dumps the runtime surface of ctx.subagents (including the literal line
 * `startActivation: function`) and the real ctx.schedule.list({}) result
 * with its item keys. This script scaffolds the host, waits for the dump,
 * terminates the host, prints the evidence, asserts C1, and (re)writes
 * docs/dti-probe.md.
 *
 * Acceptance C1:
 *   - probe output contains `startActivation: function`
 *   - docs/dti-probe.md records scheduleItemKeys (with or without nextFireAt)
 *   - command exit code 0
 *
 * On failure the script exits non-zero with the host log tail (tokens
 * masked); per plan §7 the Lead then decides the degradation branch — never
 * continue silently.
 *
 * Re-run: node scripts/probe-subagent-api.mjs   (idempotent; rebuilds .tmp/)
 */
import { spawn } from 'node:child_process'
import {
  copyFileSync, createWriteStream, existsSync, mkdirSync, openSync, readFileSync, rmSync, symlinkSync, writeFileSync,
} from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const PLUGIN_ROOT = dirname(SCRIPT_DIR)
const TMP = join(PLUGIN_ROOT, '.tmp')
const HOME = join(TMP, 'e0-home')
const PROFILE = join(HOME, 'profiles', 'e0-probe')
const PROBE_PLUGIN_SRC = join(SCRIPT_DIR, 'e0-probe-plugin.mjs')
const PROBE_PLUGIN_DIR = join(TMP, 'e0-probe-plugin')
const DUMP = join(TMP, 'e0-probe-dump.json')
const HOST_LOG = join(TMP, 'e0-host.log')
const HOST_ERR = join(TMP, 'e0-host.err.log')
const DOC = join(PLUGIN_ROOT, 'docs', 'dti-probe.md')
const REAL_STORAGE = join(process.env.HOME || '', '.dsh', 'storages', 'schedule.json')
const REAL_RUNTIMES = join(process.env.HOME || '', '.dsh', 'dsh-runtimes')
const CLI_ROOT = process.env.E0_DSH_CLI_ROOT
  || join(process.env.HOME || '', '.openclaw', 'tools', 'node-v22.22.0')
const CLI_BIN = join(CLI_ROOT, 'bin', 'dsh')
const CLI_PACKAGES = join(CLI_ROOT, 'lib', 'node_modules', '@deepseek-ai', 'dsh', 'node_modules', '@deepseek-ai')

const BOOT_TIMEOUT_MS = 180_000
const POLL_MS = 300
const KILL_GRACE_MS = 8_000

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const maskSecrets = (text) => String(text).replace(/token=[^"&\s]+/g, 'token=***')

function readJsonSafe(path) {
  try { return JSON.parse(readFileSync(path, 'utf8')) } catch { return null }
}

function cliVersion() {
  // CLI_PACKAGES = <cli>/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai
  // → the @deepseek-ai/dsh package.json is two levels up.
  const pkg = readJsonSafe(join(CLI_PACKAGES, '..', '..', 'package.json'))
  return (pkg && pkg.version) || 'unknown'
}

/** Build the disposable host home: profile, probe plugin, seeded schedule storage. */
function scaffold() {
  for (const target of [HOME, PROBE_PLUGIN_DIR, DUMP, HOST_LOG, HOST_ERR]) {
    rmSync(target, { force: true, recursive: true })
  }
  mkdirSync(join(PROFILE, 'node_modules'), { recursive: true })
  mkdirSync(join(PROBE_PLUGIN_DIR, 'node_modules', '@deepseek-ai'), { recursive: true })
  mkdirSync(join(HOME, 'storages'), { recursive: true })

  // Probe plugin package: source copied verbatim; dsh-tools/schemastery are
  // symlinked from the CLI installation so the plugin needs no install step.
  copyFileSync(PROBE_PLUGIN_SRC, join(PROBE_PLUGIN_DIR, 'index.js'))
  writeFileSync(join(PROBE_PLUGIN_DIR, 'package.json'), JSON.stringify({
    name: 'e0-probe-plugin', version: '0.0.0', private: true, type: 'module', main: 'index.js',
  }, null, 2) + '\n')
  for (const pkg of ['dsh-tools', 'schemastery']) {
    const from = join(CLI_PACKAGES, pkg)
    if (existsSync(from)) symlinkSync(from, join(PROBE_PLUGIN_DIR, 'node_modules', '@deepseek-ai', pkg))
  }

  // Profile manifest: the known-good minimal web stack plus the probe plugin.
  writeFileSync(join(PROFILE, 'package.json'), JSON.stringify({
    name: 'dsh-profile-e0-probe',
    private: true,
    dependencies: { 'e0-probe-plugin': 'link:' + PROBE_PLUGIN_DIR },
    dsh: { profile: { bundles: ['@deepseek-ai/dsh-base', '@deepseek-ai/dsh-web-app'] } },
  }, null, 2) + '\n')
  writeFileSync(join(PROFILE, 'cordis.patch.yml'), [
    '# E0 S0 probe profile: minimal known-good web stack plus the temporary probe plugin.',
    '- insert:',
    '    - id: e0-probe',
    "      name: 'e0-probe-plugin'",
    '',
  ].join('\n'))
  symlinkSync(PROBE_PLUGIN_DIR, join(PROFILE, 'node_modules', 'e0-probe-plugin'))

  // Share the real runtime payload (read-only use) in case the launcher
  // resolves dsh-runtimes under $DSH_HOME; harmless when unused.
  if (existsSync(REAL_RUNTIMES)) {
    try { symlinkSync(REAL_RUNTIMES, join(HOME, 'dsh-runtimes')) } catch {}
  }

  // Seed schedule storage from the live host's real state so list() returns
  // realistic items. Every entry is forced to "paused" so the disposable host
  // never arms or delivers a real task (no sessions, no LLM turns, no cost).
  const seed = readJsonSafe(REAL_STORAGE)
  if (seed && seed.tables && seed.tables.tasks) {
    for (const entry of Object.values(seed.tables.tasks)) {
      if (entry && entry.record) entry.status = 'paused'
    }
    writeFileSync(join(HOME, 'storages', 'schedule.json'), JSON.stringify(seed, null, 2))
    return { seededFrom: '真实 storages/schedule.json 拷贝（全部条目置 paused）' }
  }
  writeFileSync(join(HOME, 'storages', 'schedule.json'), JSON.stringify({
    unit: { name: 'schedule', version: 2 },
    global: null,
    tables: {
      tasks: {
        'schedule-e0-probe-seed': {
          record: {
            id: 'schedule-e0-probe-seed',
            kind: 'rrule',
            title: 'E0 probe seed (paused)',
            prompt: 'E0 probe seed entry; never delivered.',
            rrule: 'DTSTART;TZID=Asia/Shanghai:20261205T093000\nRRULE:FREQ=DAILY;COUNT=1',
            scheduledAt: '2026-12-05T01:30:00.000Z',
          },
          involvedSessionIds: [],
          status: 'paused',
          createdAt: '2026-12-04T02:00:00.000Z',
          target: { kind: 'session', sessionId: 'session-e0-probe-seed' },
        },
      },
    },
  }, null, 2))
  return { seededFrom: '合成 paused 种子（真实 storage 不可读）' }
}

/** Boot the disposable host and wait for the final probe dump. */
async function bootAndWait() {
  let child
  let exited = null
  try {
    child = spawn(process.execPath, [CLI_BIN, '--profile', 'e0-probe', '--no-open'], {
      cwd: PLUGIN_ROOT,
      env: { ...process.env, DSH_HOME: HOME, E0_PROBE_OUT: DUMP },
      stdio: ['ignore', 'pipe', 'pipe'],
      detached: true,
    })
  } catch (error) {
    return { ok: false, stage: 'spawn', error: String(error) }
  }
  child.stdout.pipe(createWriteStream(HOST_LOG, { flags: 'a' }))
  child.stderr.pipe(createWriteStream(HOST_ERR, { flags: 'a' }))
  child.on('exit', (code, signal) => { exited = { code, signal } })

  const deadline = Date.now() + BOOT_TIMEOUT_MS
  while (Date.now() < deadline) {
    if (exited) return { ok: false, stage: 'host-exited', exit: exited }
    const dump = readJsonSafe(DUMP)
    if (dump && dump.scheduleList !== undefined) {
      await sleep(500) // let any trailing atomic rename land
      break
    }
    await sleep(POLL_MS)
  }

  // Terminate the whole process group (web server and any workers).
  const killGroup = (signal) => {
    try { process.kill(-child.pid, signal) } catch {}
    try { child.kill(signal) } catch {}
  }
  killGroup('SIGTERM')
  const grace = Date.now() + KILL_GRACE_MS
  while (!exited && Date.now() < grace) await sleep(200)
  if (!exited) killGroup('SIGKILL')
  await sleep(500)

  const dump = readJsonSafe(DUMP)
  if (!dump) return { ok: false, stage: 'no-dump', exit: exited }
  return { ok: dump.scheduleList !== undefined, stage: 'dump', dump, exit: exited }
}

function hostLogTail(lines = 30) {
  try {
    const text = readFileSync(HOST_ERR, 'utf8') + '\n--- stdout ---\n' + readFileSync(HOST_LOG, 'utf8')
    return maskSecrets(text.trim().split('\n').slice(-lines).join('\n'))
  } catch { return '(no host log)' }
}

/* ── Static evidence (verified against source on 2026-12-04) ────────────── */

const STATIC = {
  rc1Spec: "export interface SubagentActivationSpec {\n    readonly provider: string;\n    readonly label: string;\n    readonly childId?: SessionId;\n    readonly request: Omit<SubagentStartRequest, 'label' | 'signal'>;\n    readonly signal: AbortSignal;\n    readonly delivery: 'parent' | 'caller';\n}",
  rc1Source: '~/.openclaw/tools/node-v22.22.0/.../dsh-subagent/lib/typert.host.js:828（startActivation 签名 L193-L201）',
  rc5Spec: "export interface SubagentActivationSpec extends Omit<SubagentStartRequest, 'label' | 'signal'> {\n    readonly provider: string;\n    readonly label: string;\n    readonly name?: string;\n    readonly childId?: SessionId;\n    readonly signal: AbortSignal;\n    readonly delivery: 'parent' | 'caller';\n}",
  rc5Source: '/Applications/DeepSeek Harness.app/.../dsh-subagent/lib/typert.host.js:791（startActivation 签名 L146-L156）',
  rc5CallSite: 'dsh-tool-subagent/lib/index.js:468 — ctx.subagents.startActivation({...})（app 0.2.2-rc.5）',
  upgradeNote: 'upgrade-guide/v0.2.1-rc.2/subagent-activation-options：rc.5 已移除嵌套 request 字段，rc.1 仍要求 request 嵌套。',
  scheduleEntryType: 'ScheduleCatalogEntry = ScheduleRecord & { target; involvedSessionIds; status; createdAt?; updatedAt?; executionActive?; deliveryFloorEndsAt?; lastDelivery? }（dsh-schedule/lib/typert.host.js:2316，app rc.5）',
  desktopLink: '~/.dsh/profiles/<profile>/package.json — "@dti/digital-twin-intel": "link:<workspace>/digital-twin-intel-plugin"；node_modules/@dti/digital-twin-intel 为指向本仓库的 symlink。',
}

/* ── Report + doc ──────────────────────────────────────────────────────── */

function memberLines(members) {
  return Object.entries(members).sort(([a], [b]) => a.localeCompare(b))
    .map(([key, type]) => key + ': ' + type)
}

function buildDoc(dump, boot, cli, seedInfo, outcome) {
  const at = new Date().toISOString()
  const sub = dump && dump.subagents
  const list = dump && dump.scheduleList
  const members = sub && sub.members ? memberLines(sub.members) : []
  const itemKeys = list && list.ok ? list.scheduleItemKeys : []
  const hasNext = list && list.ok ? list.hasNextFireAt : null
  const lines = []
  lines.push('# DTI E0 S0 API 探针记录（dti-probe）')
  lines.push('')
  lines.push('> 任务：dsh-team E0（S0 探针）· 执行：engine-core · 生成：' + at)
  lines.push('> 复现命令：`node scripts/probe-subagent-api.mjs`（退出码 0 = C1 通过）')
  lines.push('')
  lines.push('## 1. 结论速览')
  lines.push('')
  if (outcome.pass) {
    lines.push('- **C1 通过**：CLI ' + cli + ' 运行时 `ctx.subagents.startActivation` 为 function；`ctx.schedule.list({})` 返回真实条目。')
  } else {
    lines.push('- **C1 未通过**：' + outcome.reason + '。按计划 §7 走降级分支，禁止静默继续。')
  }
  lines.push('- **Q2（scheduleItemKeys）**：`' + (itemKeys.join(', ') || '（见失败说明）') + '`')
  lines.push('- **nextFireAt**：' + (hasNext === null ? '未取得' : (hasNext ? '存在' : '**不存在**——D7 的 carrierNextFireAt 证实无此字段，R2 双写比对需改用 scheduledAt/lastDelivery + 自算下次触发时间')))
  lines.push('- **Q3（rc.1 vs rc.5）**：两个运行时都有 startActivation，但 **Spec 形状不同**（rc.1 嵌套 request / rc.5 扁平 + name?）——见第 5 节，O1 必须按 desktop rc.5 形状编码。')
  lines.push('- **Q4（临时工具注册）**：' + (dump && dump.tempTool ? (dump.tempTool.registered ? '可用（dti_probe_subagents 注册成功）' : '失败：' + String(dump.tempTool.error).split('\n')[0]) : '未取得'))
  lines.push('')
  lines.push('## 2. 探针方法（可复现）')
  lines.push('')
  lines.push('一次性宿主探针，不依赖也不改动生产宿主：')
  lines.push('1. `DSH_HOME=<repo>/.tmp/e0-home`（gitignored）+ 临时 profile `e0-probe` = `@deepseek-ai/dsh-base` + `@deepseek-ai/dsh-web-app`（schedule 服务在 web-app 层提供）+ 临时探针插件 `e0-probe-plugin`（scripts/e0-probe-plugin.mjs 复制入 `.tmp/`）。')
  lines.push("2. 插件 `inject: ['subagents', 'schedule', 'tools']`（cordis 按 inject 守卫属性访问，缺 'tools' 则 ctx.tools 取值抛错），`apply(ctx)` 枚举服务表面（原型链逐层、不触发访问器）、调用 `ctx.schedule.list({})`、注册临时工具 `dti_probe_subagents`（parameters 用纯 JSON schema record，非 schemastery 对象），结果原子写入 `.tmp/e0-probe-dump.json`。")
  lines.push('3. 宿主调度存储种子：' + seedInfo.seededFrom + '（全部条目强制 paused，一次性宿主不投递、不建会话、零 LLM 消耗）。')
  lines.push('4. 脚本等待最终 dump（含 scheduleList）后 SIGTERM 整个进程组并 SIGKILL 兜底；host 日志留在 `.tmp/e0-host.log`（含 token，不外传）。')
  lines.push('')
  lines.push('## 3. 运行时表面（CLI ' + cli + '，真实 apply(ctx) 枚举）')
  lines.push('')
  lines.push('### 3.1 ctx.subagents 成员（key: typeof）')
  lines.push('')
  lines.push('```')
  if (members.length) lines.push(...members)
  else lines.push('(未取得)')
  lines.push('```')
  lines.push('')
  lines.push('### 3.2 ctx.schedule.list({})')
  lines.push('')
  if (list && list.ok) {
    lines.push('```')
    lines.push('total=' + list.total + ' shown=' + list.shown + ' limit=' + list.limit + ' offset=' + list.offset + ' itemCount=' + list.itemCount)
    lines.push('scheduleItemKeys: ' + itemKeys.join(', '))
    lines.push('nextFireAt: ' + (hasNext ? 'present' : 'absent'))
    lines.push('```')
    lines.push('')
    if (list.firstItemScalars) {
      lines.push('首条目标量样例（长文截断）：')
      lines.push('')
      lines.push('```json')
      lines.push(JSON.stringify(list.firstItemScalars, null, 2))
      lines.push('```')
    }
  } else {
    lines.push('```')
    lines.push('list() 失败：' + (list ? list.error : '未取得'))
    lines.push('```')
  }
  lines.push('')
  lines.push('### 3.3 ctx.schedule 服务成员（供 R2/I1-I3 迁移参考）')
  lines.push('')
  lines.push('```')
  if (dump && dump.scheduleService && dump.scheduleService.members) {
    lines.push(...memberLines(dump.scheduleService.members))
  } else {
    lines.push('(未取得)')
  }
  lines.push('```')
  lines.push('')
  lines.push('## 4. Q4 临时工具注册结果')
  lines.push('')
  lines.push(dump && dump.tempTool
    ? (dump.tempTool.registered
      ? "`ctx.tools.register(defineTool({ name: 'dti_probe_subagents', ... }))` 成功——宿主支持临时插件工具注册（计划 D8 的方式 A 可行）。工具随一次性宿主结束即消失，全程未触碰 automation/index.js。"
      : '注册失败：`' + String(dump.tempTool.error).split('\n').slice(0, 3).join(' ') + '`')
    : '未取得。')
  lines.push('')
  lines.push('## 5. Q3 关键差异：rc.1 与 rc.5 的 SubagentActivationSpec')
  lines.push('')
  lines.push('| 运行时 | Spec 形状 | 出处 |')
  lines.push('|---|---|---|')
  lines.push('| CLI 0.2.2-rc.1（本次探针对象） | 嵌套 `request: Omit<SubagentStartRequest,...>` | ' + STATIC.rc1Source + ' |')
  lines.push('| app 0.2.2-rc.5（DTI 实际生产宿主） | 扁平 `extends Omit<SubagentStartRequest,...>` + `name?` | ' + STATIC.rc5Source + ' |')
  lines.push('')
  lines.push('rc.1：')
  lines.push('')
  lines.push('```ts')
  lines.push(STATIC.rc1Spec)
  lines.push('```')
  lines.push('')
  lines.push('rc.5：')
  lines.push('')
  lines.push('```ts')
  lines.push(STATIC.rc5Spec)
  lines.push('```')
  lines.push('')
  lines.push('约束：**O1（subagent-orchestrator）必须按 desktop rc.5 扁平形状编码**（prompt/parent 等直接放在 spec 上层），不得沿用 rc.1 的嵌套 request；' + STATIC.upgradeNote)
  lines.push('')
  lines.push('## 6. 静态旁证（app 0.2.2-rc.5，活宿主不可重启枚举）')
  lines.push('')
  lines.push('- ' + STATIC.rc5CallSite)
  lines.push('- ' + STATIC.scheduleEntryType)
  lines.push('- ' + STATIC.desktopLink + '（活宿主加载的就是本仓库代码，改代码后需宿主重载才生效。）')
  lines.push('- 活宿主 0.2.2-rc.5 运行时证据：本探针会话自身即 `startActivation` 的产物（dsh-team spawn 出的真实 sub-agent 会话）；桌面宿主无法在会话内安全重启/重载插件（subagent 权限固定，审批类操作自动拒绝），故 rc.5 的 typeof 枚举以静态源码 + 本条运行时旁证为准。')
  lines.push('- 活宿主真实调度存储：`~/.dsh/storages/schedule.json`（unit schedule v2；record: id/kind/title/prompt/rrule/scheduledAt；条目壳: record/involvedSessionIds/status/createdAt/updatedAt/target/lastDelivery/deliveryHistory）。')
  lines.push('')
  lines.push('## 7. 限制与未决')
  lines.push('')
  lines.push('- rc.5 运行时的 `startActivation: function` 字面枚举未直接取得（活宿主不可重启）；若 O1/R2 需要，可由 Lead 在宿主重启窗口用同一探针 profile（换 CLI 为 app runtime）复测。')
  lines.push('- 一次性宿主为 CLI rc.1；desktop rc.5 的行为差异以第 5/6 节静态源码为准。')
  lines.push('- scheduleItemKeys 来自 paused 条目：`executionActive`/`deliveryFloorEndsAt` 为运行时可选字段，paused 种子未触发（静态类型见第 6 节）。')
  lines.push('- 失败分支：本脚本退出码非 0 时，按 dsh-team-dev-plan §7——E0 failurePolicy=abort_team，退化为「保留宿主调度 + 只做波次编排」。')
  lines.push('')
  return lines.join('\n')
}

/* ── Main ──────────────────────────────────────────────────────────────── */

const cli = cliVersion()
const seeded = scaffold()
const boot = await bootAndWait()
const dump = boot.dump || null

console.log('E0 S0 probe — disposable host boot')
console.log('  runtime: dsh CLI ' + cli + ' (node ' + process.version + ')')
console.log('  DSH_HOME: ' + HOME)
console.log('  seed: ' + seeded.seededFrom)
console.log('  boot stage: ' + boot.stage + (boot.exit ? ' (exit code=' + boot.exit.code + ' signal=' + boot.exit.signal + ')' : ''))
if (dump) {
  console.log('')
  console.log('ctx.subagents members (key: typeof):')
  for (const line of memberLines(dump.subagents?.members || {})) console.log('  ' + line)
  console.log('')
  if (dump.scheduleList?.ok) {
    console.log('ctx.schedule.list({}): ok — total=' + dump.scheduleList.total + ' itemCount=' + dump.scheduleList.itemCount)
    console.log('scheduleItemKeys: ' + dump.scheduleList.scheduleItemKeys.join(', '))
    console.log('nextFireAt: ' + (dump.scheduleList.hasNextFireAt ? 'present' : 'absent'))
  } else {
    console.log('ctx.schedule.list({}): FAILED — ' + String(dump.scheduleList?.error).split('\n')[0])
  }
  console.log('temp tool registration: ' + (dump.tempTool?.registered === true ? 'ok (dti_probe_subagents)' : 'failed'))
} else {
  console.log('')
  console.log('host log tail (masked):')
  console.log(hostLogTail())
}

// Assertions and doc write.
let docWritten = false
if (dump) {
  const failures = []
  if (dump.subagents?.typeof !== 'object') failures.push('ctx.subagents 缺失')
  if (dump.subagents?.members?.startActivation !== 'function') failures.push('startActivation 不是 function')
  if (!dump.scheduleList?.ok) failures.push('schedule.list 失败')
  if (!(dump.scheduleList?.itemCount > 0)) failures.push('schedule.list 0 条')
  const outcome = { pass: failures.length === 0, reason: failures.join('; ') || 'n/a' }
  const doc = buildDoc(dump, boot, cli, seeded, outcome)
  mkdirSync(dirname(DOC), { recursive: true })
  writeFileSync(DOC, doc)
  docWritten = existsSync(DOC) && readFileSync(DOC, 'utf8').includes('scheduleItemKeys')
}

const checks = [
  ['dump parsed', Boolean(dump)],
  ['startActivation: function', dump?.subagents?.members?.startActivation === 'function'],
  ['schedule.list ok with items', dump?.scheduleList?.ok === true && (dump?.scheduleList?.itemCount > 0)],
  ['scheduleItemKeys recorded', (dump?.scheduleList?.scheduleItemKeys?.length > 0) && docWritten],
]
console.log('')
console.log('C1 assertions:')
for (const [label, ok] of checks) console.log('  [' + (ok ? 'PASS' : 'FAIL') + '] ' + label)
const failed = checks.some(([, ok]) => !ok)
console.log('result: ' + (failed ? 'FAIL' : 'PASS') + ' — docs/dti-probe.md ' + (docWritten ? 'written' : 'NOT written'))
process.exit(failed ? 1 : 0)
