/**
 * Automation runtime assembly: task table, runner seam and own scheduler.
 *
 * Kept out of `index.ts` so the plugin entry only owns config and the wiring of
 * the three tool families. Everything here is created lazily on `apply()`.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { loadTemplates } from './lib/template-engine.js';
import { createTaskStore } from './lib/task-store.js';
import { createTaskService } from './lib/task-service.js';
import { createOwnerLease } from './lib/owner-lease.js';
import { writeRun } from './lib/run-record.js';
import { createScheduler } from './lib/scheduler.js';
import { createLauncher } from './lib/subagent-orchestrator.js';
import { createRunner } from './lib/runner.js';
import { runTaskInNewSession, isTaskRunning, taskRunState, bindSchedulerState } from './lib/session-runner.js';
import { nextFireAt, isDue } from './lib/schedule-calc.js';
import { notConfigured } from './lib/errors.js';
import { translator, resolveLocale } from './lib/i18n.js';
import { getRuntimeConfig, taskSettingsFromRuntime } from '../config/index.js';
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
export function createAutomationRuntime(ctx, config) {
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
    // initiating Agent from DDI tool executions; the registry is the fallback.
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
                    // The shipped revision, so a task can tell its definition is stale.
                    version: template.version,
                    category: template.category || template.cadence,
                    title: template.title,
                    description: template.description,
                    // The authored order, not the rendered body: the body is the plugin's
                    // execution scaffolding and prompt-builder emits its own run header,
                    // so rendering it here both duplicated the prompt and stored one
                    // run's ids and paths inside a definition that must stay static.
                    instruction: template.instruction.trim(),
                    // Plugin-owned scaffolding rides on the definition, with its
                    // {{placeholders}} intact; prompt-builder renders them per run.
                    ...(template.body.trim() ? { context: template.body.trim() } : {}),
                    ...(template.output.trim() ? { output: template.output.trim() } : {}),
                    trigger: {
                        cadence: template.cadence,
                        time: template.time,
                        timeZone: template.timezone,
                        weekdays: template.weekdays,
                        ...(template.cadence === 'monthly' && template.dayOfMonth !== undefined ? { dayOfMonth: template.dayOfMonth } : {}),
                    },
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
                settings: taskSettingsFromRuntime(),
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
        // Occurrence keys already claimed. Persisted, or a restart would re-fire an
        // instant that was already handled.
        lastHandled: {},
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
            if (isObjectLike(state.lastHandled))
                Object.assign(schedulerState.lastHandled, state.lastHandled);
        }
        catch { /* first run: no state file yet */ }
    }
    async function persistSchedulerState() {
        try {
            await mkdir(dirname(schedulerFile), { recursive: true });
            await writeFile(schedulerFile, JSON.stringify({ lastFiredAt: schedulerState.lastFiredAt, leases: schedulerState.leases, lastHandled: schedulerState.lastHandled }, null, 2), 'utf8');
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
    // One process per profile owns the schedule; the rest stand by. The lease
    // lives beside the scheduler state so both survive together.
    const ownerLease = createOwnerLease({
        directory: join(resolved.pipelineRoot, 'runs', 'owner'),
        ownerId: `owner-${process.pid}-${Math.random().toString(36).slice(2, 8)}`,
        leaseMs: Number(resolved.schedulerLeaseMs) > 0 ? Number(resolved.schedulerLeaseMs) : 30 * 60_000,
        profileKey: 'desktop',
    });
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
        ownership: ownerLease,
        keyPrefix: 'ddi',
        // A scheduled run needs the session controller; ticking before it exists
        // would burn the occurrence instead of retrying it on the next tick.
        isReady: () => {
            try {
                const getService = ctx.get;
                if (typeof getService !== 'function')
                    return false;
                return getService.call(ctx, 'sessionController') !== undefined;
            }
            catch {
                return false;
            }
        },
        // A skipped occurrence is recorded, so a gap on the board has an explanation
        // instead of looking like nothing ever happened.
        onSkipped: async (task, info) => {
            try {
                writeRun(join(resolved.pipelineRoot, 'runs'), {
                    runId: `skipped-${String(task.id)}-${Date.now().toString(36)}`,
                    taskId: String(task.id || ''),
                    title: String(task.title || task.id || ''),
                    status: 'skipped_overlap',
                    trigger: '定时触发',
                    startedAt: info.scheduledFor || new Date().toISOString(),
                    finishedAt: new Date().toISOString(),
                    durationMs: 0,
                    errorCount: 1,
                    sessionId: '',
                    workspace: String(task.workspace || ''),
                    workspaceTitle: String(task.workspaceTitle || ''),
                    workspacePath: '',
                    roles: [],
                    waves: [],
                    errors: [{
                            phase: 'schedule',
                            severity: 'warning',
                            code: 'SKIPPED_OVERLAP',
                            message: info.reason === 'already_handled'
                                ? '该调度点此前已处理，本次不重复触发。'
                                : '上一次运行尚未结束，本调度点跳过。',
                            at: new Date().toISOString(),
                        }],
                });
            }
            catch { /* recording a skip must never break the tick */ }
        },
    });
    try {
        ctx.dtiScheduler = scheduler;
    }
    catch { /* host ctx may be read-only */ }
    if (resolved.useOwnScheduler === true)
        scheduler.start({ intervalMs: resolved.schedulerIntervalMs });
    return {
        deps: {
            t,
            log,
            templates,
            service,
            config: { pipelineRoot: resolved.pipelineRoot, timezone: resolved.timezone },
            captureAgent,
            credentials: ctx.credentials,
        },
    };
}
