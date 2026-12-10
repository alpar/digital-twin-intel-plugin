import type { PageContext, PageHandlers } from './context.js';
/**
 * Locate the Feishu send script.
 *
 * It ships with the plugin: it is a tool, not a run artifact, so it must not
 * depend on a workspace carrying a copy. A workspace copy still wins when one
 * exists (a user may have customised it), and the retired pipeline root is the
 * last resort for an install that has not migrated yet.
 * @param workspaceRoot - the workspace that produced the report.
 * @returns an absolute path to the script to run.
 */
export declare function findSendScript(workspaceRoot: string): string;
export declare function createFeishuHandlers(ctx: PageContext): PageHandlers;
