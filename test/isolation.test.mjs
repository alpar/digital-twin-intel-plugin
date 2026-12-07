import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PATCH = join(ROOT, 'preset/dsh-dti-intel/agent.patch.yml')

function blockFor(text, id) {
  const marker = '        id: ' + id
  const start = text.indexOf(marker)
  assert.ok(start >= 0, 'missing block ' + id)
  const next = text.indexOf('\n    - id: preset-', start)
  return next < 0 ? text.slice(start) : text.slice(start, next)
}

test('only collectors have web tools', async () => {
  const text = await readFile(PATCH, 'utf8')
  const ids = ['ddi-collector-cn','ddi-collector-en','ddi-verifier','ddi-analyst','ddi-daily-writer','ddi-research-writer']
  for (const id of ids) {
    const block = blockFor(text, id)
    const hasWeb = block.includes("name: '@deepseek-ai/dsh-tool-web'")
    assert.equal(hasWeb, id.startsWith('ddi-collector-'), 'web tool policy mismatch for ' + id)
  }
})

test('writers have bash for local lint but no web', async () => {
  const text = await readFile(PATCH, 'utf8')
  for (const id of ['ddi-daily-writer','ddi-research-writer']) {
    const block = blockFor(text, id)
    assert.equal(block.includes("name: '@deepseek-ai/dsh-tool-bash'"), true, id + ' needs bash for local lint')
    assert.equal(block.includes("name: '@deepseek-ai/dsh-tool-web'"), false, id + ' must not have web')
  }
})

test('leaf roles use the DDI tool guard', async () => {
  const text = await readFile(PATCH, 'utf8')
  for (const id of ['ddi-collector-cn','ddi-collector-en','ddi-verifier','ddi-analyst','ddi-daily-writer','ddi-research-writer']) {
    const block = blockFor(text, id)
    assert.equal(block.includes("name: '@alpar/dsh-dti-intel/tool-guard'"), true, id + ' must guard inherited global tools')
  }
})
