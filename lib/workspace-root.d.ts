/** Directory names inside a workspace. One place, so pages and the runner agree. */
export declare const RUNS_DIRNAME = "runs";
export declare const REPORTS_DIRNAME = "reports";
export declare const LOGS_DIRNAME = "logs";
export declare const TEMPLATES_DIRNAME = "templates";
/** The three workspace-owned directories a run reads and writes. */
export interface WorkspaceDirs {
    /** Where the workspace itself is; the sandbox's writable root. */
    root: string;
    /** One subdirectory per run (`runs/<runId>/`). */
    runs: string;
    /** Finished reports. */
    reports: string;
    /** Run and pipeline logs. */
    logs: string;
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
export declare function workspaceDirs(root: unknown): WorkspaceDirs;
/**
 * Whether a path sits inside a directory, used to prove a write stays within
 * the workspace before asking for it.
 * @param parent - the directory that must contain `child`.
 * @param child - the candidate path.
 * @returns true when `child` equals `parent` or is nested beneath it.
 */
export declare function isInside(parent: unknown, child: unknown): boolean;
