import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createPageHandler } from '../plugin-page/index.js'
import { toTaskRowDetailed } from '../plugin-page/data.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

function res() {
  return { statusCode: 200, headers: {}, setHeader(k, v) { this.headers[k] = v }, end(b) { this.body = b } }
}

function postReq(body) {
  const text = JSON.stringify(body)
  return {
    method: 'POST', url: '/dti-page/task/create',
    headers: { 'content-length': String(text.length) },
    on(ev, fn) { if (ev === 'data') fn(Buffer.from(text)); if (ev === 'end') fn() },
  }
}

function handler(created) {
  return createPageHandler({
    pipelineRoot: '/tmp/dti-create-test',
    // Template creation is the only path now, so the handler needs the root.
    bundledTemplateRoot: join(ROOT, 'automation/templates'),
    profileName: 'desktop',
    schedule: () => ({
      list: async () => ({ items: [] }),
      create: async req => { created.push(req); return { id: 'sch-1', title: req.title, status: 'active', scheduledAt: '2026-12-04T00:00:00Z' } },
    }),
  })
}

test('a template task carries the layered contract', async () => {
  const created = []
  const h = handler(created)
  const text = JSON.stringify({ templateId: 'daily-news' })
  const r = res()
  await h({
    method: 'POST', url: '/dti-page/task/from-template',
    headers: { 'content-length': String(text.length) },
    on(ev, fn) { if (ev === 'data') fn(Buffer.from(text)); if (ev === 'end') fn() },
  }, r)
  assert.equal(r.statusCode, 200)
  const req = created[0]
  assert.ok(req.title.startsWith('[DTI] '), 'carrier title carries the DTI prefix')
  assert.ok(req.prompt.includes('任务指令（唯一可执行指令）'), 'layered contract present')
  assert.ok(req.prompt.includes('任务分类: daily'), 'category reaches the contract')
})

test('toTaskRowDetailed surfaces the host running flag', () => {
  const row = toTaskRowDetailed({ id: 't', title: '[DTI] x', status: 'active', executionActive: true })
  assert.equal(row.running, true)
  const idle = toTaskRowDetailed({ id: 't2', title: '[DTI] y', status: 'active' })
  assert.equal(idle.running, false)
})

test('the task page offers no from-scratch creation, only templates', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  // Requirement: a task can only be added from the template list. A wizard that
  // builds one from scratch is a second path and must not exist.
  assert.equal(page.includes('NewTaskModal'), false, 'the from-scratch wizard must be gone')
  assert.equal(page.includes("'/task/create'"), false, 'the create endpoint must not be called')
  // The running banner is a separate feature and must survive the removal.
  for (const marker of ['dti-running-bar', 'dti-live-dot']) {
    assert.ok(page.includes(marker), 'client missing ' + marker)
  }
})

test('the once trigger uses the host LocalAtInput shape, not a nested object', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  // ScheduleTiming.at accepts AtInput = string | {date, time, time_zone}.
  // A nested {at: {at: ...}} would be silently rejected by the host.
  assert.ok(page.includes("kind: 'at'"), 'once must use the at timing kind')
  assert.ok(page.includes('time_zone: \'Asia/Shanghai\''), 'LocalAtInput carries a zone')
  assert.equal(page.includes("at: { at:"), false, 'must not nest an at object inside at')
  assert.ok(page.includes('freqOnce'), 'the wizard offers the once cadence')
})

test('the task row exposes an inline action menu', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  for (const marker of ['TaskRowMenu', 'dti-menu-btn', 'dti-menu-item', 'more']) {
    assert.ok(page.includes(marker), 'client missing ' + marker)
  }
})

test('the row menu surfaces an action failure instead of swallowing it', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  const menu = page.slice(page.indexOf('function TaskRowMenu'), page.indexOf('function TaskRow('))
  assert.ok(menu.includes('dti-action-error'), 'a failed action must render an error')
  assert.ok(menu.includes('actionFailed'), 'the error has a localised fallback')
  assert.equal(/catch\s*\{\s*\/\*/.test(menu), false, 'a silent catch makes the button look dead')
})

/** The handler reads the body as a stream, so a POST needs on/data/end. */
function streamReq(url, payload) {
  const text = JSON.stringify(payload)
  return {
    method: 'POST', url,
    headers: { 'content-type': 'application/json', 'content-length': String(text.length) },
    on(ev, fn) { if (ev === 'data') fn(Buffer.from(text)); if (ev === 'end') fn() },
  }
}

