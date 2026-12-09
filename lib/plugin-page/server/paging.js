export const DEFAULT_PAGE_LIMIT = 40;
export const MAX_PAGE_LIMIT = 200;
/** Parse `before`/`limit` from a URL's search params. */
export function parsePaging(url, defaultLimit = DEFAULT_PAGE_LIMIT) {
    const before = String(url.searchParams.get('before') || '').trim();
    const raw = Number(url.searchParams.get('limit'));
    const limit = Number.isFinite(raw) && raw > 0 ? Math.min(MAX_PAGE_LIMIT, Math.floor(raw)) : defaultLimit;
    return { before, limit };
}
/**
 * Slice one page out of an already-ordered list by cursor.
 *
 * `idOf` must be stable and unique within the list. An unknown cursor still
 * returns the first page — a stale deep link shows content instead of a blank
 * screen — but flags `invalidCursor`, so a caller asking for a *continuation*
 * knows these rows are not one. CapGen raises `invalid_cursor` for the same
 * case; returning a silent first page made "load more" append page one twice.
 */
export function pageByCursor(items, paging, idOf) {
    const total = items.length;
    let start = 0;
    let invalidCursor = false;
    if (paging.before) {
        const index = items.findIndex(item => idOf(item) === paging.before);
        if (index >= 0)
            start = index + 1;
        else
            invalidCursor = true;
    }
    const itemsPage = items.slice(start, start + paging.limit);
    const hasMore = start + itemsPage.length < total;
    const last = itemsPage[itemsPage.length - 1];
    const nextBefore = hasMore && last !== undefined ? idOf(last) : null;
    return { items: itemsPage, total, nextBefore, hasMore, invalidCursor };
}
