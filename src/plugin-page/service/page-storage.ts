/**
 * The page's storage seam: the task table, the run records, and the report index.
 *
 * These live in the host's `storageDomain`, not in a workspace directory, so
 * they must be read through a table that may still be opening. Keeping the
 * plumbing here leaves `createPageContext` to compose services rather than to
 * know how records are stored.
 *
 * The JSON fallback and the host domain both end up behind the same table
 * surface, which is what lets a test fixture pass a plain Map-backed table.
 */
import { join } from 'node:path'

import { listReports, type ReportRow } from '../server/index.js'

/** The structural table surface this module needs. */
export interface StorageTable {
  get(key: string): unknown
  put(key: string, value: unknown): Promise<void>
  delete(key: string): Promise<void>
  entries(): IterableIterator<[string, unknown]>
}

/** An isolated table for a caller that injected none (tests, minimal hosts). */
export function memoryTable(): StorageTable {
  const rows = new Map<string, unknown>()
  return {
    get: key => rows.get(key),
    put: async (key, value) => { rows.set(key, value) },
    delete: async key => { rows.delete(key) },
    entries: () => rows.entries(),
  }
}

/** One report-index row as the domain stores it. */
interface ReportIndexRow extends ReportRow {
  workspacePath?: string
}

/** Options the storage seam reads off the page handler options. */
export interface StorageOptions {
  workspaceRoot?: unknown
  taskTable?: unknown
  reportTable?: unknown
  runRoot?: unknown
  schedulerRoot?: unknown
  taskReady?: unknown
  listWorkspaces?: () => unknown
  tasks?: () => Promise<Array<{ workspace?: unknown }>>
}

/** The storage surface the page services use. */
export interface PageStorage {
  readonly taskTable: StorageTable
  readonly reportRoot: string
  readonly logRoot: string
  readonly runRoot: unknown
  readonly schedulerRoot: unknown
  /** Await the domain open before reading records. */
  ready(): Promise<void>
  /** Workspace roots that may own reports or run records. */
  workspaceRoots(): Promise<string[]>
  runRoots(): Promise<string[]>
  reportRoots(): Promise<string[]>
  /** Rebuild the report index from the workspaces. */
  syncReportIndex(): Promise<void>
  /** Report index rows, newest first. */
  reportIndex(): Promise<ReportRow[]>
}

/**
 * Build the storage seam for one page context.
 * @param options - the handler options (tables, workspace, readiness gate).
 */
export function createPageStorage(options: StorageOptions): PageStorage {
  const workspaceRoot = String(options.workspaceRoot || '')
  const reportRoot = join(workspaceRoot, 'reports')
  const logRoot = join(workspaceRoot, 'logs')
  const runRoot = (options.runRoot as never) ?? join(workspaceRoot, 'runs')
  const schedulerRoot = (options.schedulerRoot as never) ?? runRoot
  const fallback = memoryTable()
  const taskTable = (options.taskTable as StorageTable | undefined) ?? fallback
  const reportTable = options.reportTable as StorageTable | undefined

  const ready = async (): Promise<void> => {
    if (typeof options.taskReady === 'function') await (options.taskReady as () => Promise<void>)()
  }

  /** Distinct workspace paths: the default one plus every task's. */
  async function workspaceRoots(): Promise<string[]> {
    const roots = new Set<string>()
    if (workspaceRoot) roots.add(workspaceRoot)
    const known = new Map<string, string>()
    for (const row of (typeof options.listWorkspaces === 'function' ? options.listWorkspaces() : []) as Array<Record<string, unknown>>) {
      if (row && row.id !== undefined) known.set(String(row.id), String(row.path || ''))
    }
    try {
      for (const task of (await options.tasks?.()) ?? []) {
        const wanted = String(task.workspace || '')
        const byId = wanted ? known.get(wanted) : ''
        if (byId) { roots.add(byId); continue }
        if (wanted.startsWith('/')) roots.add(wanted)
      }
    } catch { /* a read failure must not empty the page */ }
    return [...roots]
  }

  async function runRoots(): Promise<string[]> {
    return (await workspaceRoots()).map(root => join(root, 'runs'))
  }

  /** Workspace roots that own a `reports/` directory. */
  async function reportRoots(): Promise<string[]> {
    return workspaceRoots()
  }

  async function syncReportIndex(): Promise<void> {
    if (reportTable === undefined) return
    await ready()
    for (const root of await workspaceRoots()) {
      for (const row of listReports(join(root, 'reports'))) {
        const existing = reportTable.get(row.key) as ReportIndexRow | undefined
        // Only rewrite when the body changed; the index is read far more often
        // than it is written.
        if (existing !== undefined && existing.createdAt === row.createdAt && existing.bytes === row.bytes) continue
        await reportTable.put(row.key, {
          key: row.key,
          date: row.date,
          title: row.title,
          summary: row.summary,
          category: row.category,
          createdAt: row.createdAt,
          bytes: row.bytes,
          workspacePath: root,
          file: row.file,
        })
      }
    }
  }

  async function reportIndex(): Promise<ReportRow[]> {
    if (reportTable === undefined) {
      const rows: ReportRow[] = []
      for (const root of await reportRoots()) {
        for (const row of listReports(join(root, 'reports'))) rows.push({ ...row, workspacePath: root })
      }
      return rows.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
    }
    await syncReportIndex()
    const indexed = [...reportTable.entries()]
      .map(([, value]) => (value && typeof value === 'object' ? value as ReportRow : undefined))
      .filter((row): row is ReportRow => row !== undefined)
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
    if (indexed.length > 0) return indexed
    // An index that has never been populated (first boot after upgrade) still
    // has to show the reports the workspaces already hold.
    const scanned: ReportRow[] = []
    for (const root of await reportRoots()) {
      for (const row of listReports(join(root, 'reports'))) scanned.push({ ...row, workspacePath: root })
    }
    return scanned.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
  }

  return {
    taskTable,
    reportRoot,
    logRoot,
    runRoot,
    schedulerRoot,
    ready,
    workspaceRoots,
    runRoots,
    reportRoots,
    syncReportIndex,
    reportIndex,
  }
}
