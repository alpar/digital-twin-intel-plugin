import { test } from 'node:test'
import assert from 'node:assert/strict'
import { NEWSPAPER_HTML_STYLE, parseNewspaper, renderNewspaperHtml } from '../lib/plugin-page/server/report-newspaper.js'
import { renderReportHtml, reportCategory } from '../lib/plugin-page/server/reports.js'

const SAMPLE = [
  '## 📰 每日新闻报纸 2026-12-12',
  '> 2026-12-12 · 第 001 期 · 私人订阅版',
  '',
  '## 今日头条',
  '### 1. 🤖 某模型发布新版本',
  '这是一条正文。',
  '> 来源：[官方博客](https://example.com/a)（2026-12-11）',
  '',
  '## 开源世界',
  '### 2. 🌍 某开源工具更新',
  '- 要点一',
  '- 要点二',
  '> 来源：[GitHub](https://example.com/b)：更新日志',
  '',
  '## 信息缺口与明日关注',
  '本轮缺一块硬证据。',
  '明日优先补一手来源。',
].join('\n')

test('parses a newspaper report into masthead, columns and sourced stories', () => {
  const doc = parseNewspaper(SAMPLE)
  assert.equal(doc.title, '📰 每日新闻报纸 2026-12-12')
  assert.equal(doc.meta, '2026-12-12 · 第 001 期 · 私人订阅版')
  assert.equal(doc.sections.length, 3)
  assert.deepEqual(doc.sections[2].body, ['本轮缺一块硬证据。', '明日优先补一手来源。'], 'section prose survives even without a numbered item')
  assert.equal(doc.sections[0].name, '今日头条')
  assert.equal(doc.sections[0].articles[0].title, '🤖 某模型发布新版本', 'the item number is dropped, the category emoji stays')
  assert.deepEqual(doc.sections[1].articles[0].bullets, ['要点一', '要点二'])
  assert.ok(doc.sections[0].articles[0].cites[0].includes('example.com/a'))
})

test('renders a front page with named columns and clickable sources', () => {
  const html = renderNewspaperHtml({ markdown: SAMPLE })
  assert.ok(html.includes('<article class="paper">'))
  assert.ok(html.includes('<section class="paper-col"><h2>今日头条</h2>'), 'columns are real sections')
  assert.ok(html.includes('<h3>🤖 某模型发布新版本</h3>'))
  assert.ok(html.includes('class="cite"'))
  assert.ok(html.includes('href="https://example.com/a" target="_blank"'))
  assert.ok(html.includes('<li>要点一</li>'))
  assert.ok(html.includes('<p class="section-note">本轮缺一块硬证据。</p>'))
  assert.equal(html.includes('<table'), false)
})

test('escapes markup instead of emitting it into the newspaper', () => {
  const html = renderNewspaperHtml({ markdown: '## 报纸\n### 1. <script>alert(1)</script>\n正文' })
  assert.ok(html.includes('&lt;script&gt;'))
  assert.equal(html.includes('<script>'), false)
})

test('a flat daily list is grouped into front-page columns by category emoji', () => {
  const flat = [
    '## 📰 数字孪生日报 2026-12-12',
    '> 2026-12-12 · 第 001 期 · 私人订阅版',
    '### 1. 🏭 数字孪生条目',
    '正文一。',
    '### 2. 🤖 物理 AI 条目',
    '正文二。',
    '### 3. 🌍 世界模型条目',
    '正文三。',
    '### 4. 🔗 跨主题条目',
    '正文四。',
  ].join('\n')
  const doc = parseNewspaper(flat)
  assert.deepEqual(doc.sections.map(section => section.name), ['今日头条', '人工智能', '开源世界', '深度阅读'])
  assert.equal(doc.sections[0].articles[0].title, '🏭 数字孪生条目')
  assert.equal(doc.sections[3].articles[0].title, '🔗 跨主题条目')
})

test('other domains keep their own category columns instead of one dump column', () => {
  const flat = [
    '## 📰 政策情报日报 2026-W50',
    '> 2026-W50 · 第 001 期 · 私人订阅版',
    '### 1. 📋 监管条目',
    '正文。',
    '### 2. ⚖️ 立法条目',
    '正文。',
    '### 3. 🏛️ 产业政策条目',
    '正文。',
  ].join('\n')
  const doc = parseNewspaper(flat)
  assert.deepEqual(doc.sections.map(section => section.name), ['监管动态', '立法司法', '产业政策'])

  const health = parseNewspaper('## 📰 医疗日报\n### 1. 💊 新药\n正文。\n### 2. 🩺 器械\n正文。')
  assert.deepEqual(health.sections.map(section => section.name), ['新药研发', '医疗器械'])
})

test('columns flow instead of using a grid that stretches short sections', () => {
  assert.ok(NEWSPAPER_HTML_STYLE.includes('columns:4 240px'), 'columns must balance the stories')
  assert.ok(NEWSPAPER_HTML_STYLE.includes('break-inside:avoid'), 'a story must not split across columns')
  assert.equal(NEWSPAPER_HTML_STYLE.includes('grid-template-columns'), false, 'a grid row leaves blank space under short sections')
})

test('every report category opens as a newspaper front page', () => {
  const newspaper = renderReportHtml({ markdown: SAMPLE, layout: 'newspaper' })
  assert.ok(newspaper.includes('<article class="paper">'))
  // renderReportHtml has one output path now: the front page. The reading view
  // survives only as renderLegacyReportHtml for the parsing tests.
  const daily = renderReportHtml({ markdown: SAMPLE, layout: 'daily' })
  assert.ok(daily.includes('<article class="paper">'))
  assert.equal(daily.includes('<article class="report">'), false)
  assert.equal(reportCategory('2026-12-12-newspaper.md'), 'newspaper')
  assert.equal(reportCategory('2026-12-12-digital-twin-intel.md'), 'daily')
})
