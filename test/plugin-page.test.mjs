import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { readFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const data = await import(join(ROOT, 'plugin-page/data.js'))
const host = await import(join(ROOT, 'plugin-page/index.js'))

function fixture() {
  const dir = mkdtempSync(join(tmpdir(), 'dti-page-'))
  mkdirSync(join(dir, 'reports'), { recursive: true })
  mkdirSync(join(dir, 'logs'), { recursive: true })
  writeFileSync(join(dir, 'reports/2026-12-03-digital-twin-intel.md'),
    '# 数字孪生·物理AI·世界模型 行业情报 2026-12-03 📰\n\n> 2026-12-03 | 共 16 条 | 数据源：RSS\n')
  writeFileSync(join(dir, 'reports/2026-12-02-digital-twin-intel.md'),
    '# 数字孪生·物理AI·世界模型 行业情报 2026-12-02\n\n> 2026-12-02 | 共 23 条\n')
  writeFileSync(join(dir, 'reports/notes.txt'), 'not a report')
  writeFileSync(join(dir, 'logs/operation-log.md'),
    '# 运行日志\n\n## 2026-12-02 导入\n\n- 导入完成\n- 采集冒烟通过\n\n## 2026-12-03 实跑\n\n- 产出 16 条\n')
  writeFileSync(join(dir, 'logs/collect-2026-12-03.log'), 'x'.repeat(2048))
  return dir
}

test('listReports reads dated reports newest first and skips other files', () => {
  const dir = fixture()
  try {
    const rows = data.listReports(join(dir, 'reports'))
    assert.equal(rows.length, 2, 'only dated reports should be listed')
    assert.equal(rows[0].date, '2026-12-03')
    assert.equal(rows[0].items, 16)
    assert.equal(rows[1].items, 23)
    assert.ok(rows[0].title.includes('数字孪生'))
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('reportItemCount returns 0 when the summary line is missing', () => {
  assert.equal(data.reportItemCount('# t\n\nno summary'), 0)
  assert.equal(data.reportItemCount('共 7 条'), 7)
})

test('readReport rejects a path traversal attempt', () => {
  const dir = fixture()
  try {
    assert.equal(data.readReport(join(dir, 'reports'), '../../etc/passwd'), undefined)
    assert.equal(data.readReport(join(dir, 'reports'), '2026-12-03').startsWith('#'), true)
    assert.equal(data.readReport(join(dir, 'reports'), '2020-01-01'), undefined)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('parseOperationLog splits headings into entries, newest first', () => {
  const entries = data.parseOperationLog('# log\n\n## A\n\n- one\n- two\n\n## B\n\n- three\n')
  assert.equal(entries.length, 2)
  assert.equal(entries[0].heading, 'B', 'newest entry first')
  assert.deepEqual(entries[0].details, ['three'])
  assert.deepEqual(entries[1].details, ['one', 'two'])
})

test('filterDtiTasks keeps only plugin-owned tasks', () => {
  const rows = data.filterDtiTasks([
    { id: '1', title: '[DTI] daily', status: 'active' },
    { id: '2', title: 'unrelated', status: 'active' },
    { id: '3', title: '[DTI] weekly' },
  ])
  assert.equal(rows.length, 2)
  assert.equal(rows[0].id, '1')
  assert.equal(rows[0].status, 'active')
})

test('the route serves reports, a single report and logs', async () => {
  const dir = fixture()
  try {
    const handler = host.createPageHandler({ pipelineRoot: dir })
    const call = async url => {
      const res = { statusCode: 0, body: null, setHeader() {}, end(b) { this.body = JSON.parse(b) } }
      await handler({ method: 'GET', url }, res)
      return res
    }
    const list = await call('/dti-page/reports')
    assert.equal(list.statusCode, 200)
    assert.equal(list.body.reports.length, 2)

    const one = await call('/dti-page/report?date=2026-12-03')
    assert.equal(one.statusCode, 200)
    assert.ok(one.body.markdown.includes('16 条'))

    const missing = await call('/dti-page/report?date=1999-01-01')
    assert.equal(missing.statusCode, 404)

    const logs = await call('/dti-page/logs')
    assert.equal(logs.statusCode, 200)
    assert.equal(logs.body.entries.length, 2)
    assert.equal(logs.body.files.length, 2)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('the route rejects non-GET and unknown paths', async () => {
  const dir = fixture()
  try {
    const handler = host.createPageHandler({ pipelineRoot: dir })
    const post = { statusCode: 0, body: null, setHeader() {}, end(b) { this.body = JSON.parse(b) } }
    await handler({ method: 'POST', url: '/dti-page/reports' }, post)
    assert.equal(post.statusCode, 405)

    const unknown = { statusCode: 0, body: null, setHeader() {}, end(b) { this.body = JSON.parse(b) } }
    await handler({ method: 'GET', url: '/dti-page/nope' }, unknown)
    assert.equal(unknown.statusCode, 404)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('an authorizer that throws fails closed as 401', async () => {
  const dir = fixture()
  try {
    const handler = host.createPageHandler({ pipelineRoot: dir, authorize: () => { throw new Error('boom') } })
    const res = { statusCode: 0, body: null, setHeader() {}, end(b) { this.body = JSON.parse(b) } }
    await handler({ method: 'GET', url: '/dti-page/reports' }, res)
    assert.equal(res.statusCode, 401)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('client and host agree on the route prefix', async () => {
  const client = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  assert.ok(client.includes("const PAGE_ROUTE = '/dti-page'"), 'client route drifted')
  assert.equal(host.PAGE_ROUTE, '/dti-page')
})

test('the page fetches every tab from the host route', async () => {
  const client = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  for (const path of ["'/reports'", "'/tasks'", "'/logs'", "'/report?date='"]) {
    assert.ok(client.includes(path), 'client does not fetch ' + path)
  }
  assert.equal(client.includes('props.tasks'), false, 'page must not read injected props that nothing fills')
})

test('volatile settings are unwrapped before use', async () => {
  // .volatile() resolves to a wrapper with get(); a bare read yields "[object Object]"
  // and every file lookup silently misses. This bit us once in production.
  const host = await import(join(ROOT, 'plugin-page/index.js'))
  assert.equal(typeof host.readSetting, 'function', 'readSetting must be exported for the test')
  assert.equal(host.readSetting({ root: { get: () => '/tmp/x' } }, 'root', '/fallback'), '/tmp/x')
  assert.equal(host.readSetting({ root: '/tmp/y' }, 'root', '/fallback'), '/tmp/y')
  assert.equal(host.readSetting({}, 'root', '/fallback'), '/fallback')
  assert.equal(host.readSetting({ root: '' }, 'root', '/fallback'), '/fallback')
})
