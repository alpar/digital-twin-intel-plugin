/**
 * The report format contract: one definition of what a DDI report looks like.
 *
 * Before this module the same rules lived in three places — the acceptance gate,
 * the HTML renderer and the writing skill — and they drifted (the skill said a
 * research topic has five sections while the persona said four). Any surface that
 * needs to know the shape of a report imports it from here, so changing a rule is
 * one edit instead of three or four.
 *
 * Pure data and pure functions: no DSH imports, no I/O.
 */
/** One of the four categories a daily report must cover. */
export interface ReportCategory {
    /** Stable key used by the analysis JSON. */
    key: string;
    /** The emoji that marks an entry of this category. */
    emoji: string;
    /** The Chinese label shown in prose and in the UI. */
    label: string;
}
/** The four categories, in the order a report should present them. */
export declare const REPORT_CATEGORIES: readonly ReportCategory[];
/** Daily report entry bounds. */
export declare const DAILY_MIN_ITEMS = 15;
export declare const DAILY_MAX_ITEMS = 25;
/** Report kinds, matching the filename families the page lists. */
export type ReportKind = 'daily' | 'weekly' | 'monthly' | 'research';
/** The emoji a document title may open with; kept beside the templates. */
export declare const TITLE_EMOJI: readonly string[];
/** The emoji that opens every report title and every Feishu card title. */
export declare const REPORT_TITLE_EMOJI = "\uD83D\uDCF0";
/** The period token a report title carries: daily YYYY-MM-DD, weekly YYYY-Www, monthly YYYY-MM. */
export declare function reportTitlePeriod(cadence: unknown, year: number, month: number, day: number): string;
/** One report title everywhere: emoji + task name + period, the same as the Feishu card. */
export declare function buildReportTitle(name: unknown, period: string, emoji?: string): string;
/**
 * Prefixes a writer may still put on a conclusion. They are stripped before
 * rendering, because the position of the paragraph already says it is the lead.
 */
export declare const LEAD_PREFIXES: readonly string[];
/** The quote prefixes that select a secondary block. */
export declare const SECONDARY_PREFIXES: Readonly<Record<string, string>>;
/** The emoji character class shared by every heading parser. */
export declare const EMOJI_CLASS = "[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{FE0F}\\u{200D}]";
/**
 * Which report kind a filename belongs to. Mirrors the filename families the
 * page lists, so a rule change lands in one place.
 */
export declare function reportKindOf(file: unknown): ReportKind;
/** Strip a leading conclusion prefix, leaving the sentence itself. */
export declare function stripLeadPrefix(text: unknown): string;
/** Whether a heading line still carries a prefix that should have been dropped. */
export declare function hasLeadPrefix(text: unknown): boolean;
