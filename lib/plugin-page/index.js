/**
 * Host half of the DTi Intel page bundle.
 *
 * The 1,135-line monolith now only assembles: one context, seven service maps
 * and one dispatcher. Every route's behaviour lives in `service/*.ts`; the
 * machinery (auth, method gate, body cap, error mapping) lives in
 * `dispatcher.ts`.
 */
import z from '@deepseek-ai/schemastery';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { notConfigured } from '../automation/lib/errors.js';
import { openDomainAccess } from '../automation/lib/domain-access.js';
import { getRuntimeConfig } from '../config/index.js';
import { PANEL_ID, PAGE_ROUTE, PLUGIN_NAME } from './contract.js';
import { createDispatcher, makeAuthorize } from './dispatcher.js';
import { createBoardService } from './service/board.js';
import { createPageContext } from './service/context.js';
import { createFeishuHandlers } from './service/feishu.js';
import { createReportsService } from './service/reports.js';
import { createRunsService } from './service/runs.js';
import { createSystemService } from './service/system.js';
import { createTasksService } from './service/tasks.js';
import { createTemplatesService } from './service/templates.js';
import { listMarkdownTemplates } from './server/index.js';
export { PANEL_ID, PAGE_ROUTE };
export const name = PLUGIN_NAME;
/**
 * `storageDomain` is the plugin's own data plane (task table, run records,
 * report index). Declaring it makes the host resolve the service before this
 * plugin mounts; without it `ctx.get('storageDomain')` answers undefined and the
 * plugin would silently fall back to a private in-memory table.
 */
export const inject = ['storageDomain'];
/** Markdown templates shipped inside this package (lib/automation/templates after build). */
export const BUNDLED_TEMPLATE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'automation', 'templates');
/**
 * No data-root setting: a run's files belong to the workspace its session runs
 * in. The page reads and writes through that workspace, which is also the only
 * directory an unattended run is allowed to write to.
 */
export const Config = z.object({
    /** Workspace used when a task has none registered. Empty follows the host default. */
    defaultWorkspacePath: z.string().default('').volatile(),
    /** Older build's `tasks.json`, imported once on upgrade. Empty means none. */
    legacyTaskFile: z.string().default('').volatile(),
});
/** .volatile() fields resolve to a wrapper with get(); a bare read yields the wrapper itself. */
export function readSetting(settings, key, fallback) {
    const source = settings && typeof settings === 'object' ? settings : {};
    const value = source[key];
    const plain = value && typeof value.get === 'function'
        ? value.get()
        : value;
    return (plain === undefined || plain === null || plain === '' ? fallback : plain);
}
/** Assemble PageContext + the seven service maps + one dispatcher. */
export function createPageHandler(options = {}) {
    const context = createPageContext(options);
    const handlers = {
        ...createReportsService(context),
        ...createRunsService(context),
        ...createTasksService(context),
        ...createTemplatesService(context),
        ...createSystemService(context),
        ...createBoardService(context),
        ...createFeishuHandlers(context),
    };
    return createDispatcher({
        handlers,
        ...(options.authorize === undefined ? {} : { authorize: options.authorize }),
    });
}
/** Load one automation runtime module, preferring the compiled TS copy. */
async function loadAutomation(name) {
    let lastError;
    for (const specifier of ['../automation/lib/' + name + '.js', '../../automation/lib/' + name + '.js']) {
        try {
            return await import(specifier);
        }
        catch (error) {
            lastError = error;
        }
    }
    throw lastError instanceof Error ? lastError : new Error('automation module unavailable: ' + name);
}
/**
 * Execution seam for the page's "run now" action. Binds the live subagent
 * services lazily; when the host cannot supply them the action reports 503
 * rather than pretending a run started.
 */
