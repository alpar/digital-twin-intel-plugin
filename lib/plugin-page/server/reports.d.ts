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
}
export interface ReportDigest {
    title: string;
    summary: string;
    items: ReportDigestItem[];
}
export interface OperationLogEntry {
    heading: string;
    details: string[];
}
export interface OperationLog {
    entries: OperationLogEntry[];
    bytes: number;
}
export interface LogFileRow {
    name: string;
    bytes: number;
    modifiedAt: string;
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
/** Title from the first markdown heading, falling back to the file name. */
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
/**
 * Split the operation log into entries. Headings start a new entry; bullet
 * lines become its details. The file is append-only, so newest last — the page
 * shows newest first.
 */
export declare function parseOperationLog(text: unknown): OperationLogEntry[];
export declare function readOperationLog(logRoot: string): OperationLog;
/** Collect files in the log directory with their sizes, newest first. */
export declare function listLogFiles(logRoot: string): LogFileRow[];
