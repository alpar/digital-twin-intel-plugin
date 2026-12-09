/**
 * Startup recovery for run records left non-terminal by a restart.
 *
 * Mirrors CapGen's `recoverNonTerminalRuns`: a restart is not proof that the run
 * failed. The question is whether the turn can be *proven* to have ended —
 * CapGen reads a persisted `turnState` checkpoint; DTI re-reads the durable
 * session log, which is the same `turn/end` event a live run reads (that run
 * just never got to write its final row). Only when nothing proves the outcome
 * is the run closed as `unknown_after_restart`, and it is never retried
 * silently.
 *
 * DTI also needs the artifact copy: the session writes into its own workspace
 * while the board reads the canonical pipeline root, and that copy normally
 * happens at the end of a live run.
 */
import { appendFile, readFile, readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'

/** Statuses that mean "not finished yet"; everything else is terminal. */
const NON_TERMINAL: ReadonlySet<string> = new Set(['running', 'starting', 'queued', 'pending'])

/** Status written when a run could not prove it finished (turn boundary lost). */
export const STALE_RUN_STATUS = 'unknown_after_restart'

export interface StaleRunReconcileOptions {
  /** Directory holding `runs.jsonl` (the pipeline root's `runs/`). */
  runRoot: string
  /** Canonical pipeline root the artifacts are synced into. */
  pipelineRoot: string
  now?: () => number
  /**
   * Prove a run's outcome from something durable. Returning undefined means the
   * outcome cannot be proven, which is not the same as "it failed".
   */
  outcomeFor?: (row: Record<string, unknown>) => Promise<{ status: string } | undefined>
  /** Same copier the runner calls after a live turn. */
  syncArtifacts?: (workspacePath: string, pipelineRoot: string, runId: string, startedAt: Date) => Promise<void>
}

export interface StaleRunReconcileResult {
  /** Rows closed because they were left behind by an earlier process. */
  reconciled: number
  /** Rows whose artifacts were re-synced. */
  synced: number
  /** Rows closed as unknown because nothing proved how they ended. */
  unknown: number
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

/** One row per runId, last line wins — the file is append-only. */
function latestRows(text: string): Record<string, unknown>[] {
  const byId = new Map<string, Record<string, unknown>>()
  for (const line of text.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed) continue
    try {
      const row = JSON.parse(trimmed)
      if (!isRecord(row)) continue
      const id = String(row.runId || '')
      if (!id) continue
      byId.set(id, row)
    } catch { /* one malformed line must not stop the reconcile */ }
  }
  return [...byId.values()]
}

/** Categories whose runs are expected to leave a report behind. */
const REPORTING_CATEGORIES: ReadonlySet<string> = new Set(['daily', 'weekly', 'monthly'])

/**
 * Did this run leave a report? Checked after the artifact sync, so a report
 * copied in by the sync counts. Mirrors the live path's `checkExpectedArtifact`:
 * a green run with no report is a silent failure, not a success.
 */
async function hasFreshReport(reportRoot: string, startedMs: number): Promise<boolean> {
  const root = String(reportRoot || '').trim()
  if (!root) return false
  try {
    const names = await readdir(root)
    const floor = (Number.isFinite(startedMs) ? startedMs : 0) - 1000
    for (const name of names) {
      if (!name.endsWith('.md')) continue
      try {
        const info = await stat(join(root, name))
        if (info.mtimeMs >= floor) return true
      } catch { /* skip one unreadable file */ }
    }
  } catch { return false }
  return false
}

/** Mark one row's role and wave slices with the settled status. */
function closePhases(row: Record<string, unknown>, status: string): Record<string, unknown> {
  const out: Record<string, unknown> = { ...row }
  if (Array.isArray(row.roles)) {
    out.roles = row.roles.map(entry => {
      if (!isRecord(entry)) return entry
      return NON_TERMINAL.has(String(entry.status || '').toLowerCase()) ? { ...entry, status } : entry
    })
  }
  if (Array.isArray(row.waves)) {
    out.waves = row.waves.map(entry => {
      if (!isRecord(entry)) return entry
      return NON_TERMINAL.has(String(entry.status || '').toLowerCase()) ? { ...entry, status } : entry
    })
  }
  return out
}

/**
 * Close out runs from an earlier process and re-sync their artifacts.
 *
 * Best-effort by design: a reconcile failure must never stop the plugin from
 * loading, because the plugin is what the user needs to see anything at all.
 */
export async function reconcileStaleRuns(options: StaleRunReconcileOptions): Promise<StaleRunReconcileResult> {
  const result: StaleRunReconcileResult = { reconciled: 0, synced: 0, unknown: 0 }
  const runRoot = String(options.runRoot || '').trim()
  const pipelineRoot = String(options.pipelineRoot || '').trim()
  if (!runRoot) return result
  const file = join(runRoot, 'runs.jsonl')

  let text = ''
  try {
    text = await readFile(file, 'utf8')
  } catch {
    return result
  }

  const now = typeof options.now === 'function' ? options.now() : Date.now()
  const appended: string[] = []

  for (const row of latestRows(text)) {
    if (!NON_TERMINAL.has(String(row.status || '').toLowerCase())) continue
    const startedMs = Date.parse(String(row.startedAt || ''))

    // Ask for proof first. Anything that cannot prove its end is closed as
    // unknown rather than guessed at, and never retried on its own.
    let settled: string | undefined
    if (typeof options.outcomeFor === 'function') {
      try {
        const proof = await options.outcomeFor(row)
        const proven = String((proof && proof.status) || '')
        if (proven && !NON_TERMINAL.has(proven) && proven !== STALE_RUN_STATUS) settled = proven
      } catch { /* no proof available */ }
    }

    const finalStatus = settled || STALE_RUN_STATUS
    if (settled === undefined) result.unknown += 1
    const finishedAt = new Date(now).toISOString()
    const startedAtMs = Number.isFinite(startedMs) ? startedMs : now

    // Sync first: the report-existence check below has to see files the sync
    // just brought in, and the live path syncs before it inspects anything.
    const workspacePath = String(row.workspacePath || '').trim()
    const runId = String(row.runId || '').trim()
    if (typeof options.syncArtifacts === 'function' && workspacePath && pipelineRoot && runId) {
      try {
        await options.syncArtifacts(workspacePath, pipelineRoot, runId, new Date(startedAtMs))
        result.synced += 1
      } catch { /* artifact sync is best-effort */ }
    }

    const errors = Array.isArray(row.errors) ? row.errors.slice() : []
    if (settled === undefined) {
      errors.push({
        phase: 'session',
        severity: 'warning',
        code: STALE_RUN_STATUS,
        message: '进程重启时无法证明本轮运行已经结束，结果未知；为避免重复执行，未自动重试。',
        at: finishedAt,
      })
    } else if (settled !== 'succeeded') {
      errors.push({
        phase: 'session',
        severity: 'warning',
        code: 'recovered_after_restart',
        // `status` is data, so the page can say the sentence in its own words.
        status: settled,
        message: `进程重启前回合已结束（${settled}）；按该终态收口。`,
        at: finishedAt,
      })
    }

    // A recovered "succeeded" is still only a claim about the turn. For a
    // report-producing category the report has to be there too.
    if (finalStatus === 'succeeded' && REPORTING_CATEGORIES.has(String(row.category || ''))) {
      const fresh = await hasFreshReport(join(pipelineRoot, 'reports'), startedAtMs)
      if (!fresh) {
        errors.push({
          phase: 'storage',
          severity: 'warning',
          code: 'NO_ARTIFACT',
          message: '本轮标记成功，但未产生任何报告文件。',
          at: finishedAt,
        })
      }
    }

    const closed = closePhases({
      ...row,
      status: finalStatus,
      finishedAt,
      durationMs: Math.max(0, now - startedAtMs),
      // Same rule as the live path: a failed run always counts at least one.
      errorCount: finalStatus === 'failed' ? Math.max(1, errors.length) : errors.length,
      ...(finalStatus === 'blocked_requires_user' ? { blockedRequiresUser: true } : {}),
      ...(errors.length > 0 ? { errors } : {}),
    }, finalStatus)
    appended.push(JSON.stringify(closed))
    result.reconciled += 1
  }

  if (appended.length > 0) {
    try {
      await appendFile(file, appended.join('\n') + '\n', 'utf8')
    } catch {
      // Nothing was written, so nothing was closed; report it honestly.
      return { reconciled: 0, synced: 0, unknown: result.unknown }
    }
  }
  return result
}
