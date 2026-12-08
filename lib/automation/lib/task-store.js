/**
 * DDI sidecar task store.
 *
 * The host `schedule` service owns the carrier (id/title/prompt/timing/target/
 * status) but exposes no custom metadata. This store keeps the richer task
 * model fields (origin/state/category/limits/overrides) in one JSON file under
 * the pipeline root, mirroring CapGen's own store at a much smaller scale.
 *
 * Durability rules (CapGen parity):
 *   - atomic write via temp file + rename, so a crash leaves the old file intact
 *   - a single serialize chain so create/patch/copy cannot interleave writes
 *   - clamp stored limits on read; one stale row never breaks the whole table
 *   - unknown fields pass through untouched, so a forward-compatible edit by a
 *     newer version is not silently dropped
 */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { CATEGORIES, ORIGINS, STATES, LIMIT_DEFAULTS, LIMIT_BOUNDS, clamp, resolveTask } from './task-model.js';
import { invalidInput } from './errors.js';
const SCHEMA_VERSION = 1;
const MIGRATIONS = new Map([
    // 0 → 1: rows written before the version field existed. Nothing to move; the
    // stamp matters because a later shape change needs a known baseline.
    [0, row => row],
]);
/** Bring one row up to {@link SCHEMA_VERSION}; unknown versions stay untouched. */
function migrateRow(row) {
    const raw = Number(row.schemaVersion);
    let version = Number.isFinite(raw) && raw >= 0 ? raw : 0;
    let out = row;
    while (version < SCHEMA_VERSION) {
        const step = MIGRATIONS.get(version);
        if (step === undefined)
            break;
        out = { ...step(out), schemaVersion: version + 1 };
        version += 1;
    }
    return out;
}
function isRecord(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}
function clone(value) {
    return JSON.parse(JSON.stringify(value));
}
/** CapGen parity: clamp stored ints on read instead of rejecting the record. */
function repairTask(row) {
    const task = migrateRow(isRecord(row) ? clone(row) : {});
    if (!ORIGINS.includes(String(task.origin)))
        task.origin = 'custom';
    if (!STATES.includes(String(task.state)))
        task.state = 'active';
    if (!CATEGORIES.includes(String(task.category)) && isRecord(task.custom)) {
        const customCategory = task.custom.category;
        if (typeof customCategory === 'string' && CATEGORIES.includes(customCategory))
            task.category = customCategory;
    }
    const repairLimits = (block) => {
        if (!isRecord(block))
            return undefined;
        for (const key of Object.keys(LIMIT_DEFAULTS)) {
            const [min, max] = LIMIT_BOUNDS[key];
            block[key] = clamp(block[key], min, max, LIMIT_DEFAULTS[key]);
        }
        return block;
    };
    if (isRecord(task.limits))
        task.limits = repairLimits(task.limits);
    if (isRecord(task.custom) && isRecord(task.custom.limits))
        task.custom.limits = repairLimits(task.custom.limits);
    if (isRecord(task.overrides) && isRecord(task.overrides.limits))
        task.overrides.limits = repairLimits(task.overrides.limits);
    // Every row is stamped, so a future migration knows its baseline.
    task.schemaVersion = SCHEMA_VERSION;
    return task;
}
export function createTaskStore(options) {
    const root = String(options?.root ?? '');
    const file = options?.file ? String(options.file) : join(root, 'tasks.json');
    const now = typeof options?.now === 'function' ? options.now : () => Date.now();
    let chain = Promise.resolve();
    let cache;
    let loaded = false;
    async function load() {
        if (loaded)
            return cache;
        loaded = true;
        try {
            const text = await readFile(file, 'utf8');
            const parsed = JSON.parse(text);
            const rows = isRecord(parsed) && Array.isArray(parsed.tasks) ? parsed.tasks : [];
            cache = new Map();
            for (const row of rows) {
                const task = repairTask(row);
                if (task.id)
                    cache.set(String(task.id), task);
            }
        }
        catch (error) {
            const code = isRecord(error) ? error.code : undefined;
            if (code === 'ENOENT')
                cache = new Map();
            else
                throw error;
        }
        return cache;
    }
    async function flush() {
        const table = await load();
        await mkdir(dirname(file), { recursive: true });
        const payload = { schemaVersion: SCHEMA_VERSION, tasks: [...table.values()] };
        const tmp = file + '.tmp';
        await writeFile(tmp, JSON.stringify(payload, null, 2), 'utf8');
        await rename(tmp, file);
    }
    /** Mutating operations serialize through one chain; reads see the settled table. */
    function serialize(run) {
        const result = chain.then(run, run);
        chain = result.catch(() => undefined);
        return result;
    }
    async function list() {
        const table = await load();
        return [...table.values()].sort((a, b) => {
            const at = String(a.createdAt ?? '');
            const bt = String(b.createdAt ?? '');
            return at < bt ? -1 : at > bt ? 1 : String(a.id).localeCompare(String(b.id));
        });
    }
    async function get(id) {
        const table = await load();
        return table.get(String(id));
    }
    async function put(input) {
        return serialize(async () => {
            const table = await load();
            const task = repairTask(input);
            if (!task.id)
                throw invalidInput('task id is required');
            if (!task.createdAt)
                task.createdAt = new Date(now()).toISOString();
            task.updatedAt = new Date(now()).toISOString();
            table.set(String(task.id), task);
            await flush();
            return clone(task);
        });
    }
    async function patch(id, patcher) {
        return serialize(async () => {
            const table = await load();
            const current = table.get(String(id));
            if (current === undefined)
                return undefined;
            const next = repairTask(patcher(clone(current)));
            next.id = String(id);
            next.updatedAt = new Date(now()).toISOString();
            table.set(String(id), next);
            await flush();
            return clone(next);
        });
    }
    async function remove(id) {
        return serialize(async () => {
            const table = await load();
            const existed = table.delete(String(id));
            if (existed)
                await flush();
            return existed;
        });
    }
    /** Resolve a stored row against a builtin definition into the page shape. */
    function resolvedFor(row, definition, settings) {
        return resolveTask(row, definition, settings);
    }
    return { list, get, put, patch, remove, resolvedFor, get file() { return file; } };
}
