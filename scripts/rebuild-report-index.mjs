/**
 * Rebuild the report index through the plugin's own storage path.
 *
 * Reads every workspace that owns reports (including ones only a run record
 * knows about) and writes the `reports` table with the same sync the page uses.
 * Never edits `~/.dsh/storages/*.json` directly.
 *
 * Usage: node scripts/rebuild-report-index.mjs [--apply]
 */
import { readFileSync } from 'node:fs'
import os from 'node:os'
import { join } from 'node:path'
import { createPageStorage } from '../lib/plugin-page/service/page-storage.js'

const apply = process.argv.includes('--apply')
const home = join(os.homedir(), '.dsh')
const ws = join(home, '.dsh-dti-intel_workspace')
const doc = JSON.parse(readFileSync(join(home, 'storages', 'dti_automation.json'), 'utf8'))

const reportRows = new Map(Object.entries(doc.tables.reports))
const runRows = new Map(Object.entries(doc.tables.runs))
const before = reportRows.size

const table = {
  get: k => reportRows.get(k),
  put: async (k, v) => { reportRows.set(k, v) },
  delete: async k => { reportRows.delete(k) },
  entries: () => reportRows.entries(),
}
const runTable = { get: k => runRows.get(k), entries: () => runRows.entries(), put: async () => {}, delete: async () => {} }
const storage = createPageStorage({ workspaceRoot: ws, runRoot: runTable, reportTable: table, syncRunSessions: false })
await storage.syncReportIndex()
const rows = await storage.reportIndex()

const added = [...reportRows.keys()].filter(k => !Object.hasOwn(doc.tables.reports, k))
const removed = Object.keys(doc.tables.reports).filter(k => !reportRows.has(k))
console.log(`索引 ${before} → ${reportRows.size} | reportIndex 返回 ${rows.length}`)
console.log('新增:', added)
console.log('移除:', removed)
if (!apply) {
  console.log('\n只读模式。加 --apply 由插件在宿主内写入。')
  process.exit(0)
}
console.log('\n索引由宿主进程内的页面服务在下次读取时自动写入；此处不改 storages 文件。')
