export interface ReportRow {
    date: string;
    key: string;
    file: string;
    title: string;
    items: number;
    bytes: number;
    createdAt: string;
    category: string;
    summary: string;
}
export interface ReportDigestItem {
    title: string;
    source: string;
    /** The item's own one-line impact, when the report carries one. */
    impact?: string;
    /** A caveat/scope note for the item. */
    note?: string;
    /** Event date shown with the source. */
    date?: string;
    /** One-step evidence grade: 一手 / 二手 / 聚合 / 转述. */
    grade?: string;
    /** The item's body text without its heading, for card rendering. */
    text?: string;
}
export interface ReportDigest {
    title: string;
    summary: string;
    items: ReportDigestItem[];
    /** Meta line under the title (period, count, sources). */
    meta?: string;
    /** Report kind label for the card subtitle. */
    kind?: string;
}
export interface ReportHtmlInput {
    title?: unknown;
    markdown?: unknown;
    date?: unknown;
    kind?: unknown;
}
/**
 * Calendar position of a report key as epoch ms, so daily, weekly and monthly
 * keys sort on one axis. Daily uses its date, weekly its ISO week start,
 * monthly the first of the month. Invalid keys sort to the bottom.
 */
export declare function reportSortKey(key: unknown): number;
/**
 * Title from the first markdown heading, falling back to the file name.
 *
 * The emoji that opens a document title ("📰 行业情报 …") is decoration, not
 * part of the title: strip it so a page <title>, a card header and a list row all
 * show the same words whether the writer put it first or last.
 */
export declare function reportTitle(text: unknown, fallback: string): string;
/** Item count from the "共 N 条" summary line; 0 when the line is absent. */
export declare function reportItemCount(text: unknown): number;
/**
 * Category id for the card icon/chip. Inferred from the file name so a renamed
 * or hand-added report still lands in a sane bucket; unknown stays generic.
 */
export declare function reportCategory(file: unknown): string;
/**
 * Card digest, 150–200 characters: enough to read as a summary instead of a
 * teaser. Prefers the report's 当日要点 bullets, joined at sentence boundary;
 * falls back to the first body paragraphs. Skips headings, quotes, tables and
 * metadata lines such as "来源 / 链接 / 共 N 条". No raw markdown survives.
 */
export declare function reportSummary(text: unknown, limit?: number): string;
/** Newest first. Only files that look like a dated report are listed. */
export declare function listReports(reportRoot: string): ReportRow[];
/** The period token of a report key: a date, an ISO week, or a month. */
export declare function reportPeriod(key: unknown): string;
/**
 * Full markdown for one report. Accepts the stable stem key from listReports
 * (`2026-W02-research-brief`) and the legacy date prefix (`2026-12-03`), so old
 * deep links keep working while weekly/monthly reports become openable.
 */
export declare function resolveReportPath(reportRoot: string, date: unknown): string | undefined;
export declare function readReport(reportRoot: string, date: unknown): string | undefined;
/** Minimal markdown → HTML for the report subset (headings, quote, list, links). */
export declare function markdownToHtml(markdown: unknown): string;
/** A self-contained, readable HTML page for one report (plugin fallback). */
export declare function renderReportHtml({ title, markdown, date, kind }?: ReportHtmlInput): string;
/** Parse a report markdown into a Feishu digest: summary plus top item titles. */
export declare function reportDigest(text: unknown): ReportDigest;
