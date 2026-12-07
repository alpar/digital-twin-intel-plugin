import test from 'node:test'
import assert from 'node:assert/strict'
import { buildReportTitle, reportTitlePeriod, REPORT_TITLE_EMOJI } from '../lib/automation/lib/report-contract.js'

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
