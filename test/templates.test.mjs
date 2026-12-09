import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadTemplates, renderTemplate, unresolvedVars } from '../automation/lib/template-engine.js'
import { runOnce } from '../automation/lib/runner.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const TEMPLATES = join(ROOT, 'automation/templates')

test('loads three templates with required fields', async () => {
  const list = await loadTemplates(TEMPLATES)
  assert.equal(list.length, 3)
  const ids = list.map(t => t.id).sort()
  assert.deepEqual(ids, ['dti-daily-news','dti-monthly-deepdive','dti-weekly-research'])
  for (const t of list) {
    assert.ok(t.title)
    assert.ok(t.cadence)
    assert.equal('agentPreset' in t, false, 'templates must not carry a preset pointer')
    assert.ok(t.variables.length > 0)
  }
})

test('renders daily template without unresolved variables', async () => {
  const list = await loadTemplates(TEMPLATES)
  const daily = list.find(t => t.id === 'dti-daily-news')
  const prompt = renderTemplate(daily, { date: '2026-12-03', runId: '2026-12-03-0800', pipelineRoot: '/tmp/pipeline' })
  assert.ok(prompt.includes('2026-12-03'))
  assert.ok(prompt.includes('2026-12-03-0800'))
  assert.deepEqual(unresolvedVars(prompt), [])
})

test('template copy stays in the digital-twin domain', async () => {
  const list = await loadTemplates(TEMPLATES)
  const copy = readdirSync(TEMPLATES)
    .filter(name => name.endsWith('.md'))
    .map(name => readFileSync(join(TEMPLATES, name), 'utf8'))
    .join('\n')
  for (const term of ['自选股', '个股', '标的', '指数与板块', '外盘与汇率', '公告原文', '行情']) {
    assert.equal(copy.includes(term), false, 'stock-research term leaked into template copy: ' + term)
  }
  assert.ok(copy.includes('数字孪生'), 'template copy must keep the DDI domain')
})

test('builtin templates are agent-driven and declare no runner wave plan', async () => {
  const list = await loadTemplates(TEMPLATES)
  for (const t of list) {
    // Collaboration is driven by the main agent through the preset subagent
    // tools, so a template must not carry a runner wave plan.
    assert.deepEqual(t.roles, [], t.id + ' must not declare a runner wave plan')
  }
})

test('the runner can still execute a supplied wave plan (headless fallback)', async () => {
  const roles = [
    { id: 'ddi-collector-cn', wave: 1 }, { id: 'ddi-collector-en', wave: 1 },
    { id: 'ddi-verifier', wave: 2 }, { id: 'ddi-analyst', wave: 3 }, { id: 'ddi-research-writer', wave: 4 },
  ]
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
  assert.ok(record.waves.length >= 2, 'a multi-wave plan must produce at least two waves')
  const verifierAt = seen.indexOf('ddi-verifier')
  assert.ok(verifierAt > seen.indexOf('ddi-collector-cn'))
  assert.ok(verifierAt > seen.indexOf('ddi-collector-en'))
  assert.equal(record.roles.length, roles.length)
})