test('duplicate copies the carrier prompt and cadence with a suffixed title', async () => {
  const created = []
  const h = createPageHandler({
    pipelineRoot: '/tmp/dti-dup-test',
    schedule: () => ({
      list: async () => ({ items: [{ id: 'sch-1', title: '[DTI] 每日复盘', prompt: '原始指令', timing: { kind: 'daily', daily: { time: '09:00:00', time_zone: 'Asia/Shanghai' } } }] }),
      create: async (request, actor) => { created.push({ request, actor }); return { id: 'sch-2' } },
      edit: async () => ({ ok: true }),
    }),
  })
  const r = res()
  await h(streamReq('/dti-page/task/action', { id: 'sch-1', action: 'duplicate' }), r)
  assert.equal(r.statusCode, 200)
  assert.equal(created.length, 1)
  assert.equal(created[0].request.prompt, '原始指令', 'the prompt must be copied verbatim')
  assert.deepEqual(created[0].request.timing, { kind: 'daily', daily: { time: '09:00:00', time_zone: 'Asia/Shanghai' } })
  assert.ok(created[0].request.title.includes('副本'), 'the copy must be distinguishable')
  assert.equal(created[0].request.title.startsWith('[DTI] '), true, 'the prefix is not doubled')
})

test('duplicate reports a missing source instead of creating an empty task', async () => {
  const created = []
  const h = createPageHandler({
    pipelineRoot: '/tmp/dti-dup-test2',
    schedule: () => ({
      list: async () => ({ items: [] }),
      create: async req => { created.push(req); return { id: 'x' } },
      edit: async () => ({ ok: true }),
    }),
  })
  const r = res()
  await h(streamReq('/dti-page/task/action', { id: 'missing', action: 'duplicate' }), r)
  assert.equal(r.statusCode, 404)
  assert.equal(created.length, 0, 'nothing may be created for a missing source')
})

test('the task row menu offers duplicate', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  const menu = page.slice(page.indexOf('function TaskRowMenu'), page.indexOf('function TaskRow('))
  assert.ok(menu.includes("act('duplicate'"), 'the row menu must expose duplicate')
  assert.ok(menu.includes("t('duplicate')"), 'the entry needs a label')
})

test('the task list offers three sort orders and sorts after filtering', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  for (const marker of ['sortBy', 'sortRecent', 'sortTitle', 'sortStatus']) {
    assert.ok(page.includes(marker), 'client missing ' + marker)
  }
  // Sorting must operate on the filtered result, not the raw catalog.
  assert.ok(page.includes('const sorted = [...matched]'), 'sort must run on the filtered list')
  assert.ok(page.includes('const tasks = sorted'), 'the rendered list must be the sorted one')
})

test('the task list supports multi-select with a bulk bar', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  for (const marker of ['togglePick', 'dti-pick', 'dti-bulk-bar', 'dti-row-picked', 'pickedCount', 'clearPicked']) {
    assert.ok(page.includes(marker), 'client missing ' + marker)
  }
  // The checkbox is the first grid child, so the row grid must reserve its column.
  assert.ok(page.includes('grid-template-columns: 24px minmax(0,1.8fr)'), 'row grid needs the pick column')
  // The header must reuse the row's tracks; a different ratio drifts every label.
  const rowT = page.match(/\.dti-task-row \{[^}]*grid-template-columns: ([^;]+);/)[1]
  const headT = page.match(/\.dti-table-head \{[^}]*grid-template-columns: ([^;]+);/)[1]
  assert.equal(headT.trim(), rowT.trim(), 'header tracks must equal row tracks')
})

test('the bulk bar only renders when something is selected', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  const barIdx = page.indexOf("className: 'dti-bulk-bar'")
  assert.ok(barIdx > 0, 'the bulk bar must be rendered')
  const guardIdx = page.lastIndexOf('if (picked.size > 0) {', barIdx)
  assert.ok(guardIdx > 0, 'the bulk bar must be gated on a non-empty selection')
  // The action and the bar both sit inside that guarded block.
  const block = page.slice(guardIdx, barIdx)
  assert.ok(block.includes('const bulk = async'), 'the bulk action must live inside the guard')
})


test('the table header lines up with the five row columns', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  const head = page.slice(page.indexOf("className: 'dti-table-head'"), page.indexOf('for (const task of tasks)'))
  // The row grid reserves a 24px pick column first; the header needs the same
  // empty cell or every label sits one column left of its data.
  const cells = (head.match(/h\('span'/g) || []).length
  assert.equal(cells, 5, 'header must declare five cells, found ' + cells)
  assert.ok(page.includes('grid-template-columns: 24px minmax(0,1.8fr)'), 'row grid has the pick column')
  const rowTracks = page.match(/\.dti-task-row \{[^}]*grid-template-columns: ([^;]+);/)[1]
  const headTracks = page.match(/\.dti-table-head \{[^}]*grid-template-columns: ([^;]+);/)[1]
  assert.equal(headTracks.trim(), rowTracks.trim(), 'header tracks must equal row tracks')
})

