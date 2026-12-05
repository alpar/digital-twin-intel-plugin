/**
 * Tasks service: the local task table is the single source of truth. This file
 * owns listing, prompt preview, notifications and every write route the Tasks
 * tab calls. Response shapes and status mappings are unchanged from the
 * pre-split handler.
 */
import type { ResolvedTask } from '../../automation/lib/task-model.js';
import type { PageContext, PageHandlers } from './context.js';
export declare function createTasksService(ctx: PageContext): PageHandlers;
/** Re-exported for callers that need the resolved shape without importing automation. */
export type TaskRowResult = ResolvedTask;
