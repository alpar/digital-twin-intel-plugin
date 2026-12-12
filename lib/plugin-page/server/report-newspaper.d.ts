/**
 * Newspaper layout renderer for DTi reports.
 *
 * The plugin owns report HTML: a writer produces one markdown file and this
 * module turns it into the front-page layout (masthead, edition line, named
 * columns, sourced stories). Kept out of `reports.ts` so the shared renderer
 * stays under the source-size budget and the single-column view is untouched.
 *
 * Pure functions, no DSH imports.
 */
export interface NewspaperInput {
    title?: unknown;
    markdown?: unknown;
    date?: unknown;
}
interface NewspaperArticle {
    title: string;
    body: string[];
    bullets: string[];
    cites: string[];
}
interface NewspaperSection {
    name: string;
    /** Prose written directly under the section heading, before any article. */
    body: string[];
    articles: NewspaperArticle[];
}
export interface NewspaperDoc {
    title: string;
    meta: string;
    sections: NewspaperSection[];
}
/** Split a report markdown into the pieces the front page lays out. */
export declare function parseNewspaper(markdown: unknown): NewspaperDoc;
/**
 * Front-page stylesheet. Paper tones, a Songti masthead with a double rule and
 * flowing newspaper columns, matching the reference. CSS columns balance the
 * stories across the width, so a short trailing section cannot stretch a row
 * into a page-sized blank; narrow screens collapse to one column.
 */
export declare const NEWSPAPER_HTML_STYLE: string;
/** A self-contained newspaper front page for one report. */
export declare function renderNewspaperHtml({ title, markdown, date }?: NewspaperInput): string;
export {};