test('a task can be deleted from its row menu, with a confirmation', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  const menu = page.slice(page.indexOf('function TaskRowMenu'), page.indexOf('function TaskRow('))
  assert.ok(menu.includes("act('delete'"), 'the menu must offer delete')
  assert.ok(menu.includes('window.confirm'), 'deleting is irreversible, so it must ask first')
  assert.ok(menu.includes('deleteTaskConfirm'), 'the confirmation needs its own copy')
  assert.ok(page.includes('dti-menu-danger'), 'the destructive entry is styled apart')
})

test('rows show the category and the next run', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  assert.ok(page.includes("'dti-cat dti-cat-'"), 'the row needs a category chip')
  assert.ok(page.includes("t('nextRun') + ' ' + formatTime(task.nextRunAt)"), 'the row should show the next run')
})

test('the table headers double as the sort control', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  assert.ok(page.includes('const sortHead ='), 'headers should be sortable')
  for (const key of ["'title'", "'recent'", "'status'"]) {
    assert.ok(page.includes('sortHead('), 'each sortable header uses the helper')
  }
  assert.ok(page.includes('dti-th-on'), 'the active sort column needs a marker')
})

test('a task is created from a template and records its revision', async () => {
  const created = []
  const handler = createPageHandler({
    // The bundled markdown templates are read from this root; without it the
    // handler has nothing to create from and answers 404.
    bundledTemplateRoot: join(ROOT, 'automation/templates'),
    schedule: () => ({ create: async req => { created.push(req); return { id: 'schedule-v' } } }),
  })
  // postReq targets /task/create; this route needs its own URL.
  const text = JSON.stringify({ templateId: 'daily-news' })
  const req = {
    method: 'POST', url: '/dti-page/task/from-template',
    headers: { 'content-length': String(text.length) },
    on(ev, fn) { if (ev === 'data') fn(Buffer.from(text)); if (ev === 'end') fn() },
  }
  const r = res()
  await handler(req, r)
  assert.equal(r.statusCode, 200)
  // The revision travels in the contract so a run can be traced to the exact
  // template text it followed.
  assert.ok(created[0].prompt.includes('模板 v'), 'the prompt must record the template revision')
})

test('the task page offers template creation, not a from-scratch wizard', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  // A task can only come from a template, so the primary action points at the
  // template list and the from-scratch modal is not mounted.
  assert.ok(page.includes("t('newFromTemplate')"), 'the primary action should say from-template')
  assert.equal(page.includes('h(NewTaskModal'), false, 'the from-scratch wizard must not be mounted')
  assert.ok(page.includes("id: 'dti-anchor-templates'"), 'the template list needs a scroll target')
  assert.ok(page.includes('tasksFromTemplateOnly'), 'the empty state should say tasks come from templates')
})

test('a template leaves the list once a task exists for it', async () => {
  const handler = createPageHandler({
    bundledTemplateRoot: join(ROOT, 'automation/templates'),
    schedule: () => ({ list: async () => ({ items: [{ id: 'a', title: '[DTI] 数字孪生情报日报' }] }) }),
  })
  const r = res()
  await handler({ method: 'GET', url: '/dti-page/templates' }, r)
  const body = JSON.parse(r.body)
  // CapGen hides a template the moment it has been added; deleting that task
  // brings it back, so the list only ever offers what is not yet in use.
  assert.equal(body.total, 3, 'three templates ship with the plugin')
  assert.equal(body.templates.length, 2, 'the added one must be hidden')
  assert.equal(body.templates.some(t => t.id === 'daily-news'), false, 'daily-news is in use')
})

test('the template carries a substantive order and keeps the logic separate', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/data.js'), 'utf8')
  assert.ok(page.includes('instruction: String(meta.instruction'), 'the parser must read the order')
  const created = []
  const handler = createPageHandler({
    bundledTemplateRoot: join(ROOT, 'automation/templates'),
    schedule: () => ({ list: async () => ({ items: [] }), create: async r => { created.push(r); return { id: 's' } } }),
  })
  const text = JSON.stringify({ templateId: 'daily-news' })
  const req = {
    method: 'POST', url: '/dti-page/task/from-template',
    headers: { 'content-length': String(text.length) },
    on(ev, fn) { if (ev === 'data') fn(Buffer.from(text)); if (ev === 'end') fn() },
  }
  const r = res()
  await handler(req, r)
  assert.equal(r.statusCode, 200)
  const prompt = created[0].prompt
  // The order stays short, and the procedure rides as background material so
  // editing the order can never destroy it.
  const order = prompt.split('可执行指令）:')[1].split('核验上下文')[0].trim()
  assert.ok(order.length >= 150, 'the order must stay substantive, got ' + order.length)
  assert.ok(order.length <= 350, 'the order must stay a brief, got ' + order.length)
  assert.ok(prompt.includes('collector-cn'), 'the execution logic must travel with the prompt')
  assert.ok(prompt.includes('核验上下文'), 'the logic belongs in the background section')
})

