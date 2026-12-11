import { type ReportRow } from '../server/index.js';
/** The structural table surface this module needs. */
export interface StorageTable {
    get(key: string): unknown;
    put(key: string, value: unknown): Promise<void>;
    delete(key: string): Promise<void>;
    entries(): IterableIterator<[string, unknown]>;
}
/** An isolated table for a caller that injected none (tests, minimal hosts). */
export declare function memoryTable(): StorageTable;
/** Options the storage seam reads off the page handler options. */
export interface StorageOptions {
    workspaceRoot?: unknown;
    taskTable?: unknown;
    reportTable?: unknown;
    runRoot?: unknown;
    schedulerRoot?: unknown;
    taskReady?: unknown;
    /** Enable the run/session link repair. Only the real host wiring sets this. */
    syncRunSessions?: unknown;
    listWorkspaces?: () => unknown;
    tasks?: () => Promise<Array<{
        workspace?: unknown;
    }>>;
}
/** The storage surface the page services use. */
export interface PageStorage {
    readonly taskTable: StorageTable;
    readonly reportRoot: string;
    readonly logRoot: string;
    readonly runRoot: unknown;
    readonly schedulerRoot: unknown;
    /** Await the domain open before reading records. */
    ready(): Promise<void>;
    /** Workspace roots that may own reports or run records. */
    workspaceRoots(): Promise<string[]>;
    runRoots(): Promise<string[]>;
    reportRoots(): Promise<string[]>;
    /** Rebuild the report index from the workspaces. */
    syncReportIndex(): Promise<void>;
    /** Repair run rows whose session pointer is missing, once per process. */
    syncRunSessionLinks(): Promise<void>;
    /** Report index rows, newest first. */
    reportIndex(): Promise<ReportRow[]>;
}
/**
 * Build the storage seam for one page context.
 * @param options - the handler options (tables, workspace, readiness gate).
 */
export declare function createPageStorage(options: StorageOptions): PageStorage;
