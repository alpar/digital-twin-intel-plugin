/**
 * Digital Twin Intel automation plane.
 * Registers template discovery, rendering and schedule creation tools.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineTool } from '@deepseek-ai/dsh-tools';
import z from '@deepseek-ai/schemastery';
import { loadTemplates, renderTemplate, unresolvedVars, defaultVars } from './lib/template-engine.js';
import { buildRunPrompt } from './lib/prompt-builder.js';
import { createTaskStore } from './lib/task-store.js';
import { createTaskService } from './lib/task-service.js';
import { createScheduler } from './lib/scheduler.js';
import { createLauncher } from './lib/subagent-orchestrator.js';
import { createRunner } from './lib/runner.js';
import { runTaskInNewSession, isTaskRunning, taskRunState, bindSchedulerState } from './lib/session-runner.js';
import { nextFireAt, isDue } from './lib/schedule-calc.js';
import { invalidInput, notConfigured, guardUpstream } from './lib/errors.js';
import { translator, resolveLocale } from './lib/i18n.js';
import { getRuntimeConfig } from '../config/index.js';
import { defaultPipelineRoot } from '../paths.js';
export const name = 'dti-automation';
const renderJson = (_args, value) => [
    { type: 'text', text: JSON.stringify(value, null, 2) },
];
export const inject = ['tools', 'schedule', 'credentials'];
const HERE = dirname(fileURLToPath(import.meta.url));
export const Config = z.object({
    templateDir: z.string().default(join(HERE, 'templates')),
    // Resolved at runtime so the plugin is portable across machines and users.
    pipelineRoot: z.string().default(defaultPipelineRoot()),
    defaultCwd: z.string().default(process.cwd()),
    defaultPreset: z.string().default('digital-twin-intel'),
    timezone: z.string().default('Asia/Shanghai'),
    locale: z.string().default('zh'),
    // S7 own scheduler: the local task table is now the only execution source.
    // The switch stays as the rollback seam; false re-enters observe-only mode.
    useOwnScheduler: z.boolean().default(true),
    schedulerIntervalMs: z.number().default(60000),
    schedulerLeaseMs: z.number().default(1800000),
    // Optional explicit subagent provider for scheduled runs; empty = first
    // provider registered in this host.
    subagentProvider: z.string().default(''),
});
function isObjectLike(value) {
    return typeof value === 'object' && value !== null;
}
function messageOf(error) {
    if (isObjectLike(error)) {
        const message = error.message;
        if (message)
            return String(message);
    }
    return String(error);
}
/** Service lookup that also tolerates hosts where `ctx.get` is absent. */
function serviceOf(ctx, name) {
    try {
        return typeof ctx.get === 'function' ? ctx.get(name) : undefined;
    }
    catch {
        return undefined;
    }
}
export function apply(ctx, config) {
    const resolved = config;
    const templateDir = resolved.templateDir;
    const t = translator(resolveLocale(resolved.locale));
    // ctx.logger may be absent in minimal hosts; never let logging break a tool call.
    const log = (level, message, detail) => {
        try {
            const sink = ctx.logger && ctx.logger[level];
            if (typeof sink === 'function') {
                ;
                sink.call(ctx.logger, detail === undefined ? message : message + ' ' + JSON.stringify(detail));
            }
        }
        catch { }
    };
    async function templates() {
        return await loadTemplates(templateDir);
    }
    // A scheduler tick runs outside any tool call, so remember the latest
    // initiating Agent from DTI tool executions; the registry is the fallback.
    let initiatingAgent;
    function captureAgent(exec) {
        if (isObjectLike(exec) && exec.agent && typeof exec.agent === 'object')
            initiatingAgent = exec.agent;
    }
    function resolveParentAgent() {
        if (initiatingAgent !== undefined)
            return initiatingAgent;
        const agents = serviceOf(ctx, 'agents');
        if (isObjectLike(agents) && typeof agents.currentInitiator === 'function') {
            try {
                const current = agents.currentInitiator();
                if (current !== undefined)
                    return current;
            }
            catch { /* outside an initiator boundary */ }
        }
        if (isObjectLike(agents) && typeof agents.list === 'function') {
            try {
                const list = agents.list();
                return Array.isArray(list) ? list[0] : undefined;
            }
            catch { /* registry unavailable */ }
        }
        return undefined;
    }
    function resolveSubagentProvider(subagents) {
        if (resolved.subagentProvider)
            return resolved.subagentProvider;
        const service = isObjectLike(subagents) ? subagents : undefined;
        const providers = service?.providers;
        if (providers instanceof Map && providers.size > 0)
            return [...providers.keys()][0];
        if (providers && typeof providers === 'object') {
            const key = Object.keys(providers)[0];
            if (key)
                return key;
        }
        throw notConfigured('no subagent provider is registered');
    }
    /**
     * S7 execution seam: one stored task -> one Runner run. The launcher is bound
     * lazily from the live host services so `apply()` stays cheap and headless.
     */
    async function runScheduledTask(taskValue) {
        const task = isObjectLike(taskValue) ? taskValue : {};
        // Production path: a fresh Session in the task's Workspace, never a child
        // subagent of whatever session happened to trigger the scheduler.
        const sessionController = serviceOf(ctx, 'sessionController');
        if (isObjectLike(sessionController) && typeof sessionController.create === 'function' && typeof sessionController.prompt === 'function') {
            return runTaskInNewSession(ctx, task, {
                runRoot: join(resolved.pipelineRoot, 'runs'),
                pipelineRoot: resolved.pipelineRoot,
                fallbackCwd: resolved.defaultCwd,
                runtime: getRuntimeConfig(),
                trigger: 'scheduled',
                profileName: 'desktop',
            });
        }
        // Headless/test fallback: keep the old subagent seam when no session
        // controller is mounted. Real desktop hosts always take the branch above.
        const list = await templates();
        const template = list.find(item => item.id === (task.sourceBuiltinId || task.id));
        const roles = Array.isArray(template?.roles) && template.roles.length > 0
            ? template.roles
            : [{ id: 'main', wave: 1 }];
        const subagents = serviceOf(ctx, 'subagents');
        if (!isObjectLike(subagents) || typeof subagents.startActivation !== 'function') {
            throw notConfigured('sessionController or ctx.subagents is required for scheduled runs');
        }
        const parent = resolveParentAgent();
        if (parent === undefined)
            throw notConfigured('no initiating agent is available for a scheduled run');
        const launcher = createLauncher({
            subagents,
            provider: resolveSubagentProvider(subagents),
            parent,
            cwd: resolved.defaultCwd,
        });
        const runner = createRunner({ launcher, runsRoot: join(resolved.pipelineRoot, 'runs'), ctx: { config: getRuntimeConfig() } });
        return runner({
            taskId: task.id,
            title: task.title,
            instruction: task.instruction,
            trigger: task.trigger,
            roles,
        });
    }
    // Sidecar store + service: the local task table is the single source of
    // truth since S7; the service owns CRUD and delegates execution to the
    // Runner seam above.
    const store = createTaskStore({ root: resolved.pipelineRoot });
    let servicePromise;
    async function service() {
        if (servicePromise !== undefined)
            return servicePromise;
        servicePromise = (async () => {
            const definitions = new Map();
            for (const template of await templates()) {
                definitions.set(template.id, {
                    category: template.category || template.cadence,
                    title: template.title,
                    description: template.description,
                    instruction: (await renderTemplate(template, defaultVars(template, {}, resolved))).trim(),
                    trigger: { cadence: template.cadence, time: template.time, timeZone: template.timezone, weekdays: template.weekdays },
                    roles: template.roles,
                    limits: undefined,
                    notifications: undefined,
                });
            }
            return createTaskService({
                store,
                definitions,
                defaultCwd: resolved.defaultCwd,
                profileName: 'desktop',
                settings: {},
                runTask: runScheduledTask,
            });
        })();
        return servicePromise;
    }
    // ── S6 own scheduler (own mode; dual-write is the rollback seam) ───────────
    // The local task table is the source of truth. `useOwnScheduler` defaults to
    // true; false keeps the scheduler in observe-only dual-write mode, where
    // tick() only recomputes next fire and logs divergence as `trigger_mismatch`.
    // Nothing runs at apply() time — the task table is read lazily on first tick.
    const schedulerState = {
        lastFiredAt: {},
        leases: {},
    };
    bindSchedulerState(schedulerState);
    const schedulerFile = join(resolved.pipelineRoot, 'runs', 'scheduler.json');
    let schedulerHydrated = false;
    async function hydrateSchedulerState() {
        if (schedulerHydrated)
            return;
        schedulerHydrated = true;
        try {
            const parsed = JSON.parse(await readFile(schedulerFile, 'utf8'));
            const state = isObjectLike(parsed) ? parsed : {};
            if (isObjectLike(state.lastFiredAt))
                Object.assign(schedulerState.lastFiredAt, state.lastFiredAt);
            if (isObjectLike(state.leases))
                Object.assign(schedulerState.leases, state.leases);
        }
        catch { /* first run: no state file yet */ }
    }
    async function persistSchedulerState() {
        try {
            await mkdir(dirname(schedulerFile), { recursive: true });
            await writeFile(schedulerFile, JSON.stringify({ lastFiredAt: schedulerState.lastFiredAt, leases: schedulerState.leases }, null, 2), 'utf8');
        }
        catch (error) {
            log('warn', 'scheduler_state_persist_failed', { message: messageOf(error) });
        }
    }
    async function schedulerTasks() {
        await hydrateSchedulerState();
        const tasks = await (await service()).list();
        return tasks.map((task) => {
            const id = String(task.id);
            // A manual run advances the same occurrence clock. Merge both sources so
            // a page-triggered run cannot be "caught up" by the scheduler after it.
            const lastFiredAt = [schedulerState.lastFiredAt[id], taskRunState.lastFinishedAt.get(id)]
                .filter(Boolean)
                .sort()
                .pop();
            return {
                id,
                carrierId: task.carrierId,
                state: task.state,
                createdAt: task.createdAt,
                trigger: task.trigger,
                lastFiredAt,
                title: task.title,
                description: task.description,
                instruction: task.instruction,
                category: task.category,
                workspace: task.workspace,
                workspaceTitle: task.workspaceTitle,
                mode: task.mode,
                context: task.context,
                templateVersion: task.templateVersion,
                effectiveLimits: task.effectiveLimits,
                limits: task.limits,
            };
        });
    }
    const scheduler = createScheduler({
        mode: resolved.useOwnScheduler === true ? 'own' : 'dual-write',
        listTasks: schedulerTasks,
        // S7 removed the host carriers from the execution path. The legacy
        // dual-write observation therefore has nothing to compare against; own
        // mode (the default) is the real path.
        listCarriers: async () => [],
        nextFireAt,
        isDue,
        log,
        now: () => new Date(),
        state: schedulerState,
        onStateChange: persistSchedulerState,
        runTask: runScheduledTask,
        isTaskBlocked: task => isTaskRunning(isObjectLike(task) ? task.id : undefined),
        intervalMs: resolved.schedulerIntervalMs,
        leaseMs: resolved.schedulerLeaseMs,
    });
    try {
        ctx.dtiScheduler = scheduler;
    }
    catch { /* host ctx may be read-only */ }
    if (resolved.useOwnScheduler === true)
        scheduler.start({ intervalMs: resolved.schedulerIntervalMs });
    ctx.tools.register(defineTool({
        name: 'dti_template_list',
        description: t('tools.templateList'),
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
            const list = await templates();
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
        description: t('tools.templatePreview'),
        parameters: {
            id: { type: 'string', required: true, description: t('params.templateId') },
            date: { type: 'string', description: t('params.date') },
            runId: { type: 'string', description: t('params.runId') },
            week: { type: 'string', description: t('params.week') },
            month: { type: 'string', description: t('params.month') },
            pipelineRoot: { type: 'string', description: t('params.pipelineRoot') },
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
            const list = await templates();
            const template = list.find(t => t.id === args.id);
            if (!template)
                throw invalidInput(t('errors.unknownTemplate', { id: args.id }), { id: args.id });
            const vars = defaultVars(template, args, resolved);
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
                profileName: 'desktop',
                now: Date.now(),
                timeZone: template.timezone || resolved.timezone,
                timeoutMinutes: 60,
                idleMinutes: 5,
            });
            log('info', t('logs.templateRendered'), { id: template.id, unresolved: unresolvedList.length });
            return { id: template.id, title: template.title, prompt, unresolved: unresolvedList };
        },
    }));
    ctx.tools.register(defineTool({
        name: 'dti_task_create',
        description: t('tools.taskCreate'),
        parameters: {
            id: { type: 'string', required: true, description: t('params.templateId') },
            date: { type: 'string', description: t('params.firstDate') },
            runId: { type: 'string', description: t('params.firstRunId') },
            week: { type: 'string', description: t('params.week') },
            month: { type: 'string', description: t('params.month') },
            cwd: { type: 'string', description: t('params.cwd') },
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
            captureAgent(exec);
            const list = await templates();
            const template = list.find(t => t.id === args.id);
            if (!template)
                throw invalidInput(t('errors.unknownTemplate', { id: args.id }), { id: args.id });
            const vars = defaultVars(template, args, resolved);
            const instruction = renderTemplate(template, vars).trim();
            const unresolved = unresolvedVars(instruction);
            if (unresolved.length > 0)
                throw invalidInput(t('errors.unresolvedVars', { vars: unresolved.join(',') }), { unresolved });
            // S7b: the local task table replaces the host carrier. `enableTemplate`
            // creates (or reuses) the builtin row; the rendered instruction for this
            // caller's date/runId is stored as a builtin override.
            const svc = await service();
            const created = await svc.enableTemplate(template.id);
            const task = await svc.patch(created.id, { instruction });
            const scheduledAt = nextFireAt(task.trigger, new Date());
            log('info', t('logs.taskCreated'), { id: task.id, template: template.id });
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
        description: t('tools.taskList'),
        parameters: {
            active: { type: 'boolean', description: t('params.active') },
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
            const svc = await service();
            const all = await svc.list();
            const tasks = args.active === undefined
                ? all
                : all.filter(task => (task.state === 'active') === Boolean(args.active));
            log('info', t('logs.taskListed'), { total: tasks.length });
            return { tasks, total: tasks.length };
        },
    }));
    ctx.tools.register(defineTool({
        name: 'dti_secret_status',
        description: t('tools.secretStatus'),
        parameters: {
            ref: { type: 'string', description: t('params.ref') },
        },
        output: {
            render: renderJson,
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    configured: { type: 'boolean', required: true },
                    writable: { type: 'boolean', required: true },
                    mask: { type: 'string', required: true },
                },
            },
        },
        async execute(args) {
            const ref = String(args.ref || 'FEISHU_APP_SECRET');
            const info = await guardUpstream('credentials.describe', () => ctx.credentials.describe(ref));
            const record = isObjectLike(info) ? info : {};
            return { configured: Boolean(record.configured), writable: Boolean(record.writable), mask: String(record.masked || '••••••••') };
        },
    }));
    ctx.tools.register(defineTool({
        name: 'dti_secret_set',
        description: t('tools.secretSet'),
        parameters: {
            value: { type: 'string', required: true, description: t('params.secretValue') },
            ref: { type: 'string', description: t('params.ref') },
        },
        output: {
            render: renderJson,
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    ok: { type: 'boolean', required: true },
                    configured: { type: 'boolean', required: true },
                    writable: { type: 'boolean', required: true },
                    mask: { type: 'string', required: true },
                },
            },
        },
        async execute(args) {
            const ref = String(args.ref || 'FEISHU_APP_SECRET');
            const value = String(args.value || '');
            if (value.length < 8 || value.length > 256 || /\s/.test(value)) {
                throw invalidInput(t('errors.invalidSecret'), { length: value.length });
            }
            if (!ref)
                throw notConfigured(t('errors.emptyRef'));
            await guardUpstream('credentials.set', () => ctx.credentials.set(ref, value));
            const info = await guardUpstream('credentials.describe', () => ctx.credentials.describe(ref));
            const record = isObjectLike(info) ? info : {};
            log('info', t('logs.secretWritten'), { ref, configured: Boolean(record.configured) });
            return { ok: true, configured: Boolean(record.configured), writable: Boolean(record.writable), mask: '••••••••' };
        },
    }));
    ctx.tools.register(defineTool({
        name: 'dti_secret_clear',
        description: t('tools.secretClear'),
        parameters: {
            ref: { type: 'string', description: t('params.ref') },
        },
        output: {
            render: renderJson,
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    ok: { type: 'boolean', required: true },
                    configured: { type: 'boolean', required: true },
                },
            },
        },
        async execute(args) {
            const ref = String(args.ref || 'FEISHU_APP_SECRET');
            if (!ref)
                throw notConfigured(t('errors.emptyRef'));
            await guardUpstream('credentials.unset', () => ctx.credentials.unset(ref));
            log('info', t('logs.secretCleared'), { ref });
            return { ok: true, configured: false };
        },
    }));
}
