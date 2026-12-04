/**
 * Digital Twin Intel automation plane.
 * Registers template discovery, rendering and schedule creation tools.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineTool } from '@deepseek-ai/dsh-tools'
import z from '@deepseek-ai/schemastery'
import { loadTemplates, renderTemplate, unresolvedVars, defaultVars } from './lib/template-engine.js'
import { buildRunPrompt } from './lib/prompt-builder.js'
import { createTaskStore } from './lib/task-store.js'
import { createTaskService } from './lib/task-service.js'
import { createScheduler } from './lib/scheduler.js'
import { createLauncher } from './lib/subagent-orchestrator.js'
import { createRunner } from './lib/runner.js'
import { runTaskInNewSession } from './lib/session-runner.js'
import { nextFireAt, isDue } from './lib/schedule-calc.js'
import { invalidInput, notConfigured, guardUpstream } from './lib/errors.js'
import { translator, resolveLocale } from './lib/i18n.js'
import { getRuntimeConfig } from '../config/index.js'

export const name = 'dti-automation'


const renderJson = (_args, value) => [{ type: 'text', text: JSON.stringify(value, null, 2) }]
export const inject = ['tools', 'schedule', 'credentials']

const HERE = dirname(fileURLToPath(import.meta.url))

export const Config = z.object({
  templateDir: z.string().default(join(HERE, 'templates')),
  // Resolved at runtime so the plugin is portable across machines and users.
  pipelineRoot: z.string().default(join(homedir(), '.dsh/automation/digital-twin-intel-pipeline')),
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
})

export function apply(ctx, config) {
  const resolved = config
  const templateDir = resolved.templateDir
  const t = translator(resolveLocale(resolved.locale))
  // ctx.logger may be absent in minimal hosts; never let logging break a tool call.
  const log = (level, message, detail) => {
    try {
      const sink = ctx.logger && ctx.logger[level]
      if (typeof sink === 'function') sink.call(ctx.logger, detail === undefined ? message : message + ' ' + JSON.stringify(detail))
    } catch {}
  }

  async function templates() {
    return await loadTemplates(templateDir)
  }

  // A scheduler tick runs outside any tool call, so remember the latest
  // initiating Agent from DTI tool executions; the registry is the fallback.
  let initiatingAgent
  function captureAgent(exec) {
    if (exec && exec.agent && typeof exec.agent === 'object') initiatingAgent = exec.agent
  }
  function resolveParentAgent() {
    if (initiatingAgent !== undefined) return initiatingAgent
    let agents
    try { agents = ctx.get('agents') } catch { agents = undefined }
    if (typeof agents?.currentInitiator === 'function') {
      try {
        const current = agents.currentInitiator()
        if (current !== undefined) return current
      } catch { /* outside an initiator boundary */ }
    }
    if (typeof agents?.list === 'function') {
      try { return agents.list()[0] } catch { /* registry unavailable */ }
    }
    return undefined
  }
  function resolveSubagentProvider(subagents) {
    if (resolved.subagentProvider) return resolved.subagentProvider
    const providers = subagents?.providers
    if (providers instanceof Map && providers.size > 0) return [...providers.keys()][0]
    if (providers && typeof providers === 'object') {
      const key = Object.keys(providers)[0]
      if (key) return key
    }
    throw notConfigured('no subagent provider is registered')
  }

  /**
   * S7 execution seam: one stored task -> one Runner run. The launcher is bound
   * lazily from the live host services so `apply()` stays cheap and headless.
   */
  async function runScheduledTask(task) {
    // Production path: a fresh Session in the task's Workspace, never a child
    // subagent of whatever session happened to trigger the scheduler.
    let sessionController
    try { sessionController = ctx.get('sessionController') } catch { sessionController = undefined }
    if (sessionController && typeof sessionController.create === 'function' && typeof sessionController.prompt === 'function') {
      return runTaskInNewSession(ctx, task, {
        runRoot: join(resolved.pipelineRoot, 'runs'),
        fallbackCwd: resolved.defaultCwd,
        runtime: getRuntimeConfig(),
        trigger: 'scheduled',
        profileName: 'desktop',
      })
    }
    // Headless/test fallback: keep the old subagent seam when no session
    // controller is mounted. Real desktop hosts always take the branch above.
    const list = await templates()
    const template = list.find(item => item.id === (task.sourceBuiltinId || task.id))
    const roles = Array.isArray(template?.roles) && template.roles.length > 0
      ? template.roles
      : [{ id: 'main', wave: 1 }]
    let subagents
    try { subagents = ctx.get('subagents') } catch { subagents = undefined }
    if (!subagents || typeof subagents.startActivation !== 'function') {
      throw notConfigured('sessionController or ctx.subagents is required for scheduled runs')
    }
    const parent = resolveParentAgent()
    if (parent === undefined) throw notConfigured('no initiating agent is available for a scheduled run')
    const launcher = createLauncher({
      subagents,
      provider: resolveSubagentProvider(subagents),
      parent,
      cwd: resolved.defaultCwd,
    })
    const runner = createRunner({ launcher, runsRoot: join(resolved.pipelineRoot, 'runs'), ctx: { config: getRuntimeConfig() } })
    return runner({
      taskId: task.id,
      title: task.title,
      instruction: task.instruction,
      trigger: task.trigger,
      roles,
    })
  }

  // Sidecar store + service: the local task table is the single source of
  // truth since S7; the service owns CRUD and delegates execution to the
  // Runner seam above.
  const store = createTaskStore({ root: resolved.pipelineRoot })
  let servicePromise
  async function service() {
    if (servicePromise !== undefined) return servicePromise
    servicePromise = (async () => {
      const definitions = new Map()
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
        })
      }
      return createTaskService({
        store,
        definitions,
        defaultCwd: resolved.defaultCwd,
        profileName: 'desktop',
        settings: {},
        runTask: runScheduledTask,
      })
    })()
    return servicePromise
  }

  // ── S6 own scheduler (own mode; dual-write is the rollback seam) ───────────
  // The local task table is the source of truth. `useOwnScheduler` defaults to
  // true; false keeps the scheduler in observe-only dual-write mode, where
  // tick() only recomputes next fire and logs divergence as `trigger_mismatch`.
  // Nothing runs at apply() time — the task table is read lazily on first tick.
  const schedulerState = { lastFiredAt: {}, leases: {} }
  const schedulerFile = join(resolved.pipelineRoot, 'runs', 'scheduler.json')
  let schedulerHydrated = false
  async function hydrateSchedulerState() {
    if (schedulerHydrated) return
    schedulerHydrated = true
    try {
      const parsed = JSON.parse(await readFile(schedulerFile, 'utf8'))
      if (parsed && parsed.lastFiredAt && typeof parsed.lastFiredAt === 'object') Object.assign(schedulerState.lastFiredAt, parsed.lastFiredAt)
      if (parsed && parsed.leases && typeof parsed.leases === 'object') Object.assign(schedulerState.leases, parsed.leases)
    } catch { /* first run: no state file yet */ }
  }
  async function persistSchedulerState() {
    try {
      await mkdir(dirname(schedulerFile), { recursive: true })
      await writeFile(schedulerFile, JSON.stringify({ lastFiredAt: schedulerState.lastFiredAt, leases: schedulerState.leases }, null, 2), 'utf8')
    } catch (error) {
      log('warn', 'scheduler_state_persist_failed', { message: String((error && error.message) || error) })
    }
  }
  async function schedulerTasks() {
    await hydrateSchedulerState()
    const triggerByTemplate = new Map()
    try {
      for (const template of await templates()) {
        triggerByTemplate.set(template.id, { cadence: template.cadence, time: template.time, timeZone: template.timezone, weekdays: template.weekdays })
      }
    } catch { /* templates are optional for scheduling */ }
    const rows = await store.list()
    return rows.map((row) => {
      // New rows mirror their effective trigger at the top level. Legacy rows
      // created before S7 keep it inside `custom`/`overrides`; fall back so an
      // upgrade never silently stops scheduling an old task.
      const trigger = row.trigger && typeof row.trigger === 'object'
        ? row.trigger
        : (row.custom && typeof row.custom.trigger === 'object'
          ? row.custom.trigger
          : (row.overrides && typeof row.overrides.trigger === 'object'
            ? row.overrides.trigger
            : (row.sourceBuiltinId && triggerByTemplate.get(row.sourceBuiltinId)) || undefined))
      return {
        id: row.id,
        carrierId: row.carrierId,
        state: row.state,
        createdAt: row.createdAt,
        trigger,
        lastFiredAt: schedulerState.lastFiredAt[row.id],
      }
    })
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
    intervalMs: resolved.schedulerIntervalMs,
    leaseMs: resolved.schedulerLeaseMs,
  })
  try { ctx.dtiScheduler = scheduler } catch { /* host ctx may be read-only */ }
  if (resolved.useOwnScheduler === true) scheduler.start({ intervalMs: resolved.schedulerIntervalMs })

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
      const list = await templates()
      return {
        templates: list.map(t => ({
          id: t.id, title: t.title, description: t.description, cadence: t.cadence,
          time: t.time, timezone: t.timezone,
          output: t.output, variables: t.variables,
        })),
        total: list.length,
      }
    },
  }))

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
      const list = await templates()
      const template = list.find(t => t.id === args.id)
      if (!template) throw invalidInput(t('errors.unknownTemplate', { id: args.id }), { id: args.id })
      const vars = defaultVars(template, args, resolved)
      const instruction = renderTemplate(template, vars).trim()
      const unresolvedList = unresolvedVars(instruction)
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
      })
      log('info', t('logs.templateRendered'), { id: template.id, unresolved: unresolvedList.length })
      return { id: template.id, title: template.title, prompt, unresolved: unresolvedList }
    },
  }))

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
      captureAgent(exec)
      const list = await templates()
      const template = list.find(t => t.id === args.id)
      if (!template) throw invalidInput(t('errors.unknownTemplate', { id: args.id }), { id: args.id })
      const vars = defaultVars(template, args, resolved)
      const instruction = renderTemplate(template, vars).trim()
      const unresolved = unresolvedVars(instruction)
      if (unresolved.length > 0) throw invalidInput(t('errors.unresolvedVars', { vars: unresolved.join(',') }), { unresolved })
      // S7b: the local task table replaces the host carrier. `enableTemplate`
      // creates (or reuses) the builtin row; the rendered instruction for this
      // caller's date/runId is stored as a builtin override.
      const svc = await service()
      const created = await svc.enableTemplate(template.id)
      const task = await svc.patch(created.id, { instruction })
      const scheduledAt = nextFireAt(task.trigger, new Date())
      log('info', t('logs.taskCreated'), { id: task.id, template: template.id })
      return {
        id: task.id,
        title: task.title,
        status: task.state,
        scheduledAt: scheduledAt ? scheduledAt.toISOString() : '',
      }
    },
  }))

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
      const svc = await service()
      const all = await svc.list()
      const tasks = args.active === undefined
        ? all
        : all.filter(task => (task.state === 'active') === Boolean(args.active))
      log('info', t('logs.taskListed'), { total: tasks.length })
      return { tasks, total: tasks.length }
    },
  }))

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
      const ref = args.ref || 'FEISHU_APP_SECRET'
      const info = await guardUpstream('credentials.describe', () => ctx.credentials.describe(ref))
      return { configured: Boolean(info.configured), writable: Boolean(info.writable), mask: info.masked || '••••••••' }
    },
  }))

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
      const ref = args.ref || 'FEISHU_APP_SECRET'
      const value = String(args.value || '')
      if (value.length < 8 || value.length > 256 || /\s/.test(value)) {
        throw invalidInput(t('errors.invalidSecret'), { length: value.length })
      }
      if (!ref) throw notConfigured(t('errors.emptyRef'))
      await guardUpstream('credentials.set', () => ctx.credentials.set(ref, value))
      const info = await guardUpstream('credentials.describe', () => ctx.credentials.describe(ref))
      log('info', t('logs.secretWritten'), { ref, configured: Boolean(info.configured) })
      return { ok: true, configured: Boolean(info.configured), writable: Boolean(info.writable), mask: '••••••••' }
    },
  }))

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
      const ref = args.ref || 'FEISHU_APP_SECRET'
      if (!ref) throw notConfigured(t('errors.emptyRef'))
      await guardUpstream('credentials.unset', () => ctx.credentials.unset(ref))
      log('info', t('logs.secretCleared'), { ref })
      return { ok: true, configured: false }
    },
  }))

}
