/**
 * Run one DTI task in a fresh Session owned by the task's Workspace.
 *
 * This is the CapGen-style execution seam: the task does not become a child
 * subagent of the page session. It creates a normal Session through the host
 * session controller, submits the layered run prompt, waits for the Agent to
 * become idle, and records the result in the same runs.jsonl shape the page
 * already reads.
 */
import { randomBytes, randomUUID } from 'node:crypto'
import { join } from 'node:path'
import { buildRunPrompt } from './prompt-builder.js'
import { writeAgent, writeRun, writeWave } from './run-record.js'
import { notConfigured, upstream } from './errors.js'

const pad = value => String(value).padStart(2, '0')

function makeRunId(taskId) {
  const now = new Date()
  const stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate())
    + '-' + pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + pad(now.getUTCSeconds())
  const safe = String(taskId || 'task').replace(/[^a-zA-Z0-9_-]+/g, '-').slice(0, 48)
  return 'run-' + safe + '-' + stamp + '-' + randomBytes(2).toString('hex')
}

function workspaceFor(ctx, task, fallbackPath) {
  let registry
  try { registry = ctx.get('workspaceRegistry') } catch { registry = undefined }
  const entities = registry && typeof registry.list === 'function' ? registry.list() : []
  const wanted = String(task.workspace || '').trim()
  let entity = wanted && registry && typeof registry.get === 'function' ? registry.get(wanted) : undefined
  if (!entity && wanted) entity = entities.find(item => String(item.path || '') === wanted)
  if (!entity && entities.length > 0) entity = entities[0]
  if (!entity && wanted) return { id: '', title: String(task.workspaceTitle || ''), path: wanted }
  if (!entity) return { id: '', title: '', path: fallbackPath }
  return { id: String(entity.id || ''), title: String(entity.title || ''), path: String(entity.path || fallbackPath) }
}

function sessionControllerOf(ctx) {
  let controller
  try { controller = ctx.get('sessionController') } catch { controller = undefined }
  if (!controller || typeof controller.create !== 'function' || typeof controller.prompt !== 'function') {
    throw notConfigured('sessionController.create/prompt is required for task runs')
  }
  return controller
}

/** Human-readable session title, kept under the host's 120-char convention. */
function sessionTitle(task) {
  return ('DTI · ' + String(task.title || task.id || '任务')).slice(0, 120)
}

/**
 * Create and drive one run. Returns the same record shape as the wave runner.
 * `trigger` is `scheduled` for scheduler runs and `manual` for page actions.
 */
export async function runTaskInNewSession(ctx, task, options = {}) {
  const sessionController = sessionControllerOf(ctx)
  const runId = makeRunId(task.id)
  const startedAt = new Date()
  const workspace = workspaceFor(ctx, task, options.fallbackCwd || process.cwd())
  const runRoot = options.runRoot || join(workspace.path || options.fallbackCwd || process.cwd(), 'runs')
  const runtime = options.runtime || {}
  const triggerLabel = options.trigger === 'manual' ? 'manual' : 'scheduled'
  // The host `sessionController.prompt(request, signal)` is a Remote method:
  // its second argument is a required AbortSignal, and the implementation
  // calls `signal.throwIfAborted()` before admitting the prompt. Calling it
  // with a request object only throws "Cannot read properties of undefined
  // (reading 'throwIfAborted')" before the Session ever runs. Own a run-level
  // controller so a cancelled/aborted run can also stop prompt admission.
  const lifetime = new AbortController()
  if (options.signal) {
    if (options.signal.aborted) lifetime.abort(options.signal.reason)
    else options.signal.addEventListener('abort', () => lifetime.abort(options.signal.reason), { once: true })
  }
  let sessionId = ''
  let failure = ''
  let agent

  try {
    const created = await sessionController.create({
      ...(workspace.id ? { workspaceId: workspace.id } : { cwd: workspace.path }),
      agentPreset: task.mode || options.agentPreset || 'digital-twin-intel',
    })
    sessionId = String(created.sessionId || '')
    if (!sessionId) throw upstream('sessionController.create returned no sessionId')
    try {
      await sessionController.rename({ sessionId, title: sessionTitle(task) })
    } catch { /* title is cosmetic; a missing rename must not fail the run */ }

    const resolved = await sessionController.resolveAgent(sessionId)
    if (!resolved || !resolved.agent) throw upstream('sessionController.resolveAgent returned no agent')
    agent = resolved.agent

    const prompt = buildRunPrompt({
      id: task.id,
      title: '[DTI] ' + String(task.title || task.id || ''),
      description: task.description,
      instruction: task.instruction,
      category: task.category,
      context: task.context,
      templateVersion: task.templateVersion,
      runId,
      occurrence: runId,
      trigger: triggerLabel,
      profileName: options.profileName || 'desktop',
      mode: task.mode || 'digital-twin-intel',
      workspaceTitle: workspace.title,
      workspace: workspace.path,
      now: Date.now(),
      timeZone: task.trigger?.timeZone || task.timeZone || 'Asia/Shanghai',
      timeoutMinutes: task.effectiveLimits?.runTimeoutMinutes || task.limits?.runTimeoutMinutes || 60,
      idleMinutes: task.effectiveLimits?.idleTimeoutMinutes || task.limits?.idleTimeoutMinutes || 5,
    })

    const stopError = typeof ctx.on === 'function'
      ? ctx.on('agent/error', ({ agent: subject, error }) => {
        if (subject === agent || subject?.id === agent?.id) failure = String(error?.message || error)
      })
      : undefined
    try {
      await sessionController.prompt({
        requestId: 'dti-' + randomUUID(),
        sessionId,
        mode: 'queue',
        content: [{ type: 'text', text: prompt }],
        clientTimeZone: task.trigger?.timeZone || task.timeZone || 'Asia/Shanghai',
      }, lifetime.signal)
      await agent.whenIdle()
      const subagents = (() => { try { return ctx.get('subagents') } catch { return undefined } })()
      if (subagents && typeof subagents.waitForTreeWork === 'function') {
        while (await subagents.waitForTreeWork(agent)) await agent.whenIdle()
      }
      try { await ctx.get('sessions')?.flush?.(agent.session) } catch { /* optional persistence flush */ }
    } finally {
      if (typeof stopError === 'function') stopError()
    }
  } catch (error) {
    failure = String(error?.message || error)
  }

  const finishedAt = new Date()
  const status = failure ? 'failed' : 'succeeded'
  const record = {
    runId,
    taskId: String(task.id || ''),
    title: String(task.title || task.id || ''),
    status,
    trigger: triggerLabel === 'manual' ? '手动运行' : '定时触发',
    startedAt: startedAt.toISOString(),
    finishedAt: finishedAt.toISOString(),
    durationMs: finishedAt.getTime() - startedAt.getTime(),
    errorCount: failure ? 1 : 0,
    sessionId,
    workspace: workspace.id,
    workspaceTitle: workspace.title,
    workspacePath: workspace.path,
    roles: [{ id: 'main', wave: 1, status }],
    waves: [{ wave: 1, status, roles: ['main'] }],
    runtime,
  }
  if (failure) record.message = failure
  try {
    writeRun(runRoot, record)
    writeWave(runRoot, runId, { wave: 1, status, roles: ['main'] })
    writeAgent(runRoot, runId, { wave: 1, role: 'main', status })
  } catch { /* a recording failure must not erase the task result */ }
  return record
}
