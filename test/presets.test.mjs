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
