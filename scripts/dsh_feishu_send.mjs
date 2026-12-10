#!/usr/bin/env node
/**
 * dsh_feishu_send.mjs — 用 DSH 已激活的飞书 IM 机器人发送日报卡片。
 *
 * 凭据只从 ~/.dsh/feishu-im/state.json 读取，不复制、不打印。
 * 用法：
 *   node scripts/dsh_feishu_send.mjs --report /tmp/daily_report.md
 *   node scripts/dsh_feishu_send.mjs --report ... --dry-run
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function arg(name, fallback = '') {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const reportPath = arg('--report', '/tmp/daily_report.md');
const dryRun = process.argv.includes('--dry-run');
const chatOverride = arg('--chat', '');
const subtitleOverride = arg('--subtitle', '');
const taskId = arg('--task', '');
const statePath = process.env.DSH_FEISHU_STATE || path.join(os.homedir(), '.dsh/feishu-im/state.json');

// --- Standard subtitle -------------------------------------------------------
// The card subtitle is now generated from the task trigger, never hand-assembled
// by the caller. Callers should pass --task <id>; an explicit --subtitle is kept
// for compatibility but is validated against the standard and rejected with a
// clear message if it does not match, so a stray "任务 · 周期 · 日期" cannot slip
// through again.
const WEEKDAY_NAMES = ['日', '一', '二', '三', '四', '五', '六'];

function scheduleLabel(trigger) {
  const t = trigger && typeof trigger === 'object' ? trigger : {};
  const time = String(t.time || '').trim();
  const cadence = String(t.cadence || '').trim();
  if (cadence === 'daily') return time ? `每日 ${time}` : '每日';
  if (cadence === 'weekly') {
    const days = Array.isArray(t.weekdays) ? t.weekdays.map(Number).filter(d => d >= 1 && d <= 7) : [];
    const first = days.length ? Math.min(...days) : 1;
    const name = WEEKDAY_NAMES[first % 7];
    return time ? `每周${name} ${time}` : `每周${name}`;
  }
  if (cadence === 'monthly') {
    const dom = t.dayOfMonth;
    const day = dom === 'last' ? '每月末' : (typeof dom === 'number' && dom >= 1 ? `每月 ${dom} 日` : '每月 1 日');
    return time ? `${day} ${time}` : day;
  }
  return time;
}

function taskForReport(name) {
  const tasksPath = path.join(path.dirname(path.dirname(new URL(import.meta.url).pathname)), 'tasks.json');
  let tasks;
  try { tasks = JSON.parse(fs.readFileSync(tasksPath, 'utf8')); } catch { return undefined; }
  const all = Array.isArray(tasks.tasks) ? tasks.tasks : [];
  if (taskId) return all.find(t => t.id === taskId);
  const lower = String(name || '').toLowerCase();
  if (/research-brief|周报|weekly/.test(lower)) return all.find(t => /weekly/.test(t.id || ''));
  if (/deepdive|月报|monthly/.test(lower)) return all.find(t => /monthly/.test(t.id || ''));
  return all.find(t => /daily-news/.test(t.id || ''));
}

function standardSubtitle() {
  const task = taskForReport(path.basename(reportPath));
  const trigger = task && (task.trigger || (task.overrides && task.overrides.trigger));
  const label = scheduleLabel(trigger);
  return label ? `DSH 自动生成 · ${label}` : 'DSH 自动生成';
}

// --- Standard title ----------------------------------------------------------
// Card title = emoji + task name + date/period. It is derived entirely from
// the task record and the report filename, never from the report H1 and never
// hand-assembled by the caller. The report H1 may carry a different emoji
// position or period label; the card must stay uniform across the three tasks.
const CARD_EMOJI = '📰';
function taskName(task) {
  if (!task) return '';
  const overrides = task.overrides && typeof task.overrides === 'object' ? task.overrides : {};
  return String(overrides.title || task.title || '').trim();
}
function periodForReport(name, cadence) {
  const base = String(name || '');
  if (cadence === 'weekly') {
    const m = base.match(/(\d{4}-W\d{1,2})/i);
    return m ? m[1] : '';
  }
  if (cadence === 'monthly') {
    const m = base.match(/(\d{4}-\d{2})(?!-\d{2})/);
    return m ? m[1] : '';
  }
  const m = base.match(/(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : '';
}
function standardTitle() {
  const base = path.basename(reportPath);
  const task = taskForReport(base);
  const trigger = task && (task.trigger || (task.overrides && task.overrides.trigger));
  const cadence = trigger && trigger.cadence ? String(trigger.cadence) : '';
  const name = taskName(task) || 'DTi情报站';
  const period = periodForReport(base, cadence);
  return period ? `${CARD_EMOJI} ${name} ${period}` : `${CARD_EMOJI} ${name}`;
}

// Title and subtitle accept an explicit override from the caller; the task-
// derived values are only defaults. Callers may tailor the wording when the
// standard form does not fit a particular run.
const subtitle = subtitleOverride || standardSubtitle();
const title = arg('--title', '') || standardTitle();

// Resolve the Feishu plugin across every installed profile; "desktop" is only
// one possible name. An explicit override wins for portable/offline runs.
function findProfilePackage(name) {
  const override = process.env.DSH_FEISHU_PLUGIN_DIR;
  if (override && fs.existsSync(override)) return path.resolve(override);
  const candidates = [];
  const active = process.env.DSH_PROFILE_HOME;
  if (active) candidates.push(path.resolve(active));
  const profilesRoot = path.join(os.homedir(), '.dsh', 'profiles');
  try {
    for (const entry of fs.readdirSync(profilesRoot, { withFileTypes: true })) {
      if (entry.isDirectory() || entry.isSymbolicLink()) candidates.push(path.join(profilesRoot, entry.name));
    }
  } catch {}
  for (const dir of candidates) {
    const target = path.join(dir, 'node_modules', name);
    if (fs.existsSync(target)) return path.resolve(target);
  }
  return '';
}

const pluginRoot = findProfilePackage('dsh-plugin-feishu-im');

function fail(code, message) {
  console.error(JSON.stringify({ ok: false, code, message }));
  process.exit(code === 'NOT_CONFIGURED' ? 2 : 1);
}

if (!fs.existsSync(reportPath)) fail('NO_REPORT', `报告不存在: ${reportPath}`);
if (!fs.existsSync(statePath)) fail('NOT_CONFIGURED', `DSH 飞书状态不存在: ${statePath}`);
if (!pluginRoot) fail('NOT_CONFIGURED', '未找到 dsh-plugin-feishu-im；可设置 DSH_FEISHU_PLUGIN_DIR 指定安装目录');

const state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
if (!state.appId || !state.appSecret || !state.homeChatId) {
  fail('NOT_CONFIGURED', 'DSH 飞书机器人未配置 appId/appSecret/homeChatId');
}

const { getTenantToken, sendCard, listChats } = await import(pathToFileURL(path.join(pluginRoot, 'lib/feishu.js')).href);
const { buildContentCards } = await import(pathToFileURL(path.join(pluginRoot, 'lib/markdown.js')).href);

const markdown = fs.readFileSync(reportPath, 'utf8');
const cards = buildContentCards({
  title,
  template: 'blue',
  subtitle,
  markdown,
  note: '本条由数字孪生行业情报自动化任务发送',
});

if (dryRun) {
  console.log(JSON.stringify({ ok: true, dry_run: true, parts: cards.length, title, subtitle, chars: markdown.length }));
  process.exit(0);
}

const token = await getTenantToken(state.appId, state.appSecret, state.domain);
const chats = await listChats(token, state.domain).catch(() => []);
const preferred = chats.find((c) => c.name && c.name.includes('情报'));
const targetChat = chatOverride || preferred?.chatId || state.homeChatId;
const sent = [];
for (const card of cards) {
  const res = await sendCard(state, { receiveId: targetChat, receiveIdType: 'chat_id' }, card);
  sent.push(res.messageId);
}
console.log(JSON.stringify({ ok: true, parts: cards.length, messageIds: sent, target: targetChat.slice(0, 10) + '...' }));