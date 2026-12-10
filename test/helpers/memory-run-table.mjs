/**
 * An in-memory `runs` table for tests.
 *
 * Run records live only in the storage domain now: there is no `runs.jsonl` to
 * seed and no directory to point at. This exposes the same structural shape the
 * host's `storageDomain` table does, so production readers and writers cannot
 * tell it apart from the real one.
 *
 * Rows are keyed by `runId`, matching the domain's own key.
 */
export function memoryRunTable(initial = []) {
  const rows = new Map()
  for (const row of initial) {
    if (!row || row.runId === undefined) continue
    rows.set(String(row.runId), row)
  }
  return {
    get: key => rows.get(String(key)),
    put: async (key, value) => { rows.set(String(key), value) },
    delete: async key => { rows.delete(String(key)) },
    entries: () => rows.entries(),
    keys: () => rows.keys(),
    size: () => rows.size,
    /** Test-only view of the stored rows, newest first. */
    snapshot: () => [...rows.values()],
  }
}

/**
 * A `scheduler` table holding one `state` document.
 *
 * Watermarks and leases are a single record in the domain, not a file.
 * @param state - `{ lastFiredAt, leases }`; omitted keys read as empty maps.
 */
export function memorySchedulerTable(state = {}) {
  const rows = new Map()
  if (state && Object.keys(state).length > 0) rows.set('state', state)
  return {
    get: key => rows.get(String(key)),
    put: async (key, value) => { rows.set(String(key), value) },
    entries: () => rows.entries(),
  }
}
