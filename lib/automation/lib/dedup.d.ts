export declare const DEDUP_FILE = "dedup.json";
/** One stored dedup row. */
export interface DedupEntry {
    title: string;
    url: string;
    firstSeen: string;
    runId: string;
}
/** A candidate may carry extra collector fields; title/url/date are what dedup reads. */
export interface DedupCandidate {
    [key: string]: unknown;
    title?: unknown;
    url?: unknown;
    date?: unknown;
}
export interface DedupState {
    version: 1;
    entries: DedupEntry[];
}
export interface DedupIndex {
    byTitle: Map<string, DedupEntry>;
    byUrl: Map<string, DedupEntry>;
}
export interface PartitionResult<T extends DedupCandidate> {
    fresh: T[];
    seen: Array<T & {
        firstSeen: string;
        firstRunId: string;
    }>;
    total: number;
}
export interface DedupStats {
    total: number;
    lastTitle: string;
    lastRunId: string;
}
/** Normalise a title so punctuation and spacing cannot defeat the match. */
export declare function normalizeTitle(title: unknown): string;
/** Normalise a URL: drop the query and fragment, which are usually tracking. */
export declare function normalizeUrl(url: unknown): string;
/**
 * Split candidates into new and already-seen. `runId` is recorded on new rows so
 * a later run can tell which run first surfaced a title.
 */
export declare function partition<T extends DedupCandidate>(root: string, candidates: readonly T[] | null | undefined, runId: unknown): PartitionResult<T>;
/** Read-only view for the page: how many titles are recorded, and the latest. */
export declare function stats(root: string): DedupStats;
