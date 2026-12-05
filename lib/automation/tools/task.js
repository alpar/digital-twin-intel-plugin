/**
 * Local task-table tools.
 *
 * `dti_task_create` and `dti_task_list` read and write the plugin's own task
 * store; the host schedule service is never touched.
 */
import { defineTool } from '@deepseek-ai/dsh-tools';
import { defaultVars, renderTemplate, unresolvedVars } from '../lib/template-engine.js';
import { invalidInput } from '../lib/errors.js';
import { nextFireAt } from '../lib/schedule-calc.js';
import { renderJson } from './types.js';
export function registerTaskTools(ctx, deps) {
    ctx.tools.register(defineTool({
        name: 'dti_task_create',
        description: deps.t('tools.taskCreate'),
        parameters: {
            id: { type: 'string', required: true, description: deps.t('params.templateId') },
            date: { type: 'string', description: deps.t('params.firstDate') },
            runId: { type: 'string', description: deps.t('params.firstRunId') },
            week: { type: 'string', description: deps.t('params.week') },
            month: { type: 'string', description: deps.t('params.month') },
            cwd: { type: 'string', description: deps.t('params.cwd') },
        },
        output: {
            render: renderJson,
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    id: { type: 'string', required: true },
                    title: { type: 'string', required: true },
                    status: { type: 'string', required: true },
                    scheduledAt: { type: 'string', required: true },
                },
            },
        },
        async execute(args, exec) {
            deps.captureAgent(exec);
            const list = await deps.templates();
            const template = list.find(t => t.id === args.id);
            if (!template)
                throw invalidInput(deps.t('errors.unknownTemplate', { id: args.id }), { id: args.id });
            const vars = defaultVars(template, args, deps.config);
            const instruction = renderTemplate(template, vars).trim();
            const unresolved = unresolvedVars(instruction);
            if (unresolved.length > 0)
                throw invalidInput(deps.t('errors.unresolvedVars', { vars: unresolved.join(',') }), { unresolved });
            // S7b: the local task table replaces the host carrier. `enableTemplate`
            // creates (or reuses) the builtin row; the rendered instruction for this
            // caller's date/runId is stored as a builtin override.
            const svc = await deps.service();
            const created = await svc.enableTemplate(template.id);
            const task = await svc.patch(created.id, { instruction });
            const scheduledAt = nextFireAt(task.trigger, new Date());
            deps.log('info', deps.t('logs.taskCreated'), { id: task.id, template: template.id });
            return {
                id: task.id,
                title: task.title,
                status: task.state,
                scheduledAt: scheduledAt ? scheduledAt.toISOString() : '',
            };
        },
    }));
    ctx.tools.register(defineTool({
        name: 'dti_task_list',
        description: deps.t('tools.taskList'),
        parameters: {
            active: { type: 'boolean', description: deps.t('params.active') },
        },
        output: {
            render: renderJson,
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    tasks: { type: 'array', required: true, items: { type: 'object', additionalProperties: true, properties: {} } },
                    total: { type: 'number', required: true },
                },
            },
        },
        async execute(args) {
            // S7b: list the local task table, never the host schedule. `active` keeps
            // its old meaning: true = active only, false = everything not active.
            const svc = await deps.service();
            const all = await svc.list();
            const tasks = args.active === undefined
                ? all
                : all.filter(task => (task.state === 'active') === Boolean(args.active));
            deps.log('info', deps.t('logs.taskListed'), { total: tasks.length });
            return { tasks, total: tasks.length };
        },
    }));
}
