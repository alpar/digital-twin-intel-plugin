import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { apply } from '../plugin-page/index.js'

/**
 * Cordis throws on direct context-property reads that were not declared with
 * `inject`, e.g. `ctx.credentials`. The page row must probe with `ctx.get()`
 * only; a direct read took the whole row down and left every /dti-page request
 * at 404.
 */
function guardedContext() {
  const touched = []
  const base = {
    get: name => {
      if (name === 'credentials') return undefined
      if (name === 'dtiScheduler') return undefined
      if (name === 'connection') return undefined
      return undefined
    },
    inject: (deps, fn) => {
      assert.deepEqual(deps, ['webServer'])
      return fn({
        effect: fn2 => { fn2(); return () => {} },
        webServer: {
          register: options => {
            assert.equal(options.kind, 'prefix')
            assert.equal(options.path, '/dti-page')
            assert.equal(typeof options.handler, 'function')
            return { dispose() {} }
          },
        },
        get: base.get,
        inject: (d, f) => f({ get: base.get }),
      })
    },
    logger: { info: () => {} },
  }
  return new Proxy(base, {
    get(target, prop, receiver) {
      if (prop === 'credentials' || prop === 'dtiScheduler') {
        touched.push(prop)
        throw new Error(`cannot get property "${String(prop)}" without inject`)
      }
      return Reflect.get(target, prop, receiver)
    },
  })
}

test('apply never reads inject-gated context properties', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dti-page-apply-'))
  try {
    assert.doesNotThrow(() => apply(guardedContext(), { pipelineRoot: dir }))
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('apply registers the /dti-page prefix exactly once', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dti-page-apply-'))
  let registrations = 0
  const ctx = {
    get: () => undefined,
    inject: (deps, fn) => fn({
      effect: fn2 => { fn2(); return () => {} },
      webServer: { register: () => { registrations += 1; return { dispose() {} } } },
      get: () => undefined,
      inject: (d, f) => f({ get: () => undefined }),
    }),
    logger: { info: () => {} },
  }
  try {
    apply(ctx, { pipelineRoot: dir })
    assert.equal(registrations, 1)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
