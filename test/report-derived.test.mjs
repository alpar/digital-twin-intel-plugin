import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { listReports } from '../lib/plugin-page/server/reports.js'

test('report derivations are cached until the file actually changes', async () => {
  // The list runs on every board request; re-parsing every body each time is
  // the cost this cache removes. A real change must still come through.
  const dir = await mkdtemp(join(tmpdir(), 'ddi-reports-'))
  try {
    const file = join(dir, '2026-12-08-demo.md')
    await writeFile(file, '# 📰 第一版标题\n\n共 3 条\n\n正文内容足够长的一行文字。\n', 'utf8')
    const first = listReports(dir)
    assert.equal(first.length, 1)
    assert.ok(first[0].title.includes('第一版标题'))

    const again = listReports(dir)
    assert.equal(again[0].title, first[0].title, 'unchanged content reuses the derivation')

    await writeFile(file, '# 📰 第二版标题\n\n共 5 条\n\n更新后的正文内容足够长。\n', 'utf8')
    const changed = listReports(dir)
    assert.ok(changed[0].title.includes('第二版标题'), 'a changed file must not serve a stale title')
    assert.equal(changed[0].items, 5)
  } finally { await rm(dir, { recursive: true, force: true }) }
})
