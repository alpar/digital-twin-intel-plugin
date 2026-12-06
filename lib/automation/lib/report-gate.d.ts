/**
 * Report acceptance gate. Pure functions, no DSH imports.
 *
 * The split this module encodes: anything the plugin can *observe* is enforced
 * here, and only the rest is left to the template. A template sentence is a
 * request; a gate is a fact. Counts, required sections, forbidden markup and
 * source links are all observable in the produced file, so they must not be
 * trusted to the prompt.
 */
import { DAILY_MAX_ITEMS, DAILY_MIN_ITEMS } from './report-contract.js';
import type { ReportCategory } from './report-contract.js';
/**
 * The gate reads the shared contract; these aliases keep the historical export
 * names so callers and tests do not have to change.
 */
export type DailyCategory = ReportCategory;
export declare const DAILY_CATEGORIES: readonly ReportCategory[];
export { DAILY_MIN_ITEMS, DAILY_MAX_ITEMS };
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
    /** Report kind: `daily` enforces the news-list bounds; others do not. */
    kind?: unknown;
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
