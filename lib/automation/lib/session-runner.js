/**
 * Run one DTI task in a fresh Session owned by the task's Workspace.
 *
 * This is the CapGen-style execution seam: the task does not become a child
 * subagent of the page session. It creates a normal Session through the host
 * session controller, submits the layered run prompt, waits for the Agent to
 * become idle, and records the result in the same runs.jsonl shape the page
 * already reads.
 *
 * Pure support (types, workspace/artifact adapters, delivery and record
 * writers) lives in `session-runner-support.ts`; this module owns the run
 * state machine and its four public exports.
 */
import { randomUUID } from 'node:crypto';
import { dirname, join } from 'node:path';
import { buildRunPrompt } from './prompt-builder.js';
import { normalizePipelinePaths } from '../../paths.js';
import { outcomeOf } from './run-status.js';
import { upstream } from './errors.js';
import { appendError, codeOf, dedupeErrors, deliverRun, isObjectLike, lastTurnEnd, makeRunId, markSchedulerFired, messageOf, runWorkspaceFor, serviceOf, sessionControllerOf, sessionTitle, syncRunArtifacts, writeLiveRun, writeTerminalRun, } from './session-runner-support.js';
/**
 * Process-wide run state shared by every execution surface (the page's manual
 * run and the task scheduler) because both import this module once per host.
 * `active` is the single-flight guard: one task can never be started twice in
 * the same process, even if a scheduled catch-up fires while a manual run is
 * still alive. `lastFinishedAt` lets the scheduler treat a manual run as the
 * day's fire so it does not catch up behind it.
 */
export const taskRunState = {
    active: new Map(),
    lastFinishedAt: new Map(),
    schedulerState: undefined,
};
/** Share the scheduler's in-memory state so a manual run advances it too. */
export function bindSchedulerState(state) {
    if (state && typeof state === 'object')
        taskRunState.schedulerState = state;
}
/** Whether a task currently owns a live run in this process. */
export function isTaskRunning(taskId) {
    return taskRunState.active.has(String(taskId ?? ''));
}
/**
 * Create and drive one run. Returns the same record shape as the wave runner.
 * `trigger` is `scheduled` for scheduler runs and `manual` for page actions.
 */
