/**
 * Report acceptance gate. Pure functions, no DSH imports.
 *
 * The split this module encodes: anything the plugin can *observe* is enforced
 * here, and only the rest is left to the template. A template sentence is a
 * request; a gate is a fact. Counts, required sections, forbidden markup and
 * source links are all observable in the produced file, so they must not be
 * trusted to the prompt.
 */
/** One of the four categories the daily report must cover. */
export interface DailyCategory {
    key: string;
    emoji: string;
    label: string;
}
/** The four categories the daily report must cover, with their emoji markers. */
export declare const DAILY_CATEGORIES: readonly DailyCategory[];
export declare const DAILY_MIN_ITEMS = 15;
export declare const DAILY_MAX_ITEMS = 25;
export interface ReportFailure {
    code: string;
    detail: string;
    samples?: string[];
}
export interface ReportVerdict {
    ok: boolean;
    entries: number;
    categories: string[];
    failures: ReportFailure[];
    warnings: string[];
}
export interface ReportGateOptions {
    min?: unknown;
    max?: unknown;
}
export interface NumberedEntryBlock {
    heading: string;
    text: string;
}
/** Count entries: numbered headings first, then inline-linked bullets. */
export declare function countEntries(markdown: unknown): number;
/** Entries that carry no dated source link cannot be verified later. */
export declare function entriesMissingSource(markdown: unknown): string[];
/** Which of the four categories actually appear, by emoji or by label. */
export declare function categoriesPresent(markdown: unknown): string[];
/**
 * Run every observable check. Returns a verdict the page and the pipeline both
 * read, so "the report passed" means one thing everywhere.
 */
export declare function checkDailyReport(markdown: unknown, options?: ReportGateOptions): ReportVerdict;
