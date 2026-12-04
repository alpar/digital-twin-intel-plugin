import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadTemplates, renderTemplate, unresolvedVars, buildRrule } from '../automation/lib/template-engine.js'
import { runOnce } from '../automation/lib/runner.js'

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
    assert.equal('agentPreset' in t, false, 'templates must not carry a preset pointer')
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

test('template copy stays in the digital-twin domain', async () => {
  const list = await loadTemplates(TEMPLATES)
  const copy = list.map(t => readFileSync(join(TEMPLATES, t.id + '.md'), 'utf8')).join('\n')
  for (const term of ['自选股', '个股', '标的', '指数与板块', '外盘与汇率', '公告原文', '行情']) {
    assert.equal(copy.includes(term), false, 'stock-research term leaked into template copy: ' + term)
  }
  assert.ok(copy.includes('数字孪生'), 'template copy must keep the DTI domain')
})

test('builds valid rrule per cadence', async () => {
  const list = await loadTemplates(TEMPLATES)
  for (const t of list) {
    const rule = buildRrule(t, new Date('2026-12-03T00:00:00+08:00'))
    assert.ok(rule.startsWith('DTSTART;TZID=Asia/Shanghai:'))
    assert.ok(rule.includes('RRULE:FREQ='))
  }
})

test('every template declares a structured, multi-wave roles plan', async () => {
  const list = await loadTemplates(TEMPLATES)
  for (const t of list) {
    assert.ok(Array.isArray(t.roles), t.id + ' must parse a roles array')
    assert.ok(t.roles.length >= 2, t.id + ' must declare at least two roles')
    for (const role of t.roles) {
      assert.ok(typeof role.id === 'string' && role.id.length > 0, t.id + ' role needs an id')
      assert.ok(Number.isInteger(role.wave) && role.wave >= 1, t.id + '/' + role.id + ' needs a positive integer wave')
    }
    const waves = [...new Set(t.roles.map((role) => role.wave))].sort((a, b) => a - b)
    assert.ok(waves.length >= 2, t.id + ' must span at least two waves')
  }
})

test('a template roles plan drives runner waves serially, parallel within a wave', async () => {
  const list = await loadTemplates(TEMPLATES)
  const daily = list.find((t) => t.id === 'daily-news')
  // Drop output paths so this test isolates wave orchestration from artifacts.
  const roles = daily.roles.map((role) => ({ id: role.id, wave: role.wave }))
  const root = join(process.cwd(), '.tmp', 'templates-wave-test')
  rmSync(root, { force: true, recursive: true })
  mkdirSync(root, { recursive: true })

  const seen = []
  const record = await runOnce(
    { taskId: 'tpl-daily', instruction: 'wave test', roles },
    { runsRoot: root, launcher: async ({ role }) => { seen.push(role.id); return { status: 'succeeded' } } },
  )

  assert.equal(record.status, 'succeeded')
  const waveNumbers = record.waves.map((w) => w.wave)
  assert.deepEqual(waveNumbers, [...waveNumbers].sort((a, b) => a - b), 'waves must run in ascending order')
  assert.ok(record.waves.length >= 2, 'daily template must produce at least two waves')
  // The two wave-1 collectors both start before the wave-2 verifier (serial waves).
  const verifierAt = seen.indexOf('dti-verifier')
  assert.ok(verifierAt > seen.indexOf('dti-collector-cn'))
  assert.ok(verifierAt > seen.indexOf('dti-collector-en'))
  assert.equal(record.roles.length, roles.length)
})
