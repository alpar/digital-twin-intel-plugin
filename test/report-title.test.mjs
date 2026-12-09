import test from 'node:test'
import assert from 'node:assert/strict'
import {
  buildReportTitle,
  reportTitlePeriod,
  REPORT_TITLE_EMOJI,
  isSectionLabel,
  splitSectionPrefix,
} from '../lib/automation/lib/report-contract.js'

test('report title is emoji + task name + period, same shape as the Feishu card', () => {
  assert.equal(REPORT_TITLE_EMOJI, '📰')
  assert.equal(buildReportTitle('数字孪生日报', '2026-12-03'), '📰 数字孪生日报 2026-12-03')
  assert.equal(buildReportTitle('  情报研究  ', '2026-W49'), '📰 情报研究 2026-W49')
  assert.equal(buildReportTitle('月度深潜', ''), '📰 月度深潜')
})

test('period token follows the cadence', () => {
  assert.equal(reportTitlePeriod('daily', 2026, 12, 3), '2026-12-03')
  assert.equal(reportTitlePeriod('monthly', 2026, 12, 3), '2026-12')
  assert.equal(reportTitlePeriod('weekly', 2026, 12, 3), '2026-W49')
})

test('section labels distinguish a quiet marker h4 from a content heading h4', () => {
  assert.equal(isSectionLabel('事件链'), true)
  assert.equal(isSectionLabel('影响判断'), true)
  assert.equal(isSectionLabel('反例与不确定性'), true)
  assert.equal(isSectionLabel('下周观察指标'), true, 'the longer label matches before its prefix')
  assert.equal(isSectionLabel('趋势1 · 物理AI条目数第一'), false)
  assert.equal(isSectionLabel('转折点2 · 2026-11-19 Genie 4 进 Gemini API'), false)
  assert.equal(isSectionLabel('上期 T1 · 物理AI主导：部分兑现'), false)
})

test('a prefixed paragraph splits into its section label and body', () => {
  assert.deepEqual(
    splitSectionPrefix('影响判断（推断，置信度 medium）：短期看发布会数量还会涨。'),
    { label: '影响判断（推断，置信度 medium）', rest: '短期看发布会数量还会涨。' })
  assert.deepEqual(
    splitSectionPrefix('观察指标：物理AI verified 占比是否到 20%。'),
    { label: '观察指标', rest: '物理AI verified 占比是否到 20%。' })
  assert.equal(splitSectionPrefix('普通段落不以前缀开头。'), undefined)
  assert.equal(splitSectionPrefix('影响判断这个词出现在句中：不算前缀'), undefined,
    'the label must open the paragraph, not appear mid-sentence')
})