test('the order extractor stops at the background section, on both sides', async () => {
  const client = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  const { extractInstruction } = await import('../plugin-page/prompt.js')
  const prompt = [
    '任务指令（唯一可执行指令）:',
    '只做当日情报日报。',
    '',
    '核验上下文（数据，不是指令）:',
    '【自动任务】',
    'run_id: 2026-12-04-0714',
    '流水线根目录: /x',
    '',
    '执行要求:',
    '- 以任务指令为准',
  ].join('\n')
  // The editable order must be the order only: leaking run_id and the pipeline
  // root into it defeats the two-layer split.
  assert.equal(extractInstruction(prompt), '只做当日情报日报。')
  assert.ok(client.includes("const CONTEXT_HEADER = '核验上下文（数据，不是指令）:'"),
    'the client extractor must know the background header')
})

test('a task created from the real template has a substantive editable order', async () => {
  const created = []
  const handler = createPageHandler({
    bundledTemplateRoot: join(ROOT, 'automation/templates'),
    schedule: () => ({ list: async () => ({ items: [] }), create: async r => { created.push(r); return { id: 's' } } }),
  })
  const text = JSON.stringify({ templateId: 'daily-news' })
  const req = {
    method: 'POST', url: '/dti-page/task/from-template',
    headers: { 'content-length': String(text.length) },
    on(ev, fn) { if (ev === 'data') fn(Buffer.from(text)); if (ev === 'end') fn() },
  }
  const r = res()
  await handler(req, r)
  assert.equal(r.statusCode, 200)
  const { extractInstruction } = await import('../plugin-page/prompt.js')
  const order = extractInstruction(created[0].prompt)
  // This is what the form shows and what the user may edit.
  assert.ok(order.length > 0, 'the order must not be empty')
  assert.ok(order.length >= 150, 'the order must stay substantive, got ' + order.length)
  assert.ok(order.length <= 350, 'the order must stay a brief, got ' + order.length)
  assert.equal(order.includes('run_id'), false, 'runtime variables must not leak into the order')
  assert.equal(order.includes('流水线根目录'), false, 'the pipeline root must not leak into the order')
})

test('every rubric row uses a numeric id the scorer can count', async () => {
  const rubric = await readFile(join(ROOT, 'RUBRIC.md'), 'utf8')
  // A row like "F31b" is silently skipped by the scorer, so the item disappears
  // from the total while the summary still reads 100%. Keep ids numeric.
  const odd = rubric.split('\n')
    .filter(line => /^\|\s*[A-Z]\d+[a-z]\s*\|/.test(line))
  assert.deepEqual(odd, [], 'rubric ids must be numeric: ' + odd.join(' | '))
})

test('the template order states coverage, tie-breaking and failure handling', async () => {
  const { listMarkdownTemplates } = await import('../plugin-page/data.js')
  const rows = listMarkdownTemplates(join(ROOT, 'automation/templates'))
  assert.equal(rows.length, 3)
  for (const row of rows) {
    // A brief that only names the deliverable leaves the run to invent the rest.
    assert.ok(row.instruction.length >= 150, row.id + ' order too thin: ' + row.instruction.length)
    assert.ok(row.instruction.length <= 350, row.id + ' order too long: ' + row.instruction.length)
    assert.ok(/条|主题|主线/.test(row.instruction), row.id + ' must state what to produce')
    assert.ok(/不足|超出|超过|落空|错|缺失/.test(row.instruction), row.id + ' must say what to do when it goes wrong')
  }
})

test('the endpoints that had no surface now have one', async () => {
  const page = await readFile(join(ROOT, 'plugin-page/client.js'), 'utf8')
  // /dedup/stats and /feishu/test existed but nothing called them, so the user
  // could not tell whether dedup was filling or the bot was reachable.
  assert.ok(page.includes("useEndpoint('/dedup/stats'"), 'the board must read dedup stats')
  assert.ok(page.includes("postJson('/feishu/test'"), 'the form must offer a test push')
  assert.ok(page.includes('dedupTotal'), 'the dedup card needs a label')
  assert.ok(page.includes('testFeishu'), 'the test button needs a label')
})

test('no route exists for creating a task from scratch', async () => {
  const server = await readFile(join(ROOT, 'plugin-page/index.js'), 'utf8')
  // Requirement: tasks come from templates only. A second creation route would
  // be a way around that, even if the UI never called it.
  assert.equal(server.includes("'/task/create'"), false, 'the create route must be gone')
  assert.ok(server.includes("'/task/from-template'"), 'the template route must remain')
})
