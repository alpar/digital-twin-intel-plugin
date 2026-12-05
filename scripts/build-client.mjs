#!/usr/bin/env node
/**
 * Build the page client bundle from ordered source fragments.
 *
 * P7 splits the single-file page client into `plugin-page/client-src/*.js`.
 * The fragments share one factory closure: sorting them by filename and
 * concatenating them reproduces the original program text. `client.src.js` is
 * the readable assembly product kept for the source-text tests; `client.js` is
 * the minified bundle the host actually loads.
 *
 * `esbuild.transform` keeps the `__ModuleLoader__` wrapper intact because the
 * source is already a complete host bundle, not an ESM graph — the host
 * provides `require('react')` at runtime.
 */
import { build } from 'esbuild'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE_DIR = join(ROOT, 'plugin-page', 'client-src')
const SOURCE = join(ROOT, 'plugin-page', 'client.src.js')
const TARGET = join(ROOT, 'plugin-page', 'client.js')

const fragments = (await readdir(SOURCE_DIR))
  .filter(name => name.endsWith('.js'))
  .sort()

if (fragments.length === 0) {
  throw new Error('[build-client] plugin-page/client-src has no .js fragments')
}

const parts = []
for (const name of fragments) {
  parts.push((await readFile(join(SOURCE_DIR, name), 'utf8')).replace(/\n+$/, ''))
}

// The blank line between fragments keeps the assembled source readable while
// remaining semantically identical inside the shared factory closure.
const source = parts.join('\n\n') + '\n'
await writeFile(SOURCE, source, 'utf8')

const result = await build({
  stdin: { contents: source, loader: 'js', sourcefile: 'plugin-page/client.src.js' },
  write: false,
  bundle: false,
  format: 'iife',
  target: ['chrome110'],
  minify: true,
  legalComments: 'none',
})
const code = result.outputFiles[0].text
await writeFile(TARGET, code, 'utf8')
console.log(`[build-client] ${fragments.length} fragments -> plugin-page/client.src.js (${source.split('\n').length} lines) -> plugin-page/client.js (${code.split('\n').length} lines)`)
