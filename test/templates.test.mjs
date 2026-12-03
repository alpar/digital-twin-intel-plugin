import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadTemplates, renderTemplate, unresolvedVars, buildRrule } from '../automation/lib/template-engine.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const TEMPLATES = join(ROOT, 'automation/templates')

test('loads three templates with required fields', async () => {
  const list = await loadTemplates(TEMPLATES)
  assert.equal(list.length, 3)
  const ids = list.map(t => t.id).sort()
  assert.deepEqual(ids, ['daily-news','monthly-deepdive','weekly-research'])
  for (const t of list) {
    assert.ok(t.title)
    assert.ok(t.cadence)
    assert.ok(t.agentPreset)
    assert.ok(t.variables.length > 0)
  }
})

test('renders daily template without unresolved variables', async () => {
  const list = await loadTemplates(TEMPLATES)
  const daily = list.find(t => t.id === 'daily-news')
  const prompt = renderTemplate(daily, { date: '2026-12-03', runId: '2026-12-03-0800', pipelineRoot: '/tmp/pipeline' })
  assert.ok(prompt.includes('2026-12-03'))
  assert.ok(prompt.includes('2026-12-03-0800'))
  assert.deepEqual(unresolvedVars(prompt), [])
})

test('builds valid rrule per cadence', async () => {
  const list = await loadTemplates(TEMPLATES)
  for (const t of list) {
    const rule = buildRrule(t, new Date('2026-12-03T00:00:00+08:00'))
    assert.ok(rule.startsWith('DTSTART;TZID=Asia/Shanghai:'))
    assert.ok(rule.includes('RRULE:FREQ='))
  }
})
