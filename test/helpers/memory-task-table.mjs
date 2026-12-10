/**
 * An in-memory task table for tests.
 *
 * The task table is host-owned data now; a test that wants its own isolated
 * table supplies this instead of relying on a file path. Same structural shape
 * as the host's `storageDomain` table, so the store cannot tell them apart.
 */
export function memoryTaskTable(initial = []) {
  const rows = new Map()
  for (const row of initial) if (row && row.id !== undefined) rows.set(String(row.id), row)
  return {
    get: key => rows.get(String(key)),
    put: async (key, value) => { rows.set(String(key), value) },
    delete: async key => { rows.delete(String(key)) },
    entries: () => rows.entries(),
    /** Test-only: the rows as a plain array. */
    snapshot: () => [...rows.values()],
  }
}

/**
 * A fake host `storageDomain` service serving in-memory tables.
 *
 * Lets a test drive the real plugin through `apply()` and still inspect what the
 * plugin stored — the same way the host's domain would answer. `open()` can only
 * be called once per domain name, matching the host's contract.
 */
export function fakeStorageDomain() {
  const tables = {
    tasks: memoryTaskTable(),
    runs: memoryTaskTable(),
    scheduler: memoryTaskTable(),
  }
  let opened = false
  return {
    tables,
    async open() {
      if (opened) throw new Error('already-open')
      opened = true
      return {
        name: 'dti_automation',
        tables,
        async close() { opened = false },
      }
    },
  }
}
