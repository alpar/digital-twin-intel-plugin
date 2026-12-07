export function createTemplatesService(ctx) {
    return {
        async 'templates.list'(request) {
            const all = ctx.listAllTemplates();
            const tasks = await ctx.listPageTasks();
            const taken = new Set();
            for (const item of tasks) {
                const marker = String(item.sourceBuiltinId || '');
                if (marker)
                    taken.add(marker);
                // Titles carry the template name; tolerate the copy suffix and the
                // legacy [DDI] prefix from rows created before S7.
                const title = String(item.title || '').replace(/^\[DDI\]\s*/, '').replace(/（副本）$/, '');
                const hit = all.find(row => row.title === title);
                if (hit)
                    taken.add(hit.id);
            }
            request.json(200, {
                templates: all.filter(row => !taken.has(row.id)),
                total: all.length,
                added: taken.size,
            });
        },
    };
}
