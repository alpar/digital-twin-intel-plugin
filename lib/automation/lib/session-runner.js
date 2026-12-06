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
import { appendError, codeOf, dedupeErrors, deliverRun, isObjectLike, lastTurnEnd, makeRunId, markSchedulerFired, messageOf, pushRunError, runWorkspaceFor, serviceOf, sessionControllerOf, sessionTitle, syncRunArtifacts, toolResultText, writeLiveRun, writeTerminalRun, } from './session-runner-support.js';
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
 * A one-line summary of what a tool call was asked to do. The point is to let a
 * reader judge a failure without opening the session: which URL, which query,
 * which file. Never the whole payload.
 */
function callSummaryOf(data) {
    const args = isObjectLike(data.arguments) ? data.arguments : isObjectLike(data.args) ? data.args : undefined;
    if (args === undefined)
        return '';
    const pick = (key) => {
        const value = args[key];
        if (typeof value === 'string')
            return value.trim();
        if (Array.isArray(value))
            return value.map(item => String(item)).join(', ');
        return '';
    };
    const parts = [];
    for (const key of ['url', 'query', 'queries', 'path', 'file_path', 'command', 'name']) {
        const value = pick(key);
        if (value)
            parts.push(value.length > 120 ? value.slice(0, 117) + '...' : value);
        if (parts.length >= 2)
            break;
    }
    return parts.join(' · ');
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
        let stopSessionEvents;
        let agent;
        // Collect each distinct error so the Runs page can expand a run into a
        // detail list (severity + message + code), the way CapGen records errors.
        const errors = [];
        const addError = (message, code) => { appendError(errors, message, code); };
        // Tool call names arrive on `tool/call`; `tool/result` carries only the
        // callId. CapGen keeps the same correlation map so a failure names its tool.
        const toolNames = new Map();
        // What each call was asked to do. A bare error message ("SSRF blocked") is
        // not actionable; knowing the call targeted 36kr.com is.
        const toolCalls = new Map();
        const trackedSessionIds = new Set();
        try {
            const created = await sessionController.create({
                ...(workspace.id ? { workspaceId: workspace.id } : { cwd: workspace.path }),
                agentPreset: String(task.mode || options.agentPreset || 'digital-twin-intel'),
            });
            const createdRecord = created;
            sessionId = String(createdRecord.sessionId || '');
            if (!sessionId)
                throw upstream('sessionController.create returned no sessionId');
            trackedSessionIds.add(sessionId);
            // CapGen parity: collect failures from every session in this run's tree,
            // not just the main session. A subagent's search/tool failure reaches the
            // run record through `session/event` and the parentSession lineage.
            const trackSession = (session) => {
                if (!isObjectLike(session))
                    return false;
                let cursor = session;
                const visited = new Set();
                for (let hops = 0; cursor !== undefined && hops < 32; hops += 1) {
                    const id = String(cursor.id || '');
                    if (id.length === 0)
                        return false;
                    if (id === sessionId || trackedSessionIds.has(id)) {
                        trackedSessionIds.add(id);
                        return true;
                    }
                    if (visited.has(id))
                        return false;
                    visited.add(id);
                    // The durable header is exposed both flattened on the session and (on
                    // some hosts) under `.header`; read either, or a subagent's lineage is
                    // invisible and its failures never reach the run record.
                    const header = isObjectLike(cursor.header)
                        ? cursor.header
                        : undefined;
                    const parent = String(header?.parentSession || cursor.parentSession || '');
                    if (parent.length === 0)
                        return false;
                    cursor = { id: parent };
                }
                return false;
            };
            if (typeof ctx.on === 'function') {
                stopSessionEvents = ctx.on('session/event', (...args) => {
                    const session = args[0];
                    const event = isObjectLike(args[1]) ? args[1] : undefined;
                    if (!trackSession(session) || event === undefined)
                        return;
                    const data = isObjectLike(event.data) ? event.data : undefined;
                    if ((event.type === 'tool/call' || event.type === 'tool/ptc-dispatch') && data !== undefined) {
                        const callId = String(data.callId || '');
                        const name = String(data.name || 'tool');
                        if (callId.length > 0) {
                            toolNames.set(callId, name);
                            const summary = callSummaryOf(data);
                            if (summary)
                                toolCalls.set(callId, summary);
                        }
                        return;
                    }
                    if (event.type !== 'tool/result' || data === undefined)
                        return;
                    const message = isObjectLike(data.message) ? data.message : undefined;
                    if (message?.isError !== true)
                        return;
                    const errorInfo = isObjectLike(data.error) ? data.error : undefined;
                    const callId = String(message?.toolCallId || '');
                    const failureText = toolResultText(message?.content);
                    const reason = String(errorInfo?.reason || errorInfo?.message || '').trim();
                    pushRunError(errors, {
                        phase: 'tool',
                        code: errorInfo?.code || errorInfo?.name || 'tool_error',
                        // Keep the tool's own message and the transport reason: either alone
                        // can be uninformative.
                        message: [failureText, reason && !failureText.includes(reason) ? reason : '']
                            .filter(Boolean).join(' — ') || '工具调用失败。',
                        ...(toolNames.get(callId) === undefined ? {} : { tool: toolNames.get(callId) }),
                        ...(callId.length === 0 ? {} : { callId }),
                        ...(toolCalls.get(callId) === undefined ? {} : { call: toolCalls.get(callId) }),
                    });
                });
            }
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
                    // Keep the receiver: waitForTreeWork reads `this.manager`; a detached
                    // function call throws "Cannot read properties of undefined
                    // (reading 'manager')" even though the service is healthy.
                    const waitForTreeWork = subagents.waitForTreeWork;
                    while (await waitForTreeWork.call(subagents, agent))
                        await agent.whenIdle();
                }
                const sessions = serviceOf(ctx, 'sessions');
                try {
                    await sessions?.flush?.(agent.session);
                }
                catch { /* optional persistence flush */ }
            }
            finally {
                if (typeof stopSessionEvents === 'function')
                    stopSessionEvents();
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
        const delivery = await deliverRun(task, runtime, pipelineRoot, status, runId, startedAt);
        // A push failure is part of the run's evidence trail even when the run
        // itself succeeded. Expected off-states (disabled/quiet/not configured)
        // are preferences, not failures.
        if (isObjectLike(delivery) && delivery.ok === false) {
            const code = String(delivery.code || 'delivery_failed');
            if (!['push_disabled', 'channel_disabled', 'quiet_hours', 'not_configured'].includes(code)) {
                pushRunError(errors, {
                    phase: 'delivery', severity: 'warn', code,
                    message: '飞书推送失败：' + String(delivery.detail || code),
                });
            }
        }
        const errorList = dedupeErrors(errors);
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
