/**
 * Runs tab data: run state normalization, history/wave/scheduler reads and the
 * dashboard summary. Heatmap/health/notice aggregates live in insights.ts.
 *
 * Everything derives from records on disk; missing or torn files read as an
 * empty result so the status endpoint is always answerable.
 */
import { appendFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { normalizeRunStatus } from '../../automation/lib/run-status.js';
import { canonRuns } from './run-model.js';
/** Human labels for the canonical run states (CapGen seven-state parity). */
export const RUN_STATE_LABELS = {
    queued: 'queued', starting: 'starting', running: 'running',
    succeeded: 'succeeded', failed: 'failed', canceled: 'canceled',
    timed_out: 'timed_out', blocked_requires_user: 'needs_user',
    unknown_after_restart: 'unknown', skipped_overlap: 'skipped',
    missed: 'missed', unknown: 'unknown',
};
/** Map a stored run to its canonical state plus a stable UI label. */
export function runStateOf(run) {
    const status = normalizeRunStatus(run?.status);
    return { status, label: RUN_STATE_LABELS[status] ?? 'unknown' };
}
/** Filter runs by canonical state and trigger window (days back from `now`). */
export function filterRuns(runs, options = {}) {
    const state = String(options.state || 'all');
    // days=0 means "all time"; only clamp when a positive window was requested.
    const requestedDays = Number(options.days) || 0;
    const days = requestedDays > 0 ? Math.max(1, Math.min(120, requestedDays)) : 0;
    const taskId = String(options.taskId || '');
    const now = options.now ? new Date(options.now) : new Date();
    const cutoff = days > 0 ? now.getTime() - days * 86400000 : -Infinity;
    // The UI's active/failed chips are buckets, not literal statuses: the
    // counts already use these buckets, so the filter must use the same ones or
    // "进行中 1" would open an empty list.
    const statusBucket = {
        active: ['queued', 'starting', 'running'],
        failed: ['failed', 'timed_out', 'canceled', 'blocked_requires_user', 'unknown_after_restart'],
    };
    return canonRuns(runs).filter(run => {
        if (taskId && String(run.taskId || '') !== taskId)
            return false;
        const { status } = runStateOf(run);
        if (state !== 'all') {
            const bucket = statusBucket[state];
            if (bucket === undefined ? status !== state : !bucket.includes(status))
                return false;
        }
        const at = Date.parse(run.startedAt);
        if (days > 0 && Number.isFinite(at) && at < cutoff)
            return false;
        return true;
    });
}
/**
 * Per-state counts over a task/day window, for the Runs page filter chips.
 * State is the normalized canonical state, so aliases never split a bucket.
 */
export function runCounts(runs, options = {}) {
    const requestedDays = Number(options.days) || 0;
    const days = requestedDays > 0 ? Math.max(1, Math.min(120, requestedDays)) : 0;
    const taskId = String(options.taskId || '');
    const now = options.now ? new Date(options.now) : new Date();
    const cutoff = days > 0 ? now.getTime() - days * 86400000 : -Infinity;
    const counts = { all: 0, active: 0, succeeded: 0, failed: 0 };
    for (const run of canonRuns(runs)) {
        if (taskId && String(run.taskId || '') !== taskId)
            continue;
        const at = Date.parse(run.startedAt);
        if (days > 0 && Number.isFinite(at) && at < cutoff)
            continue;
        const { status } = runStateOf(run);
        counts.all += 1;
        if (['queued', 'starting', 'running'].includes(status))
            counts.active += 1;
        else if (status === 'succeeded')
            counts.succeeded += 1;
        else if (['failed', 'timed_out', 'canceled', 'blocked_requires_user', 'unknown_after_restart'].includes(status))
            counts.failed += 1;
    }
    return counts;
}
/** Detail projection for one run: every stored field, normalized once. */
export function runDetail(runs, key) {
    const rows = canonRuns(runs);
    return rows.find(run => String(run.sessionId || '') === key || String(run.taskId || '') === key);
}
const RUN_HISTORY_CACHE = new Map();
/**
 * Read every run record from the storage-domain `runs` table.
 *
 * Run records are persistent data and live only in the domain. This used to
 * accept a directory and parse `runs.jsonl` as well, which meant two sources of
 * truth: a scheduled run wrote the table while a manually triggered one wrote
 * the file, so the page showed only half the history. One source now.
 * @param runTable - the domain's `runs` table.
 * @param limit - maximum rows to return, newest first.
 * @returns normalized rows, newest first.
 */
export function readRunHistory(runTable, limit = 40) {
    if (runTable === undefined || typeof runTable.entries !== 'function')
        return [];
    const rows = [];
    for (const [, value] of runTable.entries()) {
        if (!value || typeof value !== 'object')
            continue;
        rows.push(normalizeRun(value));
    }
    rows.sort((a, b) => (a.startedAt < b.startedAt ? 1 : a.startedAt > b.startedAt ? -1 : 0));
    return rows.slice(0, Math.max(1, Number(limit) || 40));
}
function normalizeRun(row) {
    return {
        runId: String(row.runId ?? ''),
        taskId: String(row.taskId ?? ''),
        title: String(row.title ?? ''),
        // Keep the raw status here — callers may rely on the original value. The
        // dashboard/heatmap/alerts normalize aliases at their entry (canonRuns), so
        // success/passed/succeeded still land in one bucket without rewriting storage.
        status: String(row.status ?? 'unknown'),
        startedAt: String(row.startedAt ?? ''),
        finishedAt: String(row.finishedAt ?? ''),
        durationMs: Number(row.durationMs ?? 0),
        steps: Number(row.steps ?? 0),
        toolCalls: Number(row.toolCalls ?? 0),
        errorCount: Number(row.errorCount ?? 0),
        trigger: String(row.trigger ?? ''),
        sessionId: String(row.sessionId ?? ''),
        message: String(row.message ?? ''),
        // Per-error detail (severity + message + code) the runner captures, so the
        // Runs page can expand a run into an error list instead of one summary line.
        errors: Array.isArray(row.errors)
            ? row.errors.map(item => {
                const error = (item && typeof item === 'object' ? item : {});
                return {
                    at: String(error.at || ''),
                    phase: String(error.phase || ''),
                    severity: String(error.severity || 'error'),
                    message: String(error.message || ''),
                    code: String(error.code || ''),
                    ...(typeof error.tool === 'string' && error.tool.length > 0 ? { tool: error.tool } : {}),
                    ...(typeof error.callId === 'string' && error.callId.length > 0 ? { callId: error.callId } : {}),
                    ...(typeof error.call === 'string' && error.call.length > 0 ? { call: error.call } : {}),
                };
            }).filter(item => item.message.length > 0)
            : [],
        // The runner records these richer fields; keep them for the expanded view
        // instead of throwing away useful execution facts in normalization.
        waves: Array.isArray(row.waves) ? row.waves : [],
        roles: Array.isArray(row.roles) ? row.roles : [],
        runtime: row.runtime && typeof row.runtime === 'object' ? row.runtime : {},
        delivery: row.delivery && typeof row.delivery === 'object' ? row.delivery : undefined,
    };
}
/**
 * Wave-level history for one run. The engine records each wave as a line in
 * <runRoot>/<runId>/waves.jsonl (append-only). The page only needs a read path
 * here; the runner owns the writes (see automation/lib/run-record.js).
 *
 * `runKey` may be a runId (the directory name), or a sessionId/taskId that
 * runs.jsonl can resolve back to a runId — the route does not force the caller
 * to know which. Missing, torn or traversal-shaped inputs read as an empty list
 * so the page degrades instead of throwing. Rows come back in wave order, which
 * is the order the runner executes them in.
 */
/**
 * Wave-level history for one run. The engine records each wave as a line in
 * <runRoot>/<runId>/waves.jsonl (append-only). The page only needs a read path
 * here; the runner owns the writes (see automation/lib/run-record.js).
 *
 * `runKey` may be a runId (the directory name), or a sessionId/taskId that
 * runs.jsonl can resolve back to a runId — the route does not force the caller
 * to know which. Missing, torn or traversal-shaped inputs read as an empty list
 * so the page degrades instead of throwing. Rows come back in wave order, which
 * is the order the runner executes them in.
 */
/**
 * Find one run's record in the table by runId, sessionId or taskId.
 * @param table - the run-record table.
 * @param key - any of those three identifiers.
 * @returns the matching record, or undefined.
 */
function resolveRunRow(table, key) {
    const direct = table.get(key);
    if (direct !== undefined)
        return direct;
    for (const [, value] of table.entries()) {
        if (!value || typeof value !== 'object')
            continue;
        const row = value;
        if (row.runId === key || row.sessionId === key || row.taskId === key)
            return value;
    }
    return undefined;
}
export function readWaveHistory(runTable, runKey) {
    const key = String(runKey ?? '').trim();
    // A path segment, never a path: reject separators and dot segments outright.
    if (!key || key === '.' || key === '..' || key.includes('/') || key.includes('\\'))
        return [];
    if (runTable === undefined || typeof runTable.get !== 'function')
        return [];
    // The domain keeps a run's wave and agent layers inside its own record, so
    // there is no per-run directory to open and no second file format to parse.
    const row = resolveRunRow(runTable, key);
    const waves = row && Array.isArray(row.waves)
        ? row.waves
        : [];
    return waves.filter(w => w && typeof w === 'object');
}
/**
 * Scheduler state the automation plugin persists to <runRoot>/scheduler.json
 * ({ lastFiredAt: {taskId: iso}, leases: {taskId: {runId, startedAt}} }). The
 * page shows this snapshot; it never drives the scheduler. Missing or torn
 * files read as empty maps so the status endpoint is always answerable.
 */
export function readSchedulerState(schedulerTable) {
    // Scheduler watermarks live in the domain's own `scheduler` table; the run
    // table carries no scheduler document and there is no file to fall back to.
    if (schedulerTable === undefined || typeof schedulerTable.get !== 'function') {
        return { lastFiredAt: {}, leases: {} };
    }
    const state = schedulerTable.get('state');
    if (!state || typeof state !== 'object')
        return { lastFiredAt: {}, leases: {} };
    const asMap = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value : {});
    return {
        lastFiredAt: asMap(state.lastFiredAt),
        leases: asMap(state.leases),
    };
}
/** Dashboard counters for the overview tab; every number is derived, never guessed. */
export function summarize(reports, runs, tasks) {
    const rows = canonRuns(runs);
    const today = new Date().toISOString().slice(0, 10);
    const todayRuns = rows.filter(run => String(run.startedAt ?? '').slice(0, 10) === today);
    const ok = rows.filter(run => run.status === 'succeeded').length;
    return {
        reportCount: reports.length,
        latestReport: (reports[0]?.date ?? ''),
        latestReportItems: (reports[0]?.items ?? 0),
        taskCount: tasks.length,
        enabledTasks: tasks.filter(task => task.enabled).length,
        runCount: rows.length,
        todayRuns: todayRuns.length,
        successCount: ok,
        failureCount: rows.filter(run => run.status === 'failed').length,
        totalErrors: rows.reduce((sum, run) => sum + (Number(run.errorCount) || 0), 0),
    };
}
/**
 * Append one run record. The store is JSONL so a crash mid-write loses at most
 * the last line, and a reader that hits a partial line skips it.
 */
export function appendRun(runRoot, row) {
    const payload = normalizeRun((row && typeof row === 'object' ? row : {}));
    const target = join(runRoot, 'runs.jsonl');
    mkdirSync(runRoot, { recursive: true });
    appendFileSync(target, JSON.stringify(payload) + '\n', 'utf8');
    return payload;
}