function buildPageRunTask(ctx, workspaceRoot, explicitProvider) {
    return async (task) => {
        let sessionController;
        try {
            sessionController = ctx.get('sessionController');
        }
        catch {
            sessionController = undefined;
        }
        const controller = sessionController;
        if (controller && typeof controller.create === 'function' && typeof controller.prompt === 'function') {
            const mod = await loadAutomation('session-runner');
            const runTaskInNewSession = mod.runTaskInNewSession;
            return runTaskInNewSession(ctx, task, {
                runtime: getRuntimeConfig(),
                trigger: 'manual',
                profileName: 'desktop',
            });
        }
        const templates = [];
        for (const row of listMarkdownTemplates(BUNDLED_TEMPLATE_DIR)) {
            if (!templates.some(existing => existing.id === row.id))
                templates.push(row);
        }
        const template = templates.find(item => item.id === (task.sourceBuiltinId || task.id));
        const roles = Array.isArray(template?.roles) && template.roles.length > 0
            ? template.roles
            : [{ id: 'main', wave: 1 }];
        let subagents;
        try {
            subagents = ctx.get('subagents');
        }
        catch {
            subagents = undefined;
        }
        const agentService = subagents;
        if (!agentService || typeof agentService.startActivation !== 'function') {
            throw notConfigured('ctx.subagents.startActivation is required for page-triggered runs');
        }
        let provider = explicitProvider;
        const providers = agentService.providers;
        if (!provider && providers instanceof Map && providers.size > 0)
            provider = String([...providers.keys()][0]);
        if (!provider && providers && typeof providers === 'object')
            provider = String(Object.keys(providers)[0] || '');
        if (!provider)
            throw notConfigured('no subagent provider is registered');
        let agents;
        try {
            agents = ctx.get('agents');
        }
        catch {
            agents = undefined;
        }
        const agentRegistry = agents;
        let parent;
        if (typeof agentRegistry?.currentInitiator === 'function') {
            try {
                parent = agentRegistry.currentInitiator();
            }
            catch {
                parent = undefined;
            }
        }
        if (parent === undefined && typeof agentRegistry?.list === 'function') {
            try {
                parent = agentRegistry.list()[0];
            }
            catch {
                parent = undefined;
            }
        }
        if (parent === undefined)
            throw notConfigured('no initiating agent is available for a page-triggered run');
        const orchestrator = await loadAutomation('subagent-orchestrator');
        const createLauncher = orchestrator.createLauncher;
        const launcher = createLauncher({ subagents, provider, parent, cwd: workspaceRoot });
        const runnerModule = await loadAutomation('runner');
        const createRunner = runnerModule.createRunner;
        const runner = createRunner({ launcher, runsRoot: join(workspaceRoot, 'runs'), ctx: { config: getRuntimeConfig() } });
        return runner({
            taskId: task.id,
            title: task.title,
            instruction: task.instruction,
            trigger: task.trigger,
            roles,
        });
    };
}
export function apply(ctx, config) {
    const settings = config || {};
    const authorize = makeAuthorize(ctx);
    const workspaceRoot = String(readSetting(settings, 'defaultWorkspacePath', '')) || process.cwd();
    // The page reads and writes the same host-owned task table the automation
    // plane uses. Two stores over two files would let the page and the scheduler
    // disagree about which tasks exist — the exact split this refactor removes.
    const domain = openDomainAccess(ctx);
    const runTable = {
        get: (key) => domain.domain?.tables.runs?.get(key),
        put: async (key, value) => {
            await domain.ready();
            await domain.domain?.tables.runs?.put(key, value);
        },
        delete: async (key) => {
            await domain.ready();
            await domain.domain?.tables.runs?.delete(key);
        },
        entries: () => {
            const table = domain.domain?.tables.runs;
            if (table !== undefined)
                return table.entries();
            const empty = new Map();
            return empty.entries();
        },
    };
    const reportTable = {
        get: (key) => domain.domain?.tables.reports?.get(key),
        put: async (key, value) => {
            await domain.ready();
            await domain.domain?.tables.reports?.put(key, value);
        },
        entries: () => {
            const table = domain.domain?.tables.reports;
            if (table !== undefined)
                return table.entries();
            const empty = new Map();
            return empty.entries();
        },
    };
    const taskTable = {
        get: (key) => domain.domain?.tables.tasks?.get(key),
        put: async (key, value) => {
            await domain.ready();
            await domain.domain?.tables.tasks?.put(key, value);
        },
        delete: async (key) => {
            await domain.ready();
            await domain.domain?.tables.tasks?.delete(key);
        },
        entries: () => {
            const table = domain.domain?.tables.tasks;
            if (table !== undefined)
                return table.entries();
            const empty = new Map();
            return empty.entries();
        },
    };
    // The domain handle lives as long as this plugin's registration; the host
    // closes it when the plugin unloads, so no explicit dispose call is needed
    // here. `dispose()` stays available for tests that open one directly.
    ctx.inject(['webServer'], injected => {
        const webCtx = injected;
        const register = () => webCtx.webServer.register({
            kind: 'prefix',
            path: PAGE_ROUTE,
            handler: createPageHandler({
                workspaceRoot,
                taskTable,
                taskReady: () => domain.ready(),
                reportTable,
                runRoot: runTable,
                legacyTaskFile: String(readSetting(settings, 'legacyTaskFile', '')),
                getDefaultSchedule: () => ({ daily: '08:00', weekly: 'MON 09:00' }),
                bundledTemplateRoot: BUNDLED_TEMPLATE_DIR,
                profileName: readSetting(settings, 'profileName', 'desktop'),
                authorize,
                runTask: buildPageRunTask(ctx, workspaceRoot, String(readSetting(settings, 'subagentProvider', ''))),
                getSessionController: () => {
                    try {
                        return ctx.get('sessionController');
                    }
                    catch {
                        return undefined;
                    }
                },
                listModes: async () => {
                    try {
                        const registry = ctx.get('agentPresets');
                        if (!registry || typeof registry.list !== 'function')
                            return [];
                        return (await registry.list())
                            // The host's own picker drops a row carrying `broken`: it failed
                            // to activate, so a task created against it would fail at run time.
                            .filter(preset => preset.broken === undefined)
                            // Only presets that can run a task belong here. The `ddi-` ids are
                            // this plugin's leaf roles — they exist to be spawned by the lead
                            // and never schedule anything themselves. Everything else stays,
                            // including the host's own modes, so this list matches the host's.
                            .filter(preset => {
                            const id = String(preset.id || '');
                            return id !== '' && !id.startsWith('ddi-');
                        })
                            .map(preset => ({
                            id: String(preset.id || ''),
                            title: String(preset.name || preset.id || ''),
                            description: String(preset.description || ''),
                        }));
                    }
                    catch {
                        return [];
                    }
                },
                listWorkspaces: () => {
                    try {
                        const registry = ctx.get('workspaceRegistry');
                        return registry && typeof registry.list === 'function'
                            ? registry.list().map(workspace => ({ id: String(workspace.id), title: String(workspace.title || workspace.path || ''), path: String(workspace.path || '') }))
                            : [];
                    }
                    catch {
                        return [];
                    }
                },
                getWorkspaceTitle: (id) => {
                    try {
                        const registry = ctx.get('workspaceRegistry');
                        const workspace = registry && typeof registry.get === 'function' ? registry.get(id) : undefined;
                        return workspace && workspace.title ? String(workspace.title) : '';
                    }
                    catch {
                        return '';
                    }
                },
                getSchedulerStatus: () => {
                    try {
                        const scheduler = ctx.get('dtiScheduler');
                        return scheduler && typeof scheduler.status === 'function' ? scheduler.status() : undefined;
                    }
                    catch {
                        return undefined;
                    }
                },
            }),
        });
        if (typeof webCtx.effect === 'function')
            webCtx.effect(register, 'ddi-daily-page: report data route');
        else
            register();
    });
    ctx.logger?.info?.('ddi-daily-page: host route active at ' + PAGE_ROUTE);
}
