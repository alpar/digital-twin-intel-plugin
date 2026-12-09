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
 * `idOf` must be stable and unique within the list. An unknown cursor restarts
 * from the top rather than returning nothing: a stale link then shows the
 * first page instead of an empty screen.
 */
export function pageByCursor(items, paging, idOf) {
    const total = items.length;
    let start = 0;
    if (paging.before) {
        const index = items.findIndex(item => idOf(item) === paging.before);
        start = index >= 0 ? index + 1 : 0;
    }
    const itemsPage = items.slice(start, start + paging.limit);
    const hasMore = start + itemsPage.length < total;
    const last = itemsPage[itemsPage.length - 1];
    const nextBefore = hasMore && last !== undefined ? idOf(last) : null;
    return { items: itemsPage, total, nextBefore, hasMore };
}
