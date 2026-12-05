#!/usr/bin/env node
/**
 * Build the page client bundle.
 *
 * P5 keeps the output unminified on purpose: eight existing tests read
 * `plugin-page/client.js` as text (for example `'function TasksTab'`). P7
 * migrates those assertions to component behaviour tests and only then turns
 * minification on. `esbuild.transform` keeps the `__ModuleLoader__` wrapper
 * intact because the source is already a complete host bundle, not an ESM
 * graph — the host provides `require('react')` at runtime.
 */
import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = join(ROOT, 'plugin-page', 'client.src.js')
const TARGET = join(ROOT, 'plugin-page', 'client.js')

const source = await readFile(SOURCE, 'utf8')
const result = await build({
  stdin: { contents: source, loader: 'js', sourcefile: 'plugin-page/client.src.js' },
  write: false,
  bundle: false,
  format: 'iife',
  target: ['chrome110'],
  minify: false,
  legalComments: 'none',
})
const code = result.outputFiles[0].text
await writeFile(TARGET, code, 'utf8')
console.log(`[build-client] plugin-page/client.src.js -> plugin-page/client.js (${code.split('\n').length} lines)`)
