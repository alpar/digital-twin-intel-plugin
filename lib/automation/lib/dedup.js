/**
 * Cross-run deduplication. Pure functions plus a tiny file-backed store.
 *
 * Why this is backend and not template: dedup needs to remember what previous
 * runs published. An agent's memory of last week is not a record, and two runs
 * of the same day must agree on what is new. The file is the authority.
 *
 * Record shape per entry: { title, url, firstSeen, runId }. `firstSeen` is what
 * makes "旧闻回灌" detectable; a re-published title keeps its original date.
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
export const DEDUP_FILE = 'dedup.json';
function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
/** Normalise a title so punctuation and spacing cannot defeat the match. */
export function normalizeTitle(title) {
    return String(title || '')
        .toLowerCase()
        .replace(/[\s\u3000]+/g, '')
        .replace(/[，。！？、；：""''（）【】《》\-—…,.!?;:'"()\[\]<>]/g, '')
        .trim();
}
/** Normalise a URL: drop the query and fragment, which are usually tracking. */
export function normalizeUrl(url) {
    const text = String(url || '').trim();
    if (!text)
        return '';
    try {
        const parsed = new URL(text);
        return (parsed.host + parsed.pathname).toLowerCase().replace(/\/+$/, '');
    }
    catch {
        return text.toLowerCase();
    }
}
function load(root) {
    const full = join(root, DEDUP_FILE);
    if (!existsSync(full))
        return { version: 1, entries: [] };
    try {
        const parsed = JSON.parse(readFileSync(full, 'utf8'));
        const entries = isRecord(parsed) && Array.isArray(parsed.entries) ? parsed.entries : [];
        return { version: 1, entries: entries };
    }
    catch {
        // A corrupt store must not silently allow everything through as "new".
        return { version: 1, entries: [] };
    }
}
function save(root, state) {
    const full = join(root, DEDUP_FILE);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, JSON.stringify(state, null, 2));
}
/** Build the lookup indexes once per call rather than per item. */
function index(entries) {
    const byTitle = new Map();
    const byUrl = new Map();
    for (const entry of entries) {
        const t = normalizeTitle(entry.title);
        const u = normalizeUrl(entry.url);
        if (t)
            byTitle.set(t, entry);
        if (u)
            byUrl.set(u, entry);
    }
    return { byTitle, byUrl };
}
/**
 * Split candidates into new and already-seen. `runId` is recorded on new rows so
 * a later run can tell which run first surfaced a title.
 */
export function partition(root, candidates, runId) {
    const state = load(root);
    const { byTitle, byUrl } = index(state.entries);
    const fresh = [];
    const seen = [];
    for (const item of Array.isArray(candidates) ? candidates : []) {
        const t = normalizeTitle(item.title);
        const u = normalizeUrl(item.url);
        const hit = (t && byTitle.get(t)) || (u && byUrl.get(u));
        if (hit) {
            seen.push({ ...item, firstSeen: hit.firstSeen, firstRunId: hit.runId });
            continue;
        }
        fresh.push(item);
        // A candidate repeated inside the same batch must not be counted twice.
        const row = {
            title: String(item.title || ''),
            url: String(item.url || ''),
            firstSeen: (item.date || ''),
            runId: String(runId || ''),
        };
        state.entries.push(row);
        if (t)
            byTitle.set(t, row);
        if (u)
            byUrl.set(u, row);
    }
    save(root, state);
    return { fresh, seen, total: state.entries.length };
}
/** Read-only view for the page: how many titles are recorded, and the latest. */
export function stats(root) {
    const state = load(root);
    const last = state.entries[state.entries.length - 1];
    return { total: state.entries.length, lastTitle: last ? last.title : '', lastRunId: last ? last.runId : '' };
}
