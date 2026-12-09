/**
 * Scheduler-watermark migration, on request.
 *
 * A missing watermark makes `isDue` treat a task as never fired and catch it up
 * at the next tick — that is how a weekly task ran on a Wednesday night after
 * the storage refactor left the `scheduler` table nearly empty. This is a data
 * repair, so it is deliberately manual and preview-first: the default call only
 * reports what it would change, and nothing is written without `apply: true`.
 *
 * The write goes through the runtime's own domain writer, never the file.
 */
import { defineTool } from '@deepseek-ai/dsh-tools';
import { renderJson } from './types.js';
export function registerSchedulerTools(ctx, deps) {
    ctx.tools.register(defineTool({
        name: 'ddi_scheduler_migrate',
        description: deps.t('tools.schedulerMigrate'),
        parameters: {
            apply: {
                type: 'boolean',
                description: deps.t('params.apply'),
            },
        },
        output: {
            render: renderJson,
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    applied: { type: 'boolean', required: true },
                    source: { type: 'string', required: true },
                    imported: { type: 'array', items: { type: 'string' }, required: true },
                    skipped: { type: 'array', items: { type: 'string' }, required: true },
                    reason: { type: 'string' },
                },
            },
        },
        async execute(args) {
            const apply = args.apply === true;
            const migrate = deps.importSchedulerState;
            if (migrate === undefined) {
                return { applied: false, source: '', imported: [], skipped: [], reason: 'migration_unavailable' };
            }
            if (!apply) {
                // Preview: compute the same plan and write nothing.
                const plan = await migrate({ dryRun: true });
                return { applied: false, source: plan.source, imported: plan.imported, skipped: plan.skipped, reason: 'preview' };
            }
            const result = await migrate();
            return { applied: true, source: result.source, imported: result.imported, skipped: result.skipped };
        },
    }));
}
