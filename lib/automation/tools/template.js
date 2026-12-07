/**
 * Template discovery and preview tools.
 *
 * Both tools stay on the render path the scheduler uses: preview must match
 * exactly what a scheduled run receives, including the layered run prompt.
 */
import { defineTool } from '@deepseek-ai/dsh-tools';
import { buildRunPrompt } from '../lib/prompt-builder.js';
import { getRuntimeConfig } from '../../config/index.js';
import { defaultVars, renderTemplate, unresolvedVars } from '../lib/template-engine.js';
import { invalidInput } from '../lib/errors.js';
import { renderJson } from './types.js';
export function registerTemplateTools(ctx, deps) {
    ctx.tools.register(defineTool({
        name: 'dti_template_list',
        description: deps.t('tools.templateList'),
        parameters: {},
        output: {
            render: renderJson,
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    templates: { type: 'array', required: true, items: { type: 'object', additionalProperties: true, properties: {} } },
                    total: { type: 'number', required: true },
                },
            },
        },
        async execute() {
            const list = await deps.templates();
            return {
                templates: list.map(t => ({
                    id: t.id, title: t.title, description: t.description, cadence: t.cadence,
                    time: t.time, timezone: t.timezone,
                    output: t.output, variables: t.variables,
                })),
                total: list.length,
            };
        },
    }));
    ctx.tools.register(defineTool({
        name: 'dti_template_preview',
        description: deps.t('tools.templatePreview'),
        parameters: {
            id: { type: 'string', required: true, description: deps.t('params.templateId') },
            date: { type: 'string', description: deps.t('params.date') },
            runId: { type: 'string', description: deps.t('params.runId') },
            week: { type: 'string', description: deps.t('params.week') },
            month: { type: 'string', description: deps.t('params.month') },
            pipelineRoot: { type: 'string', description: deps.t('params.pipelineRoot') },
        },
        output: {
            render: renderJson,
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    id: { type: 'string', required: true },
                    title: { type: 'string', required: true },
                    prompt: { type: 'string', required: true },
                    unresolved: { type: 'array', required: true, items: { type: 'string' } },
                },
            },
        },
        async execute(args) {
            const list = await deps.templates();
            const template = list.find(t => t.id === args.id);
            if (!template)
                throw invalidInput(deps.t('errors.unknownTemplate', { id: args.id }), { id: args.id });
            const vars = defaultVars(template, args, deps.config);
            const instruction = renderTemplate(template, vars).trim();
            const unresolvedList = unresolvedVars(instruction);
            // Preview must match what a scheduled run actually receives: the layered
            // contract, not the bare template body. One builder for every surface.
            const prompt = buildRunPrompt({
                id: template.id,
                title: '[' + 'DTI] ' + template.title,
                description: template.description,
                instruction,
                category: template.category || template.cadence,
                runId: vars.runId,
                occurrence: vars.runId,
                trigger: 'scheduled',
                cadence: template.cadence,
                profileName: 'desktop',
                now: Date.now(),
                timeZone: template.timezone || deps.config.timezone,
                timeoutMinutes: 60,
                idleMinutes: 5,
                pushEnabled: getRuntimeConfig().pushEnabled,
            });
            deps.log('info', deps.t('logs.templateRendered'), { id: template.id, unresolved: unresolvedList.length });
            return { id: template.id, title: template.title, prompt, unresolved: unresolvedList };
        },
    }));
}
