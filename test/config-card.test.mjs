import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

test('config card entry, package key and slot stay aligned', async () => {
  const client = await readFile(join(ROOT, 'config-ui/src/client.js'), 'utf8')
  const config = await readFile(join(ROOT, 'src/config/fields.ts'), 'utf8')
  const patch = await readFile(join(ROOT, 'cordis.patch.yml'), 'utf8')
  assert.match(client, /const\s+ENTRY_ID\s*=\s*'dti-config'/)
  assert.match(client, /const\s+BUNDLE_NAME\s*=\s*'@dti\/digital-twin-intel'/)
  assert.match(client, /name:\s*'plugins\.bundle\.config'/)
  // Count only real calls: a doc comment mentioning .volatile() must not inflate this.
  const code = config
    .split('\n')
    .filter(line => !line.trim().startsWith('*') && !line.trim().startsWith('//'))
    .join('\n')
  const fields = (code.match(/^\s{2}\w+: z\./gm) || []).length
  const volatile = (code.match(/\.volatile\(\)/g) || []).length
  assert.equal(volatile, fields, 'every Config field needs .volatile()')
  assert.equal(volatile, 18)
  assert.ok(patch.includes('id: dti-config'))
  assert.ok(patch.includes('id: dti-config-ui'))
})
