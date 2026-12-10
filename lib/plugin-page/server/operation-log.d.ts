/** One entry of the operation log: a heading plus its bullet details. */
export interface OperationLogEntry {
    heading: string;
    details: string[];
}
export interface OperationLog {
    entries: OperationLogEntry[];
    bytes: number;
}
/** One file in the log directory. */
export interface LogFileRow {
    name: string;
    bytes: number;
    modifiedAt: string;
}
/**
 * Split the operation log into entries. Headings start a new entry; bullet
 * lines become its details. The file is append-only, so newest last — the page
 * shows newest first.
 */
export declare function parseOperationLog(text: unknown): OperationLogEntry[];
export declare function readOperationLog(logRoot: string): OperationLog;
/**
 * Read the operation log across every workspace that owns one.
 *
 * The log is a run artifact, so it lives beside the run that wrote it. Merging
 * by timestamp keeps the page reading as one history instead of one workspace's
 * slice of it.
 * @param logRoots - workspace `logs/` directories to read.
 * @returns merged entries (newest first) and the total bytes read.
 */
export declare function readOperationLogAcross(logRoots: readonly string[]): OperationLog;
/** Collect files in every log directory, newest first. */
export declare function listLogFilesAcross(logRoots: readonly string[]): LogFileRow[];
/** Collect files in the log directory with their sizes, newest first. */
export declare function listLogFiles(logRoot: string): LogFileRow[];
