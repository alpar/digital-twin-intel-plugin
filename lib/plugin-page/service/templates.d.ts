/**
 * Templates service: the catalog of templates that are not yet in use.
 *
 * A template is a dormant builtin task, not a second data source. The catalog
 * is simply the dormant slice of the task table, so the same detail view and
 * config form render a template and a live task alike. Adding a template flips
 * it to active; hibernating a builtin task flips it back here.
 */
import type { PageContext, PageHandlers } from './context.js';
export declare function createTemplatesService(ctx: PageContext): PageHandlers;
