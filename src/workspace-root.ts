/**
 * Where a run's files live.
 *
 * CapGen's model, adopted here: a task names a **Workspace**, never a path. The
 * sandbox's `workspace-write` boundary IS that workspace, so a run can only
 * write where it is already allowed to. There is no second root to keep in
 * sync, and therefore no way for a run to reach outside its own directory and
 * be denied.
 *
 * The previous design kept one fixed pipeline root outside every workspace and
 * copied artifacts into it after each run. Unattended runs are forbidden to
 * request an escalation, so every touch of that root failed; the copy step then
 * had nothing to copy. This module is the replacement seam: given a task's
 * resolved workspace it answers the three directories that used to be derived
 * from the fixed root.
 *
 * No DSH imports here, so this is testable in isolation.
 */
import { join, normalize } from 'node:path'

/** Directory names inside a workspace. One place, so pages and the runner agree. */
export const RUNS_DIRNAME = 'runs'
export const REPORTS_DIRNAME = 'reports'
export const LOGS_DIRNAME = 'logs'
export const TEMPLATES_DIRNAME = 'templates'

/** The three workspace-owned directories a run reads and writes. */
export interface WorkspaceDirs {
  /** Where the workspace itself is; the sandbox's writable root. */
  root: string
  /** One subdirectory per run (`runs/<runId>/`). */
  runs: string
  /** Finished reports. */
  reports: string
  /** Run and pipeline logs. */
  logs: string
}

/**
 * Derive a workspace's run/report/log directories.
 *
 * An empty root answers empty paths rather than joining onto `process.cwd()`:
 * a caller with no workspace has to decide what to do, and silently landing in
 * the process directory is how files ended up somewhere nobody chose.
 * @param root - absolute workspace path, or '' when none is resolved.
 * @returns the workspace's directories, empty when the root is empty.
 */
export function workspaceDirs(root: unknown): WorkspaceDirs {
  const value = String(root ?? '').trim()
  if (value.length === 0) return { root: '', runs: '', reports: '', logs: '' }
  const base = normalize(value)
  return {
    root: base,
    runs: join(base, RUNS_DIRNAME),
    reports: join(base, REPORTS_DIRNAME),
    logs: join(base, LOGS_DIRNAME),
  }
}

/**
 * Whether a path sits inside a directory, used to prove a write stays within
 * the workspace before asking for it.
 * @param parent - the directory that must contain `child`.
 * @param child - the candidate path.
 * @returns true when `child` equals `parent` or is nested beneath it.
 */
export function isInside(parent: unknown, child: unknown): boolean {
  const base = String(parent ?? '').trim().replace(/\/+$/, '')
  const target = String(child ?? '').trim().replace(/\/+$/, '')
  if (base.length === 0 || target.length === 0) return false
  if (target === base) return true
  return target.startsWith(base + '/')
}
