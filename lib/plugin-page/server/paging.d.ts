/**
 * One paging contract for every list endpoint.
 *
 * Cursor, not offset: the lists are newest-first and grow at the top, so an
 * offset window shifts whenever a new row arrives and the next page can repeat
 * one. A cursor names the last row the client already has, which new rows above
 * it never disturb.
 */
export interface PagingRequest {
    /** Id of the last row the caller already holds; empty means "from the top". */
    before: string;
    limit: number;
}
export interface PagedItems<T> {
    items: T[];
    total: number;
    /** Cursor for the next page, or null when this is the last one. */
    nextBefore: string | null;
    hasMore: boolean;
    /**
     * The caller sent a cursor that no longer exists (the row was pruned, or the
     * list was rebuilt). The items returned are the first page, not a
     * continuation — appending them to what the client holds would duplicate a
     * whole page, so the client must reset instead.
     */
    invalidCursor: boolean;
}
export declare const DEFAULT_PAGE_LIMIT = 40;
export declare const MAX_PAGE_LIMIT = 200;
/** Parse `before`/`limit` from a URL's search params. */
export declare function parsePaging(url: {
    searchParams: {
        get(name: string): string | null;
    };
}, defaultLimit?: number): PagingRequest;
/**
 * Slice one page out of an already-ordered list by cursor.
 *
 * `idOf` must be stable and unique within the list. An unknown cursor still
 * returns the first page — a stale deep link shows content instead of a blank
 * screen — but flags `invalidCursor`, so a caller asking for a *continuation*
 * knows these rows are not one. CapGen raises `invalid_cursor` for the same
 * case; returning a silent first page made "load more" append page one twice.
 */
export declare function pageByCursor<T>(items: T[], paging: PagingRequest, idOf: (item: T) => string): PagedItems<T>;
