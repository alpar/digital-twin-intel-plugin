import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { DAILY_CATEGORIES } from '../lib/automation/lib/report-gate.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PATCH = join(ROOT, 'preset/dsh-dti-intel/agent.patch.yml')
const SKILL = join(ROOT, 'preset/dsh-dti-intel/skills/dti-report-templates/SKILL.md')

function blockFor(text, id) {
  const marker = '        id: ' + id
  const start = text.indexOf(marker)
  assert.ok(start >= 0, 'missing block ' + id)
  const next = text.indexOf('\n    - id: preset-', start)
  return next < 0 ? text.slice(start) : text.slice(start, next)
}

test('daily writer persona carries the de-AI writing voice and visual hierarchy', async () => {
  const text = await readFile(PATCH, 'utf8')
  const block = blockFor(text, 'dti-daily-writer')
  for (const marker of ['# WRITING VOICE', '禁止套话', '先事实后判断', '# LAYOUT', '日报格式（视觉层级）', '旁注', '关键数字', '🏭']) {
    assert.ok(block.includes(marker), 'daily writer missing ' + marker)
  }
})

test('research writer persona carries the report hierarchy and citation rules', async () => {
  const text = await readFile(PATCH, 'utf8')
  const block = blockFor(text, 'dti-research-writer')
  for (const marker of ['# WRITING VOICE', '禁止套话', '# LAYOUT', '研究报告格式（视觉层级）', '反例与不确定性', '观察指标', '# CITATION & HIERARCHY', '（[来源名](url)，YYYY-MM-DD，一手/二手）']) {
    assert.ok(block.includes(marker), 'research writer missing ' + marker)
  }
})

test('report template skill defines the style, hierarchy and citation protocol', async () => {
  const skill = await readFile(SKILL, 'utf8')
  for (const marker of ['去 AI 味', '禁止套话', '视觉层级', '不要写「今日判断：」', '旁注', '关键数字用 **加粗**', '（[来源名](url)，YYYY-MM-DD）']) {
    assert.ok(skill.includes(marker), 'report skill missing ' + marker)
  }
  // The renderer keys off these prefixes; a renamed prefix would silently
  // collapse the hierarchy back into one flat quote style.
  // Only the note keeps a quote prefix; the main line is prose and the report
  // lead is identified by position, so neither may be documented as a prefix.
  assert.ok(skill.includes('> 旁注：'), 'report skill must document the note prefix')
  assert.equal(skill.includes('> 今日判断：'), false, 'lead prefixes are banned in report examples')
  assert.equal(skill.includes('> 影响：'), false, 'the 影响 prefix is retired')
  assert.ok(skill.includes('不要写「影响：」前缀'), 'skill must state the prefix is retired')
  for (const category of DAILY_CATEGORIES) {
    assert.ok(skill.includes(category.emoji), `skill missing category emoji ${category.emoji}`)
    assert.ok(skill.includes(category.label), `skill missing category label ${category.label}`)
  }
})


test('report skill puts the category emoji before the title text', async () => {
  const skill = await readFile(SKILL, 'utf8')
  assert.ok(skill.includes('### N. 🏭 标题文字'), 'skill example must show the emoji before the title')
  assert.equal(skill.includes('### N. 标题文字 🏭'), false, 'skill must not keep the trailing-emoji example')
  assert.ok(/emoji 放在序号之后、标题文字之前/.test(skill), 'skill must state the placement rule')
})
