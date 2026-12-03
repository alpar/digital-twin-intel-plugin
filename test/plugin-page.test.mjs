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

test('the settings card injects one stylesheet built from host tokens', async () => {
  const client = await readFile(join(ROOT, 'lib/client.js'), 'utf8')
  assert.ok(client.includes("document.createElement('style')"), 'stylesheet must be injected')
  assert.ok(client.includes('dti-config-style'), 'style tag needs a stable id to stay single')
  // Every colour must come from a host token, never a literal: a hardcoded hex
  // breaks the light/dark switch and the theme check.
  const css = client.slice(client.indexOf('const CSS ='), client.indexOf('function ensureStyle'))
  assert.equal(/#[0-9a-fA-F]{3,6}/.test(css), false, 'literal hex colour in the settings stylesheet')
  assert.ok(css.includes('var(--dsw-alias-label-primary)'), 'must use the host label token')
  assert.ok(css.includes('0.5px solid var(--dsw-alias-border-l2)'), 'field separators must use the 0.5px border token')
})

test('boolean settings use the host Switch, not a raw checkbox', async () => {
  const client = await readFile(join(ROOT, 'lib/client.js'), 'utf8')
  assert.ok(client.includes('Switch'), 'Switch must be imported')
  assert.equal(/type: 'checkbox'/.test(client), false, 'raw checkbox left in the settings card')
})

test('short numeric fields sit in an auto-fit grid', async () => {
  const client = await readFile(join(ROOT, 'lib/client.js'), 'utf8')
  assert.ok(client.includes('repeat(auto-fit, minmax(160px, 1fr))'), 'numeric grid missing')
  assert.ok(client.includes("className: 'dti-grid'"), 'grid class not used')
})

test('the page reuses the same design tokens as the settings card', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  const css = page.slice(page.indexOf('const CSS ='), page.indexOf('function ensureStyle'))
  assert.equal(/#[0-9a-fA-F]{3,6}/.test(css), false, 'literal hex colour in the page stylesheet')
  for (const token of ['--dsw-alias-label-primary', '--dsw-alias-label-secondary', '--dsw-alias-label-tertiary', '--dsw-alias-border-l2', '--dsw-alias-bg-base']) {
    assert.ok(css.includes('var(' + token + ')'), 'page stylesheet missing token: ' + token)
  }
  assert.ok(page.includes('SegmentedControl'), 'page tabs should reuse the host SegmentedControl')
})

test('the settings card hides the host rows it replaces', async () => {
  const client = await readFile(join(ROOT, 'lib/client.js'), 'utf8')
  // Without this the profile rows render under our card and the page shows each field twice.
  assert.ok(client.includes('section[data-plugin-rows]'), 'host rows must be hidden')
  assert.ok(client.includes(':has(.dti-config-card)'), 'hide rule must key on our card')
})

test('markdown rendering cannot inject HTML', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  // The only safe shape: escape the source, then build React elements. Any use of
  // dangerouslySetInnerHTML would turn a report into an XSS vector.
  assert.equal(page.includes('dangerouslySetInnerHTML'), false, 'raw HTML injection point')
  assert.ok(page.includes('function escapeHtml'), 'source must be escaped first')
  for (const pair of [["&", "&amp;"], ["<", "&lt;"], [">", "&gt;"], ['"', "&quot;"]]) {
    assert.ok(page.includes("replace(/" + pair[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "/g, '" + pair[1] + "')") || page.includes('&' + pair[1].slice(1)),
      'escapeHtml must handle ' + pair[0])
  }
  assert.ok(page.includes('renderMarkdown'), 'markdown renderer missing')
  // Links must not leak the opener.
  assert.ok(page.includes("rel: 'noopener noreferrer'"), 'external links need rel=noopener')
})

test('log timestamps are formatted, not raw ISO', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  assert.ok(page.includes('function formatTime'), 'formatTime missing')
  assert.ok(page.includes('formatTime(file.modifiedAt)'), 'log file times must be formatted')
})

test('locale files are exported so the host can read the display name', async () => {
  const pkg = JSON.parse(await readFile(join(ROOT, 'package.json'), 'utf8'))
  // readPluginMeta resolves <pkg>/locale/<lang>.json through the exports map.
  // Without this wildcard the host silently falls back to the package name, so
  // the plugin list keeps showing "@dti/digital-twin-intel" no matter what the
  // locale files contain.
  assert.ok(pkg.exports['./locale/*.json'], 'exports must map ./locale/*.json')
  for (const lang of ['zh', 'en']) {
    const dict = JSON.parse(await readFile(join(ROOT, 'locale', lang + '.json'), 'utf8'))
    assert.ok(dict.meta, lang + '.json must carry a meta block')
    assert.equal(typeof dict.meta.title, 'string', lang + '.json meta.title missing')
    assert.ok(dict.meta.title.length > 0, lang + '.json meta.title empty')
  }
  // English is the file the host reads first; without it the whole lookup is skipped.
  const en = JSON.parse(await readFile(join(ROOT, 'locale/en.json'), 'utf8'))
  assert.ok(en.meta.title.includes('Digital Twin'), 'en title must be present')
})
