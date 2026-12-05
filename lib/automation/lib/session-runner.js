/**
 * Run one DTI task in a fresh Session owned by the task's Workspace.
 *
 * This is the CapGen-style execution seam: the task does not become a child
 * subagent of the page session. It creates a normal Session through the host
 * session controller, submits the layered run prompt, waits for the Agent to
 * become idle, and records the result in the same runs.jsonl shape the page
 * already reads.
 */
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { cp, mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';
import { buildRunPrompt } from './prompt-builder.js';
import { normalizePipelinePaths } from '../../paths.js';
import { buildCard, send as sendFeishu } from './feishu.js';
import { reportDigest } from '../../plugin-page/server/index.js';
import { writeAgent, writeRun, writeWave } from './run-record.js';
import { outcomeOf } from './run-status.js';
import { notConfigured, upstream } from './errors.js';
const pad = (value) => String(value).padStart(2, '0');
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
function codeOf(error) {
    if (isObjectLike(error)) {
        const code = error.code;
        if (code)
            return String(code);
    }
    return '';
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
/** Last durable turn outcome, used to settle the run from reality. */
function lastTurnEnd(session) {
    try {
        if (typeof session?.snapshotEvents !== 'function')
            return undefined;
        const events = session.snapshotEvents(0);
        if (!Array.isArray(events))
            return undefined;
        for (let index = events.length - 1; index >= 0; index -= 1) {
            const event = events[index];
            if (isObjectLike(event) && event.type === 'turn/end')
                return event;
        }
    }
    catch { /* a missing session log cannot rewrite the run result */ }
    return undefined;
}
/**
 * Record the fire in the scheduler's persisted state. A manual run is a real
 * occurrence: without this, the next scheduler tick still sees the task as due
 * and starts a duplicate independent Session after a restart.
 */
async function markSchedulerFired(runRoot, taskId, finishedAt) {
    if (!runRoot)
        return;
    const file = join(runRoot, 'scheduler.json');
    try {
        let state = {};
        try {
            const parsed = JSON.parse(await readFile(file, 'utf8'));
            state = isObjectLike(parsed) ? parsed : {};
        }
        catch { /* first run */ }
        if (!isObjectLike(state.lastFiredAt))
            state.lastFiredAt = {};
        if (!isObjectLike(state.leases))
            state.leases = {};
        state.lastFiredAt[String(taskId)] = finishedAt;
        delete state.leases[String(taskId)];
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, JSON.stringify(state, null, 2), 'utf8');
    }
    catch { /* persistence is best-effort; the in-memory merge still holds */ }
}
function makeRunId(taskId) {
    const now = new Date();
    const stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate())
        + '-' + pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + pad(now.getUTCSeconds());
    const safe = String(taskId || 'task').replace(/[^a-zA-Z0-9_-]+/g, '-').slice(0, 48);
    return 'run-' + safe + '-' + stamp + '-' + randomBytes(2).toString('hex');
}
function workspaceFor(ctx, task, fallbackPath) {
    let registry;
    try {
        registry = ctx.get?.('workspaceRegistry');
    }
    catch {
        registry = undefined;
    }
    const registryLike = isObjectLike(registry) ? registry : undefined;
    const entities = registryLike && typeof registryLike.list === 'function'
        ? registryLike.list()
        : [];
    const wanted = String(task.workspace || '').trim();
    let entity = wanted && registryLike && typeof registryLike.get === 'function'
        ? registryLike.get(wanted)
        : undefined;
    if (!entity && wanted)
        entity = entities.find(item => String(item.path || '') === wanted);
    // Older task rows may store a display title instead of an id. Resolve that
    // title against the live registry; a renamed workspace keeps its id, so the
    // id lookup above remains the normal path.
    if (!entity && task.workspaceTitle) {
        entity = entities.find(item => String(item.title || '') === String(task.workspaceTitle));
    }
    if (!entity && entities.length > 0 && !wanted)
        entity = entities[0];
    if (!entity)
        return { id: '', title: String(task.workspaceTitle || ''), path: fallbackPath };
    return { id: String(entity.id || ''), title: String(entity.title || ''), path: String(entity.path || fallbackPath) };
}
async function runWorkspaceFor(ctx, task, fallbackPath) {
    // Keep the task's own workspace. The runner syncs artifacts to the canonical
    // pipeline root after the turn instead of moving the session there.
    return workspaceFor(ctx, task, fallbackPath);
}
/** Copy this run's workspace artifacts to the canonical pipeline root. */
async function syncRunArtifacts(workspacePath, pipelineRoot, runId, startedAt) {
    const sourceRoot = String(workspacePath || '').trim();
    const targetRoot = String(pipelineRoot || '').trim();
    if (!sourceRoot || !targetRoot || sourceRoot === targetRoot)
        return;
    try {
        const sourceRun = join(sourceRoot, 'runs', runId);
        try {
            const info = await stat(sourceRun);
            if (info.isDirectory()) {
                const targetRun = join(targetRoot, 'runs', runId);
                await mkdir(dirname(targetRun), { recursive: true });
                await cp(sourceRun, targetRun, { recursive: true, force: true });
            }
        }
        catch { /* no run artifact directory */ }
        const sourceReports = join(sourceRoot, 'reports');
        const targetReports = join(targetRoot, 'reports');
        const names = await readdir(sourceReports).catch(() => []);
        const cutoff = (startedAt instanceof Date ? startedAt.getTime() : Date.now()) - 60_000;
        for (const name of names) {
            if (!name.endsWith('.md'))
                continue;
            const source = join(sourceReports, name);
            try {
                const info = await stat(source);
                if (info.mtimeMs < cutoff)
                    continue;
                await mkdir(targetReports, { recursive: true });
                await cp(source, join(targetReports, name), { force: true });
            }
            catch { /* one report must not fail the run */ }
        }
    }
    catch { /* artifact sync is best-effort; the run record still writes */ }
}
async function newestReport(reportRoot, startedAt) {
    let names = [];
    try {
        names = await readdir(reportRoot);
    }
    catch {
        return '';
    }
    const cutoff = (startedAt instanceof Date ? startedAt.getTime() : Date.now()) - 60_000;
    let best = '';
    let bestMtime = 0;
    for (const name of names) {
        if (!name.endsWith('.md'))
            continue;
        try {
            const info = await stat(join(reportRoot, name));
            if (info.mtimeMs < cutoff || info.mtimeMs < bestMtime)
                continue;
            best = join(reportRoot, name);
            bestMtime = info.mtimeMs;
        }
        catch { /* unreadable report */ }
    }
    return best;
}
/** Deliver a finished run to Feishu when the task and runtime ask for it. */
async function deliverRun(task, runtime, pipelineRoot, status, runId, startedAt) {
    const notify = isObjectLike(task.notifications) ? task.notifications : {};
    if (notify.feishu !== true)
        return undefined;
    if (runtime.pushEnabled === false || runtime.autoPublish === false)
        return undefined;
    if (status === 'succeeded' && notify.onSuccess === false)
        return undefined;
    if (status === 'failed' && notify.onFailure === false)
        return undefined;
    if (status !== 'succeeded' && status !== 'failed')
        return undefined;
    const report = pipelineRoot ? await newestReport(join(pipelineRoot, 'reports'), startedAt) : '';
    const title = String(runtime.feishuTitlePrefix || '数字孪生情报') + ' · ' + String(task.title || task.id || '任务');
    const statusText = status === 'succeeded' ? '成功' : '失败';
    const reportLabel = report ? '报告：' + basename(report) : '报告：未生成';
    // A successful run pushes a layered digest of the report; a failure (or a run
    // with no report) falls back to a compact status card.
    let digest = null;
    if (report && status === 'succeeded') {
        try {
            digest = reportDigest(await readFile(report, 'utf8'));
        }
        catch {
            digest = null;
        }
    }
    const card = digest && (digest.summary || (digest.items && digest.items.length))
        ? buildCard({ title, status, subtitle: statusText + ' · ' + reportLabel, summary: digest.summary, items: digest.items })
        : buildCard({
            title, status,
            body: [
                '状态：' + statusText,
                '任务：' + String(task.title || task.id || ''),
                '运行：' + String(runId || ''),
                reportLabel,
            ].join('\n'),
        });
    return await sendFeishu(runtime.feishuWebhook, card, { config: runtime });
}
function sessionControllerOf(ctx) {
    const controller = serviceOf(ctx, 'sessionController');
    if (!isObjectLike(controller) || typeof controller.create !== 'function' || typeof controller.prompt !== 'function') {
        throw notConfigured('sessionController.create/prompt is required for task runs');
    }
    return controller;
}
/** MM-DD + task name + a stable 8-hex run hash. */
function sessionTitle(task, startedAt, runId) {
    const trigger = task && isObjectLike(task.trigger) ? task.trigger : undefined;
    const timeZone = String(trigger?.timeZone || task?.timeZone || 'Asia/Shanghai');
    let stamp = '';
    try {
        const parts = new Intl.DateTimeFormat('en-US', {
            timeZone, month: '2-digit', day: '2-digit',
        }).formatToParts(startedAt instanceof Date ? startedAt : new Date(startedAt));
        const value = (type) => parts.find(part => part.type === type)?.value || '';
        stamp = value('month') + '-' + value('day');
    }
    catch {
        const date = startedAt instanceof Date ? startedAt : new Date(startedAt);
        stamp = String(date.getUTCMonth() + 1).padStart(2, '0') + '-' + String(date.getUTCDate()).padStart(2, '0');
    }
    const name = String(task?.title || task?.id || '任务').replace(/^\[DTI\]\s*/, '').replace(/\s+/g, ' ').trim() || '任务';
    const hash = createHash('sha256').update(String(runId || '')).digest('hex').slice(0, 8);
    return (stamp + ' ' + name + ' ' + hash).slice(0, 120);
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
        const addError = (message, code) => {
            const text = String(message || '').trim();
            if (text)
                errors.push({ severity: 'error', message: text, code: String(code || '') });
        };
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
            try {
                writeRun(runRoot, liveRecord);
                writeWave(runRoot, runId, { wave: 1, status: 'running', roles: ['main'] });
                writeAgent(runRoot, runId, { wave: 1, role: 'main', status: 'running' });
            }
            catch { /* live progress is best-effort; the terminal record still writes */ }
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
        // Deduplicate by message, keep insertion order, cap the panel length.
        const seenError = new Set();
        const errorList = errors
            .filter(item => { if (seenError.has(item.message))
            return false; seenError.add(item.message); return true; })
            .slice(0, 50);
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
        try {
            writeRun(runRoot, record);
            writeWave(runRoot, runId, { wave: 1, status, roles: ['main'] });
            writeAgent(runRoot, runId, { wave: 1, role: 'main', status });
        }
        catch { /* a recording failure must not erase the task result */ }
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
