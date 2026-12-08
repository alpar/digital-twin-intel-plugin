export function createTemplatesService(ctx) {
    return {
        async 'templates.list'(request) {
            const dormant = await ctx.listPageTemplates();
            const tasks = await ctx.listPageTasks();
            request.json(200, {
                templates: dormant,
                total: dormant.length + tasks.filter(task => String(task.sourceBuiltinId || '') !== '').length,
                added: tasks.filter(task => String(task.sourceBuiltinId || '') !== '').length,
            });
        },
    };
}
