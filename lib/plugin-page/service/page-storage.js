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
import { join } from 'node:path';
import { listReports } from '../server/index.js';
/** An isolated table for a caller that injected none (tests, minimal hosts). */
export function memoryTable() {
    const rows = new Map();
    return {
        get: key => rows.get(key),
        put: async (key, value) => { rows.set(key, value); },
        delete: async (key) => { rows.delete(key); },
        entries: () => rows.entries(),
    };
}
/**
 * Build the storage seam for one page context.
 * @param options - the handler options (tables, workspace, readiness gate).
 */
export function createPageStorage(options) {
    const workspaceRoot = String(options.workspaceRoot || '');
    const reportRoot = join(workspaceRoot, 'reports');
    const logRoot = join(workspaceRoot, 'logs');
    const runRoot = options.runRoot ?? join(workspaceRoot, 'runs');
    const schedulerRoot = options.schedulerRoot ?? runRoot;
    const fallback = memoryTable();
    const taskTable = options.taskTable ?? fallback;
    const reportTable = options.reportTable;
    const ready = async () => {
        if (typeof options.taskReady === 'function')
            await options.taskReady();
    };
    /** Distinct workspace paths: the default one plus every task's. */
    async function workspaceRoots() {
        const roots = new Set();
        if (workspaceRoot)
            roots.add(workspaceRoot);
        const known = new Map();
        for (const row of (typeof options.listWorkspaces === 'function' ? options.listWorkspaces() : [])) {
            if (row && row.id !== undefined)
                known.set(String(row.id), String(row.path || ''));
        }
        try {
            for (const task of (await options.tasks?.()) ?? []) {
                const wanted = String(task.workspace || '');
                const byId = wanted ? known.get(wanted) : '';
                if (byId) {
                    roots.add(byId);
                    continue;
                }
                if (wanted.startsWith('/'))
                    roots.add(wanted);
            }
        }
        catch { /* a read failure must not empty the page */ }
        return [...roots];
    }
    async function runRoots() {
        return (await workspaceRoots()).map(root => join(root, 'runs'));
    }
    /** Workspace roots that own a `reports/` directory. */
    async function reportRoots() {
        return workspaceRoots();
    }
    async function syncReportIndex() {
        if (reportTable === undefined)
            return;
        await ready();
        for (const root of await workspaceRoots()) {
            for (const row of listReports(join(root, 'reports'))) {
                const existing = reportTable.get(row.key);
                // Only rewrite when the body changed; the index is read far more often
                // than it is written.
                if (existing !== undefined && existing.createdAt === row.createdAt && existing.bytes === row.bytes)
                    continue;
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
                });
            }
        }
    }
    async function reportIndex() {
        if (reportTable === undefined) {
            const rows = [];
            for (const root of await reportRoots()) {
                for (const row of listReports(join(root, 'reports')))
                    rows.push({ ...row, workspacePath: root });
            }
            return rows.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
        }
        await syncReportIndex();
        const indexed = [...reportTable.entries()]
            .map(([, value]) => (value && typeof value === 'object' ? value : undefined))
            .filter((row) => row !== undefined)
            .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
        if (indexed.length > 0)
            return indexed;
        // An index that has never been populated (first boot after upgrade) still
        // has to show the reports the workspaces already hold.
        const scanned = [];
        for (const root of await reportRoots()) {
            for (const row of listReports(join(root, 'reports')))
                scanned.push({ ...row, workspacePath: root });
        }
        return scanned.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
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
    };
}
