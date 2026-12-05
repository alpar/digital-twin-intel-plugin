/**
 * Templates service: the catalog of templates that are not yet in use. A
 * template is a task waiting to be added; once a task exists for it the
 * template leaves the list, and deleting that task puts it back.
 */
import type { PageContext, PageHandlers } from './context.js';
export declare function createTemplatesService(ctx: PageContext): PageHandlers;
