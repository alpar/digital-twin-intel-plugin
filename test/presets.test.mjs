import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PATCH = join(ROOT, 'preset/digital-twin-intel/agent.patch.yml')

async function readPatch() { return await readFile(PATCH, 'utf8') }

test('declares seven presets', async () => {
  const text = await readPatch()
  const ids = [...text.matchAll(/^        id: (dti-[a-z-]+|digital-twin-intel)$/gm)].map(m => m[1])
  assert.equal(new Set(ids).size, 7)
  for (const id of ['digital-twin-intel','dti-collector-cn','dti-collector-en','dti-verifier','dti-analyst','dti-daily-writer','dti-research-writer']) {
    assert.ok(ids.includes(id), 'missing preset ' + id)
  }
})

test('main preset has six dedicated spawn tools', async () => {
  const text = await readPatch()
  const tools = [...text.matchAll(/toolName: (subagent_dti_[a-z_]+)/g)].map(m => m[1])
  assert.equal(new Set(tools).size, 6)
  for (const tool of ['subagent_dti_collector_cn','subagent_dti_collector_en','subagent_dti_verifier','subagent_dti_analyst','subagent_dti_daily_writer','subagent_dti_research_writer']) {
    assert.ok(tools.includes(tool), 'missing spawn tool ' + tool)
  }
})

test('every preset has persona and skill rows', async () => {
  const text = await readPatch()
  const blocks = text.split(/^    - id: preset-/m).slice(1)
  assert.equal(blocks.length, 7)
  for (const block of blocks) {
    assert.ok(block.includes("name: '@deepseek-ai/dsh-persona'"), 'missing persona')
    assert.ok(block.includes("name: '@deepseek-ai/dsh-skill-filesystem'"), 'missing skill filesystem')
    assert.ok(block.includes("name: '@deepseek-ai/dsh-tool-skill'"), 'missing tool skill')
  }
})

test('the main preset is named 数字孪生情报 without the 自动模式 suffix', async () => {
  const patch = await readFile(join(ROOT, 'preset/digital-twin-intel/agent.patch.yml'), 'utf8')
  assert.match(patch, /id: digital-twin-intel\n\s+name: 数字孪生情报\n/)
  assert.equal(patch.includes('数字孪生情报·自动模式'), false, 'old suffix still present')
})

test('internal roles use positive orders so the picker hides them', async () => {
  const patch = await readFile(join(ROOT, 'preset/digital-twin-intel/agent.patch.yml'), 'utf8')
  const rows = [...patch.matchAll(/id: (dti-[\w-]+)\n\s+name: [^\n]+\n\s+description: [^\n]+\n\s+order: (-?\d+)/g)]
  assert.equal(rows.length, 6, 'expected six internal roles, got ' + rows.length)
  // Verified against CapGen on a live instance: the preset picker lists only
  // negative-order presets. Positive orders stay registered (so agentPreset
  // pointers resolve) but never render as cards.
  for (const [, id, order] of rows) {
    assert.ok(Number(order) > 0, id + ' must use a positive order to stay out of the picker, got ' + order)
  }
  const main = /id: digital-twin-intel\n\s+name: [^\n]+\n\s+description: [^\n]+\n\s+order: (-?\d+)/.exec(patch)
  assert.ok(main, 'main preset order not found')
  assert.ok(Number(main[1]) < 0, 'main preset must use a negative order to be listed, got ' + main[1])
})

test('every internal role is still reachable through an agentPreset pointer', async () => {
  const patch = await readFile(join(ROOT, 'preset/digital-twin-intel/agent.patch.yml'), 'utf8')
  // A role that is registered but never pointed at is dead weight; one that is
  // pointed at but not registered fails at spawn time.
  for (const id of ['dti-collector-cn','dti-collector-en','dti-verifier','dti-analyst','dti-daily-writer','dti-research-writer']) {
    assert.ok(patch.includes('id: ' + id), 'role not registered: ' + id)
    assert.ok(patch.includes('agentPreset: ' + id), 'role not wired to a spawn tool: ' + id)
  }
})

test('the plugin list shows a Chinese alias', async () => {
  const pkg = JSON.parse(await readFile(join(ROOT, 'package.json'), 'utf8'))
  assert.ok(pkg.description.startsWith('数字孪生情报（DTI）'), 'description must lead with the alias')
  assert.equal(pkg.displayName, '数字孪生情报（DTI）')
})

test('the sidebar entry is named 数字孪生情报', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  assert.ok(page.includes("panel: '数字孪生情报'"), 'sidebar label not renamed')
  assert.ok(page.includes("title: '数字孪生情报'"), 'page title not renamed')
  assert.equal(page.includes("'数字孪生日报'"), false, 'old sidebar label still present')
})

test('every internal role documents that it is delegated, not hand-picked', async () => {
  const patch = await readFile(join(ROOT, 'preset/digital-twin-intel/agent.patch.yml'), 'utf8')
  // The host has no hidden flag and refuses an inline persona
  // ("tool-subagent: persona is no longer supported"), so a role must stay a
  // registered preset. The description is the only place left to tell the user
  // they should not open it by hand.
  for (const id of ['dti-collector-cn','dti-collector-en','dti-verifier','dti-analyst','dti-daily-writer','dti-research-writer']) {
    const block = new RegExp('id: ' + id + '\\n\\s+name: [^\\n]+\\n\\s+description: ([^\\n]+)').exec(patch)
    assert.ok(block, 'role description missing: ' + id)
    assert.ok(/委派|由.*调用|内部/.test(block[1]), id + ' description must say it is delegated: ' + block[1])
  }
})

test('roster filter hides exactly the six delegated roles', async () => {
  const { filterPresetRoster, INTERNAL_ROLE_PRESET_IDS } = await import('../lib/index.js')
  const roster = {
    presets: [
      { id: 'digital-twin-intel' },
      { id: 'standard' },
      ...INTERNAL_ROLE_PRESET_IDS.map(id => ({ id })),
      { id: 'ptc' },
    ],
  }
  const out = filterPresetRoster(roster)
  const ids = out.presets.map(r => r.id)
  assert.deepEqual(ids, ['digital-twin-intel', 'standard', 'ptc'])
  // The caller's array must not be mutated: the registry still owns it.
  assert.equal(roster.presets.length, 9)
})

test('roster filter passes unknown shapes through untouched', async () => {
  const { filterPresetRoster } = await import('../lib/index.js')
  // A future host may change the roster contract; degrade to "roles visible"
  // rather than throwing inside the registry.
  assert.deepEqual(filterPresetRoster([{ id: 'dti-verifier' }]), [])
  assert.equal(filterPresetRoster(null), null)
  assert.deepEqual(filterPresetRoster({ other: 1 }), { other: 1 })
  assert.deepEqual(filterPresetRoster('nope'), 'nope')
})

test('every internal id in the filter is a declared preset', async () => {
  const { INTERNAL_ROLE_PRESET_IDS } = await import('../lib/index.js')
  const patch = await readFile(join(ROOT, 'preset/digital-twin-intel/agent.patch.yml'), 'utf8')
  for (const id of INTERNAL_ROLE_PRESET_IDS) {
    assert.ok(patch.includes('id: ' + id + '\n'), id + ' must stay declared so spawn resolves it')
  }
  assert.equal(INTERNAL_ROLE_PRESET_IDS.length, 6)
})
