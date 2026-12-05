/**
 * Templates service: the catalog of templates that are not yet in use. A
 * template is a task waiting to be added; once a task exists for it the
 * template leaves the list, and deleting that task puts it back.
 */
import type { PageContext, PageHandlers, PageRequest } from './context.js'

export function createTemplatesService(ctx: PageContext): PageHandlers {
  return {
    async 'templates.list'(request: PageRequest): Promise<void> {
      const all = ctx.listAllTemplates()
      const tasks = await ctx.listPageTasks()
      const taken = new Set<string>()
      for (const item of tasks) {
        const marker = String(item.sourceBuiltinId || '')
        if (marker) taken.add(marker)
        // Titles carry the template name; tolerate the copy suffix and the
        // legacy [DTI] prefix from rows created before S7.
        const title = String(item.title || '').replace(/^\[DTI\]\s*/, '').replace(/（副本）$/, '')
        const hit = all.find(row => row.title === title)
        if (hit) taken.add(hit.id)
      }
      request.json(200, {
        templates: all.filter(row => !taken.has(row.id)),
        total: all.length,
        added: taken.size,
      })
    },
  }
}
