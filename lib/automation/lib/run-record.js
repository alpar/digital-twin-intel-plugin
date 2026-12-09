/**
 * Three-layer run recording for DDI (refactor S5).
 *
 * A run is recorded at three granularities so the page can show a single run
 * row, its per-wave progress, and the per-agent detail inside a wave without
 * re-reading the whole history:
 *
 *   run   : <runRoot>/runs.jsonl                    one line per finished run
 *   wave  : <runRoot>/<runId>/waves.jsonl           one line per wave
 *   agent : <runRoot>/<runId>/agents.jsonl          one line per role/agent
 *
 * All three stores are append-only JSONL: a crash mid-write loses at most the
 * last line, and a reader that hits a partial line skips it. The single-writer
 * rule (only the runner calls these) is what prevents two terminal states for
 * one runId — see the risk register "波次状态写入竞态".
 *
 * `runs.jsonl` is the same file plugin-page/data.js already read and the S2
 * runner already appends to, so this module keeps that path stable while adding
 * the wave and agent layers under a per-run directory.
 */
import { appendFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { invalidInput } from './errors.js';
const trim = (value) => String(value ?? '').trim();
/** True when the value is a host table rather than a filesystem root. */
export function isRunTable(value) {
    return value !== null && typeof value === 'object'
        && typeof value.get === 'function'
        && typeof value.put === 'function';
}
function appendJsonl(file, row) {
    mkdirSync(dirname(file), { recursive: true });
    appendFileSync(file, JSON.stringify(row) + '\n', 'utf8');
}
/** Merge one record into the domain row for a run, keeping its nested layers. */
async function mergeRunRow(table, runId, patch) {
    const previous = table.get(runId) ?? {};
    const next = { ...previous, ...patch, runId };
    await table.put(runId, next);
    return next;
}
/* ── writers ─────────────────────────────────────────────────────────────── */
/** Append one run-level record to <runRoot>/runs.jsonl. */
export async function writeRun(runRoot, record = {}) {
    const root = trim(runRoot);
    if (!root)
        throw invalidInput('run-record: runRoot is required');
    const source = record && typeof record === 'object' ? record : {};
    const runId = trim(source.runId);
    if (!runId)
        throw invalidInput('run-record: run.runId is required');
    const row = {
        ...source,
        runId,
        taskId: String(source.taskId ?? ''),
        status: String(source.status ?? 'unknown'),
        startedAt: String(source.startedAt ?? ''),
        finishedAt: String(source.finishedAt ?? ''),
        durationMs: Number(source.durationMs ?? 0),
        errorCount: Number(source.errorCount ?? 0),
    };
    if (isRunTable(runRoot)) {
        await mergeRunRow(runRoot, runId, row).catch(() => undefined);
        return row;
    }
    appendJsonl(join(root, 'runs.jsonl'), row);
    return row;
}
/** Append one wave-level record to <runRoot>/<runId>/waves.jsonl. */
export async function writeWave(runRoot, runId, wave = {}) {
    const root = trim(runRoot);
    const id = trim(runId);
    if (!root)
        throw invalidInput('run-record: runRoot is required');
    if (!id)
        throw invalidInput('run-record: runId is required');
    const source = wave && typeof wave === 'object' ? wave : {};
    const row = {
        ...source,
        runId: id,
        wave: Number(source.wave ?? 1),
        status: String(source.status ?? 'unknown'),
    };
    if (isRunTable(runRoot)) {
        const current = runRoot.get(id) ?? {};
        const waves = Array.isArray(current.waves) ? current.waves.slice() : [];
        waves.push(row);
        await runRoot.put(id, { ...current, runId: id, waves }).catch(() => undefined);
        return row;
    }
    appendJsonl(join(root, id, 'waves.jsonl'), row);
    return row;
}
/** Append one agent/role-level record to <runRoot>/<runId>/agents.jsonl. */
export async function writeAgent(runRoot, runId, agent = {}) {
    const root = trim(runRoot);
    const id = trim(runId);
    if (!root)
        throw invalidInput('run-record: runRoot is required');
    if (!id)
        throw invalidInput('run-record: runId is required');
    const source = agent && typeof agent === 'object' ? agent : {};
    const row = {
        ...source,
        runId: id,
        wave: Number(source.wave ?? 1),
        role: String(source.role ?? source.id ?? ''),
        status: String(source.status ?? 'unknown'),
    };
    if (isRunTable(runRoot)) {
        const current = runRoot.get(id) ?? {};
        const agents = Array.isArray(current.agents) ? current.agents.slice() : [];
        agents.push(row);
        await runRoot.put(id, { ...current, runId: id, agents }).catch(() => undefined);
        return row;
    }
    appendJsonl(join(root, id, 'agents.jsonl'), row);
    return row;
}
