/**
 * Three-layer run recording for DTI (refactor S5).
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
import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { invalidInput } from './errors.js';
const trim = (value) => String(value ?? '').trim();
function appendJsonl(file, row) {
    mkdirSync(dirname(file), { recursive: true });
    appendFileSync(file, JSON.stringify(row) + '\n', 'utf8');
}
function readJsonl(file) {
    if (!existsSync(file))
        return [];
    let text;
    try {
        text = readFileSync(file, 'utf8');
    }
    catch {
        return [];
    }
    const rows = [];
    for (const line of text.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed)
            continue;
        try {
            const parsed = JSON.parse(trimmed);
            if (parsed && typeof parsed === 'object')
                rows.push(parsed);
        }
        catch {
            // A torn or hand-edited line is skipped, never fatal to the page.
        }
    }
    return rows;
}
/* ── writers ─────────────────────────────────────────────────────────────── */
/** Append one run-level record to <runRoot>/runs.jsonl. */
export function writeRun(runRoot, record = {}) {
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
    appendJsonl(join(root, 'runs.jsonl'), row);
    return row;
}
/** Append one wave-level record to <runRoot>/<runId>/waves.jsonl. */
export function writeWave(runRoot, runId, wave = {}) {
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
    appendJsonl(join(root, id, 'waves.jsonl'), row);
    return row;
}
/** Append one agent/role-level record to <runRoot>/<runId>/agents.jsonl. */
export function writeAgent(runRoot, runId, agent = {}) {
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
    appendJsonl(join(root, id, 'agents.jsonl'), row);
    return row;
}
/* ── readers ─────────────────────────────────────────────────────────────── */
/** Raw run-level rows, file order (dedup/window lives in the page reader). */
export function readRuns(runRoot) {
    const root = trim(runRoot);
    if (!root)
        return [];
    return readJsonl(join(root, 'runs.jsonl'));
}
/** Wave rows for one run, file order. */
export function readWaves(runRoot, runId) {
    const root = trim(runRoot);
    const id = trim(runId);
    if (!root || !id)
        return [];
    return readJsonl(join(root, id, 'waves.jsonl'));
}
/** Agent rows for one run; optionally scoped to a single wave. */
export function readAgents(runRoot, runId, options = {}) {
    const root = trim(runRoot);
    const id = trim(runId);
    if (!root || !id)
        return [];
    const rows = readJsonl(join(root, id, 'agents.jsonl'));
    const wave = Number(options?.wave);
    if (Number.isFinite(wave))
        return rows.filter((row) => Number(row.wave) === wave);
    return rows;
}
