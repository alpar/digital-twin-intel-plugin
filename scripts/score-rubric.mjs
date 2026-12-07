#!/usr/bin/env node
/**
 * Score RUBRIC.md from its per-item rows and rewrite the summary table.
 *
 * The summary used to be hand-typed, which drifted from the item rows: it
 * claimed 98.7% while the rows added up to 81.6%. A completion figure the user
 * is shown has to be reproducible, so it is derived here and never typed.
 *
 * Usage: node scripts/score-rubric.mjs [--check]
 *   --check  exit 1 when the summary does not match the rows (CI gate)
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const FILE = join(ROOT, 'RUBRIC.md')

const SECTIONS = [
  { key: 'board', title: '一、插件主页（Board）', label: '主页' },
  { key: 'tasks', title: '二、任务页（Tasks）', label: '任务页' },
  { key: 'runs', title: '三、运行页（Runs）', label: '运行页' },
  { key: 'visual', title: '四、视觉规格对齐', label: '视觉规格' },
  { key: 'feature', title: '五、功能能力对齐', label: '功能能力' },
]

/** Parse every scored row: `| B1 | ... | ... | 0.5 | ... |` */
function parseRows(text) {
  const out = {}
  for (const section of SECTIONS) out[section.key] = []
  const blocks = text.split(/\n(?=## )/)
  for (const block of blocks) {
    const heading = block.split('\n')[0].replace(/^##\s*/, '')
    const section = SECTIONS.find(s => heading.startsWith(s.title))
    if (!section) continue
    for (const line of block.split('\n')) {
      const cells = line.split('|')
      if (cells.length < 6) continue
      const id = cells[1].trim()
      if (!/^[BTRVF]\d+$/.test(id)) continue
      // The score column sits at index 4 for the page tables (id/项/来源/分/说明)
      // and at index 5 for the visual table (id/项/capgen/DDI/分).
      const candidates = [cells[4], cells[5]].map(c => Number(String(c || '').trim()))
      const score = candidates.find(v => Number.isFinite(v) && v >= 0 && v <= 1)
      if (score === undefined) continue
      out[section.key].push({ id, score })
    }
  }
  return out
}

function compute(rows) {
  const result = { sections: {}, overall: { score: 0, total: 0 } }
  for (const section of SECTIONS) {
    const list = rows[section.key]
    const score = list.reduce((sum, row) => sum + row.score, 0)
    result.sections[section.key] = {
      label: section.label, score, total: list.length,
      pct: list.length ? (score / list.length) * 100 : 0,
    }
    result.overall.score += score
    result.overall.total += list.length
  }
  result.overall.pct = result.overall.total ? (result.overall.score / result.overall.total) * 100 : 0
  return result
}

function fmt(pct) {
  return (Math.round(pct * 10) / 10).toFixed(1) + '%'
}

function buildSummary(result) {
  const rows = SECTIONS.map(s => {
    const r = result.sections[s.key]
    return `| ${r.label} | ${r.score}/${r.total} | ${fmt(r.pct)} |`
  })
  rows.push(`| **总体** | **${result.overall.score}/${result.overall.total}** | **${fmt(result.overall.pct)}** |`)
  return rows.join('\n')
}

const check = process.argv.includes('--check')
const text = readFileSync(FILE, 'utf8')
const rows = parseRows(text)
const result = compute(rows)
const summary = buildSummary(result)

if (check) {
  const m = text.match(/## 总览\n\n\|[^\n]*\n\|[-: |]+\n([\s\S]*?)\n\n/)
  const current = m ? m[1].trim() : ''
  if (current !== summary) {
    console.error('rubric summary does not match the item rows')
    console.error('--- summary in file ---\n' + current)
    console.error('--- computed ---\n' + summary)
    process.exit(1)
  }
  console.log('rubric summary matches the item rows: ' + fmt(result.overall.pct))
  process.exit(0)
}

const next = text.replace(
  /(## 总览\n\n\|[^\n]*\n\|[-: |]+\n)([\s\S]*?)(\n\n)/,
  (whole, head, _body, tail) => head + summary + tail,
)
if (next === text) {
  console.log('rubric summary already up to date: ' + fmt(result.overall.pct))
} else {
  writeFileSync(FILE, next)
  console.log('rubric summary rewritten: ' + fmt(result.overall.pct))
}
for (const s of SECTIONS) {
  const r = result.sections[s.key]
  console.log(`  ${r.label}: ${r.score}/${r.total} = ${fmt(r.pct)}`)
}
console.log(`  overall: ${result.overall.score}/${result.overall.total} = ${fmt(result.overall.pct)}`)