export async function runTaskInNewSession(ctx, task, options = {}) {
    const sessionController = sessionControllerOf(ctx);
    const runId = makeRunId(task.id);
    const taskKey = String(task.id || '');
    // Single-flight: the scheduler's own lease cannot see a manual run, so the
    // shared guard lives here, on the one seam every execution path uses.
    if (taskRunState.active.has(taskKey))
        throw upstream('task is already running: ' + taskKey);
    taskRunState.active.set(taskKey, runId);
    const startedAt = new Date();
    const pipelineRoot = String(options.pipelineRoot || (options.runRoot ? dirname(options.runRoot) : '') || '').trim();
    const workspace = await runWorkspaceFor(ctx, task, options.fallbackCwd || process.cwd());
    const runRoot = options.runRoot || join(pipelineRoot || workspace.path || options.fallbackCwd || process.cwd(), 'runs');
    const runtime = options.runtime || {};
    const triggerLabel = options.trigger === 'manual' ? 'manual' : 'scheduled';
    // The host `sessionController.prompt(request, signal)` is a Remote method:
    // its second argument is a required AbortSignal, and the implementation
    // calls `signal.throwIfAborted()` before admitting the prompt. Own a
    // run-level controller so a cancelled/aborted run also stops admission.
    const lifetime = new AbortController();
    const abortSignal = options.signal;
    if (abortSignal) {
        if (abortSignal.aborted)
            lifetime.abort(abortSignal.reason);
        else
            abortSignal.addEventListener('abort', () => lifetime.abort(abortSignal.reason), { once: true });
    }
    try {
        let sessionId = '';
        let failure = '';
        let agent;
        // Collect each distinct error so the Runs page can expand a run into a
        // detail list (severity + message + code), the way CapGen records errors.
        const errors = [];
        const addError = (message, code) => { appendError(errors, message, code); };
        try {
            const created = await sessionController.create({
                ...(workspace.id ? { workspaceId: workspace.id } : { cwd: workspace.path }),
                agentPreset: String(task.mode || options.agentPreset || 'digital-twin-intel'),
            });
            const createdRecord = created;
            sessionId = String(createdRecord.sessionId || '');
            if (!sessionId)
                throw upstream('sessionController.create returned no sessionId');
            // Publish the live phase before the prompt. The page dedupes by runId and
            // keeps the last row, so this enables live polling and the cancel action;
            // the terminal record appended below replaces it in the view.
            const liveRecord = {
                runId,
                taskId: String(task.id || ''),
                title: String(task.title || task.id || ''),
                status: 'running',
                trigger: triggerLabel === 'manual' ? '手动运行' : '定时触发',
                startedAt: startedAt.toISOString(),
                finishedAt: '',
                durationMs: 0,
                errorCount: 0,
                sessionId,
                workspace: workspace.id,
                workspaceTitle: workspace.title,
                workspacePath: workspace.path,
                roles: [{ id: 'main', wave: 1, status: 'running' }],
                waves: [{ wave: 1, status: 'running', roles: ['main'] }],
                runtime,
            };
            writeLiveRun(runRoot, liveRecord);
            try {
                await sessionController.rename({ sessionId, title: sessionTitle(task, startedAt, runId) });
            }
            catch { /* title is cosmetic; a missing rename must not fail the run */ }
            const resolved = await sessionController.resolveAgent(sessionId);
            const resolvedRecord = resolved;
            if (!resolved || !resolvedRecord.agent)
                throw upstream('sessionController.resolveAgent returned no agent');
            agent = resolvedRecord.agent;
            const outputRoot = (workspace.path || pipelineRoot || options.fallbackCwd);
            // First the exact current root (works for any custom root), then
            // machine-specific roots from stored tasks and shipped placeholders.
            const remapToWorkspace = (value) => {
                let out = String(value ?? '');
                if (pipelineRoot && pipelineRoot !== outputRoot)
                    out = out.split(pipelineRoot).join(outputRoot);
                return normalizePipelinePaths(out, outputRoot);
            };
            const context = remapToWorkspace(task.context || '');
            const taskTrigger = isObjectLike(task.trigger) ? task.trigger : undefined;
            const taskLimits = isObjectLike(task.limits) ? task.limits : undefined;
            const taskEffectiveLimits = isObjectLike(task.effectiveLimits) ? task.effectiveLimits : undefined;
            let prompt = buildRunPrompt({
                id: task.id,
                title: '[DTI] ' + String(task.title || task.id || ''),
                description: task.description,
                instruction: task.instruction,
                category: task.category,
                context,
                templateVersion: task.templateVersion,
                runId,
                occurrence: runId,
                trigger: triggerLabel,
                profileName: options.profileName || 'desktop',
                mode: task.mode || 'digital-twin-intel',
                workspaceTitle: workspace.title,
                workspace: outputRoot,
                pipelineRoot: pipelineRoot || outputRoot,
                now: Date.now(),
                timeZone: taskTrigger?.timeZone || task.timeZone || 'Asia/Shanghai',
                timeoutMinutes: taskEffectiveLimits?.runTimeoutMinutes || taskLimits?.runTimeoutMinutes || 60,
                idleMinutes: taskEffectiveLimits?.idleTimeoutMinutes || taskLimits?.idleTimeoutMinutes || 5,
            });
            // A task may carry an absolute pipeline path outside its order; the
            // session runs in its own workspace, so rewrite those paths too.
            prompt = remapToWorkspace(prompt);
            const stopError = typeof ctx.on === 'function'
                ? ctx.on('agent/error', (payload) => {
                    const { agent: subject, error } = payload;
                    if (subject === agent || (isObjectLike(subject) && isObjectLike(agent) && subject.id === agent.id)) {
                        failure = messageOf(error);
                        addError(messageOf(error), codeOf(error) || (isObjectLike(error) ? String(error.name || '') : ''));
                    }
                })
                : undefined;
            try {
                await sessionController.prompt({
                    requestId: 'dti-' + randomUUID(),
                    sessionId,
                    mode: 'queue',
                    content: [{ type: 'text', text: prompt }],
                    clientTimeZone: taskTrigger?.timeZone || task.timeZone || 'Asia/Shanghai',
                }, lifetime.signal);
                await agent.whenIdle();
                const subagents = serviceOf(ctx, 'subagents');
                if (isObjectLike(subagents) && typeof subagents.waitForTreeWork === 'function') {
                    const waitForTreeWork = subagents.waitForTreeWork;
                    while (await waitForTreeWork(agent))
                        await agent.whenIdle();
                }
                const sessions = serviceOf(ctx, 'sessions');
                try {
                    await sessions?.flush?.(agent.session);
                }
                catch { /* optional persistence flush */ }
            }
            finally {
                if (typeof stopError === 'function')
                    stopError();
            }
        }
        catch (error) {
            failure = messageOf(error);
            addError(failure, codeOf(error));
        }
        const finishedAt = new Date();
        await syncRunArtifacts(workspace.path, pipelineRoot, runId, startedAt);
        // The host settles a turn with a durable `turn/end` event. Read it after
        // the Agent goes idle: a user cancel or a turn error must not be recorded
        // as a green "succeeded" run just because the Session stopped cleanly.
        const turnEnd = lastTurnEnd(agent?.session);
        const turnReason = turnEnd?.data?.reason;
        let status = 'failed';
        let message = failure;
        if (failure) {
            status = 'failed';
        }
        else if (turnEnd) {
            status = outcomeOf({ kind: turnReason?.kind === undefined ? undefined : String(turnReason.kind), hasTurnBoundary: true, timeout: turnReason?.timeout === true });
            if (status === 'canceled')
                message = '运行已取消（' + String(turnReason?.reason?.kind || 'user') + '）';
            else if (status === 'failed') {
                message = String(turnReason?.error?.message || 'agent turn failed');
                addError(message, turnReason?.error?.code);
            }
        }
        else {
            status = 'unknown_after_restart';
            message = 'no turn boundary was recorded';
            addError(message, 'NO_TURN_BOUNDARY');
        }
        const errorList = dedupeErrors(errors);
        const delivery = await deliverRun(task, runtime, pipelineRoot, status, runId, startedAt);
        const record = {
            runId,
            taskId: String(task.id || ''),
            title: String(task.title || task.id || ''),
            status,
            trigger: triggerLabel === 'manual' ? '手动运行' : '定时触发',
            startedAt: startedAt.toISOString(),
            finishedAt: finishedAt.toISOString(),
            durationMs: finishedAt.getTime() - startedAt.getTime(),
            errorCount: status === 'failed' ? Math.max(1, errorList.length) : errorList.length,
            sessionId,
            workspace: workspace.id,
            workspaceTitle: workspace.title,
            workspacePath: workspace.path,
            roles: [{ id: 'main', wave: 1, status }],
            waves: [{ wave: 1, status, roles: ['main'] }],
            runtime,
            ...(errorList.length > 0 ? { errors: errorList } : {}),
            ...(delivery === undefined ? {} : { delivery }),
        };
        if (message)
            record.message = message;
        writeTerminalRun(runRoot, record);
        // A manual run is the day's fire. Advance both the live scheduler state
        // and scheduler.json, otherwise the next tick catches up behind it and
        // creates a duplicate independent Session.
        const finishedIso = finishedAt.toISOString();
        taskRunState.lastFinishedAt.set(taskKey, finishedIso);
        if (taskRunState.schedulerState?.lastFiredAt)
            taskRunState.schedulerState.lastFiredAt[taskKey] = finishedIso;
        await markSchedulerFired(runRoot, taskKey, finishedIso);
        return record;
    }
    finally {
        taskRunState.active.delete(taskKey);
    }
}
