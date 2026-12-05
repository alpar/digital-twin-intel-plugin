import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

test('published files list covers every runtime directory', async () => {
  const pkg = JSON.parse(await readFile(join(ROOT, 'package.json'), 'utf8'))
  const files = pkg.files || []
  // scripts/ holds check-dsh-compat and check-pack; shipping without it breaks the published checks.
  // automation/ is now compiled into lib/automation; the top-level folder is a
  // migration shim and is intentionally not packed.
  for (const need of ['lib', 'preset', 'config', 'schemas', 'tools', 'scripts', 'config-ui/client.js']) {
    assert.ok(files.includes(need), 'package.json files missing: ' + need)
  }
  assert.ok(files.includes('CHANGELOG.md'), 'package.json files missing CHANGELOG.md')
  assert.ok(existsSync(join(ROOT, 'lib/automation/index.js')), 'compiled automation entry missing')
})

test('pack check reports no forbidden or missing entries', () => {
  const run = spawnSync(process.execPath, [join(ROOT, 'scripts/check-pack.mjs')], { encoding: 'utf8' })
  assert.equal(run.status, 0, 'pack check failed:\n' + (run.stdout || '') + (run.stderr || ''))
})

test('no source file hardcodes a developer home path', async () => {
  const offenders = []
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name)
      if (entry.isDirectory()) {
        if (['node_modules', 'shadow', '.tmp', '__pycache__'].includes(entry.name)) continue
        await walk(full)
        continue
      }
      if (!/\.(js|mjs|json)$/.test(entry.name)) continue
      if (entry.name === 'package-lock.json') continue
      // Build the needle at runtime so this test file does not match itself.
      const needle = '/Users/' + 'alpar' + '.wen'
      const text = await readFile(full, 'utf8')
      if (text.includes(needle)) offenders.push(full.replace(ROOT + '/', ''))
    }
  }
  await walk(ROOT)
  assert.deepEqual(offenders, [], 'hardcoded home paths found: ' + offenders.join(', '))
})

test('automation code uses typed errors only', async () => {
  const offenders = []
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name)
      if (entry.isDirectory()) { await walk(full); continue }
      if (!entry.name.endsWith('.ts') || entry.name.endsWith('.d.ts')) continue
      const text = await readFile(full, 'utf8')
      if (/throw new Error\(/.test(text)) offenders.push(full.replace(ROOT + '/', ''))
    }
  }
  await walk(join(ROOT, 'src', 'automation'))
  assert.deepEqual(offenders, [], 'bare throws found: ' + offenders.join(', '))
})

test('the dead config/default.json is gone', () => {
  // Nothing imported it; it only carried stale absolute paths.
  assert.equal(existsSync(join(ROOT, 'config/default.json')), false)
})
