/**
 * Templates service: the catalog of templates that are not yet in use.
 *
 * A template is a dormant builtin task, not a second data source. The catalog
 * is simply the dormant slice of the task table, so the same detail view and
 * config form render a template and a live task alike. Adding a template flips
 * it to active; hibernating a builtin task flips it back here.
 */
import type { PageContext, PageHandlers, PageRequest } from './context.js'

export function createTemplatesService(ctx: PageContext): PageHandlers {
  return {
    async 'templates.list'(request: PageRequest): Promise<void> {
      const dormant = await ctx.listPageTemplates()
      const tasks = await ctx.listPageTasks()
      request.json(200, {
        templates: dormant,
        total: dormant.length + tasks.filter(task => String(task.sourceBuiltinId || '') !== '').length,
        added: tasks.filter(task => String(task.sourceBuiltinId || '') !== '').length,
      })
    },
  }
}
