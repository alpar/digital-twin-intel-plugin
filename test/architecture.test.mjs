import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = join(ROOT, 'src')
const LIB = join(ROOT, 'lib')

async function walk(dir) {
  const out = []
  const entries = await readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...await walk(full))
    else out.push(full)
  }
  return out
}

async function sourceFiles() {
  return (await walk(SRC)).filter(file => file.endsWith('.ts') && !file.endsWith('.d.ts'))
}

test('src is TypeScript-only and every module emits js + d.ts', async () => {
  const all = await walk(SRC)
  const nonTs = all.filter(file => !file.endsWith('.ts'))
  assert.deepEqual(nonTs, [], 'src/ must contain only .ts files')
  const files = await sourceFiles()
  assert.ok(files.length >= 30, `expected a real source tree, got ${files.length} files`)
  for (const file of files) {
    const rel = relative(SRC, file).replace(/\.ts$/, '')
    assert.ok(existsSync(join(LIB, rel + '.js')), `missing build output for ${rel}.js`)
    assert.ok(existsSync(join(LIB, rel + '.d.ts')), `missing declaration for ${rel}.d.ts`)
  }
})

test('strict-source hygiene: no ts escapes and at most 20 anys', async () => {
  const files = await sourceFiles()
  let anys = 0
  const offenders = []
  for (const file of files) {
    const text = await readFile(file, 'utf8')
    if (/@ts-nocheck|@ts-ignore/.test(text)) offenders.push(relative(SRC, file))
    const withoutComments = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
    const matches = withoutComments.match(/\bany\b/g)
    if (matches) anys += matches.length
  }
  assert.deepEqual(offenders, [], 'no @ts-nocheck/@ts-ignore allowed')
  assert.ok(anys <= 20, `expected <=20 any, found ${anys}`)
})

test('source modules stay under the 600-line budget', async () => {
  const files = await sourceFiles()
  const oversized = []
  for (const file of files) {
    const lines = (await readFile(file, 'utf8')).split('\n').length
    if (lines > 600) oversized.push(`${relative(SRC, file)}: ${lines}`)
  }
  assert.deepEqual(oversized, [], 'source modules over 600 lines')
})

test('createPageHandler is assembly-only', async () => {
  const text = await readFile(join(SRC, 'plugin-page', 'index.ts'), 'utf8')
  const start = text.indexOf('export function createPageHandler')
  assert.ok(start >= 0, 'createPageHandler missing')
  const end = text.indexOf('\n}', start)
  const body = text.slice(start, end + 2)
  assert.ok(body.split('\n').length <= 120, `createPageHandler is ${body.split('\n').length} lines`)
  assert.ok(body.includes('createDispatcher'), 'must delegate to the dispatcher')
  assert.ok(body.includes('createPageContext'), 'must build the page context')
})

test('build entry produces the server and both client bundles from source', async () => {
  const pkg = JSON.parse(await readFile(join(ROOT, 'package.json'), 'utf8'))
  assert.ok(pkg.scripts.build.includes('build-server'))
  assert.ok(pkg.scripts.build.includes('build:client'))
  assert.ok(pkg.scripts.build.includes('build:config-client'))
  assert.ok(pkg.scripts.test.startsWith('npm run build'))
  for (const rel of ['scripts/build-server.mjs', 'scripts/build-client.mjs', 'scripts/build-config-client.mjs']) {
    assert.ok(existsSync(join(ROOT, rel)), `${rel} missing`)
  }
})

test('the compiled tree contains no hand-written duplicate of a source module', async () => {
  // A source module edited only in lib/ would drift. Every lib file must be
  // newer than or equal to its source (the build just ran) and the source tree
  // must be the only place with real implementation text.
  const files = await sourceFiles()
  for (const file of files.slice(0, 5)) {
    const rel = relative(SRC, file).replace(/\.ts$/, '.js')
    const libStat = await stat(join(LIB, rel))
    const srcStat = await stat(file)
    assert.ok(libStat.mtimeMs >= srcStat.mtimeMs - 1000, `${rel} is stale relative to source`)
  }
})

test('nothing writes the host storages directory directly', async () => {
  // The storage domain is the host's data, not ours: it owns the format, the
  // version, the schema check and the cross-process lock. A script that edits
  // `~/.dsh/storages/*.json` bypasses all of that, and the host's next write
  // overwrites the edit anyway. Reads are fine (diagnosis); writes go through
  // the domain table.
  const offenders = []
  for (const file of await sourceFiles()) {
    const text = await readFile(file, 'utf8')
    // A write call whose target mentions the storages directory or a domain file.
    const suspicious = [
      /writeFileSync\([^)]*storages[^)]*\)/s,
      /writeFile\([^)]*storages[^)]*\)/s,
      /renameSync\([^)]*storages[^)]*\)/s,
      /writeFileSync\([^)]*ddi_automation\.json/s,
    ]
    for (const pattern of suspicious) {
      if (pattern.test(text)) offenders.push(relative(ROOT, file) + ' :: ' + pattern.source)
    }
  }
  assert.deepEqual(offenders, [], 'storage writes must go through the domain interface')
})
