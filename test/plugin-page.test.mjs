import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

test('daily page registers a sidebar row and a main panel under one id', async () => {
  const client = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  assert.match(client, /const PANEL_ID = 'dti-daily'/)
  assert.ok(client.includes("'sidebar.panellist'"), 'sidebar row missing')
  assert.ok(client.includes("name: 'main'"), 'main panel missing')
  // The row id and the panel key must be the same value or clicking the icon opens nothing.
  assert.equal((client.match(/PANEL_ID/g) || []).length >= 3, true, 'PANEL_ID should be reused, not retyped')
})

test('sidebar glyph renders the icon as the row child, not inside a wrapper', async () => {
  const client = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  const body = client.slice(client.indexOf('function DtiPanelIcon'), client.indexOf('function TabBar'))
  assert.ok(body.includes('IconClockOutlineRegular'), 'glyph missing')
  assert.ok(body.includes('size'), 'glyph must honour the size the sidebar asks for')
  assert.equal(/<div|<span/.test(body), false, 'a wrapper lifts the glyph above the label')
})

test('the page exposes the three requested tabs', async () => {
  const client = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  for (const tab of ["'list'", "'tasks'", "'logs'"]) {
    assert.ok(client.includes(tab), 'tab missing: ' + tab)
  }
})

test('client bundle row is a path-like literal in the patch', async () => {
  const patch = await readFile(join(ROOT, 'cordis.patch.yml'), 'utf8')
  const row = /- id: dti-daily-page\n\s+name: '([^']+)'/.exec(patch)
  assert.ok(row, 'dti-daily-page row missing from cordis.patch.yml')
  const name = row[1]
  // A subpath specifier is silently dropped: profile boots, UI never appears, nothing logged.
  assert.ok(name.startsWith('./') || name.startsWith('file:') || name.startsWith('/'),
    'row name must be path-like, got: ' + name)
  assert.equal(name.includes('!!js'), false, 'row name is not interpolated')
})

test('settings card groups every field into a tab', async () => {
  const client = await readFile(join(ROOT, 'lib/client.js'), 'utf8')
  assert.ok(client.includes('SegmentedControl'), 'settings must use a segmented control')
  for (const tab of ['push', 'feishu', 'report', 'quiet']) {
    assert.ok(client.includes("panel('" + tab + "'"), 'missing panel: ' + tab)
  }
  // Every config field must appear inside some group, otherwise it silently disappears.
  const fields = ['pushEnabled','pushChannels','pushTimeoutMs','pushRetryCount','quietHoursStart','quietHoursEnd',
    'feishuAppId','feishuAppSecretRef','feishuHomeChatId','feishuDomain','feishuAtAll',
    'reportLimit','dedupWindowDays','autoPublish','notifyOnFailure','dailySchedule','weeklySchedule']
  for (const field of fields) {
    // Field must be read from the draft; the setter shape varies for list fields.
    const rendered = client.includes("draft." + field) || client.includes("set('" + field + "')")
    assert.ok(rendered, 'field not rendered: ' + field)
  }
})

test('save error surfaces the real message instead of throwing', async () => {
  const client = await readFile(join(ROOT, 'lib/client.js'), 'utf8')
  // A stray "+ +" used to make the catch block throw a TypeError of its own.
  assert.equal(client.includes('+  + '), false, 'stray concatenation operator')
  assert.ok(client.includes("card.saveFailed"), 'save failure must be reported')
})
