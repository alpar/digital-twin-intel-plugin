import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PATCH = join(ROOT, 'preset/digital-twin-intel/agent.patch.yml')

function blockFor(text, id) {
  const marker = '        id: ' + id
  const start = text.indexOf(marker)
  assert.ok(start >= 0, 'missing block ' + id)
  const next = text.indexOf('\n    - id: preset-', start)
  return next < 0 ? text.slice(start) : text.slice(start, next)
}

test('only collectors have web tools', async () => {
  const text = await readFile(PATCH, 'utf8')
  const ids = ['dti-collector-cn','dti-collector-en','dti-verifier','dti-analyst','dti-daily-writer','dti-research-writer']
  for (const id of ids) {
    const block = blockFor(text, id)
    const hasWeb = block.includes("name: '@deepseek-ai/dsh-tool-web'")
    assert.equal(hasWeb, id.startsWith('dti-collector-'), 'web tool policy mismatch for ' + id)
  }
})

test('writers have bash for local lint but no web', async () => {
  const text = await readFile(PATCH, 'utf8')
  for (const id of ['dti-daily-writer','dti-research-writer']) {
    const block = blockFor(text, id)
    assert.equal(block.includes("name: '@deepseek-ai/dsh-tool-bash'"), true, id + ' needs bash for local lint')
    assert.equal(block.includes("name: '@deepseek-ai/dsh-tool-web'"), false, id + ' must not have web')
  }
})

test('leaf roles use the DTI tool guard', async () => {
  const text = await readFile(PATCH, 'utf8')
  for (const id of ['dti-collector-cn','dti-collector-en','dti-verifier','dti-analyst','dti-daily-writer','dti-research-writer']) {
    const block = blockFor(text, id)
    assert.equal(block.includes("name: '@dti/digital-twin-intel/tool-guard'"), true, id + ' must guard inherited global tools')
  }
})
