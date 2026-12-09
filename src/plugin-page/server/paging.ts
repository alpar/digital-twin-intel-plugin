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
  before: string
  limit: number
}

export interface PagedItems<T> {
  items: T[]
  total: number
  /** Cursor for the next page, or null when this is the last one. */
  nextBefore: string | null
  hasMore: boolean
}

export const DEFAULT_PAGE_LIMIT = 40
export const MAX_PAGE_LIMIT = 200

/** Parse `before`/`limit` from a URL's search params. */
export function parsePaging(url: { searchParams: { get(name: string): string | null } }, defaultLimit = DEFAULT_PAGE_LIMIT): PagingRequest {
  const before = String(url.searchParams.get('before') || '').trim()
  const raw = Number(url.searchParams.get('limit'))
  const limit = Number.isFinite(raw) && raw > 0 ? Math.min(MAX_PAGE_LIMIT, Math.floor(raw)) : defaultLimit
  return { before, limit }
}

/**
 * Slice one page out of an already-ordered list by cursor.
 *
 * `idOf` must be stable and unique within the list. An unknown cursor restarts
 * from the top rather than returning nothing: a stale link then shows the
 * first page instead of an empty screen.
 */
export function pageByCursor<T>(items: T[], paging: PagingRequest, idOf: (item: T) => string): PagedItems<T> {
  const total = items.length
  let start = 0
  if (paging.before) {
    const index = items.findIndex(item => idOf(item) === paging.before)
    start = index >= 0 ? index + 1 : 0
  }
  const itemsPage = items.slice(start, start + paging.limit)
  const hasMore = start + itemsPage.length < total
  const last = itemsPage[itemsPage.length - 1]
  const nextBefore = hasMore && last !== undefined ? idOf(last) : null
  return { items: itemsPage, total, nextBefore, hasMore }
}
