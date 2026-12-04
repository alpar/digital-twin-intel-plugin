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
import { loadTemplates, renderTemplate, unresolvedVars, buildRrule, defaultVars } from './lib/template-engine.js'
import { buildRunPrompt } from './lib/prompt-builder.js'
import { createTaskStore } from './lib/task-store.js'
import { createTaskService, TASK_PREFIX } from './lib/task-service.js'
import { createScheduler } from './lib/scheduler.js'
import { nextFireAt, isDue } from './lib/schedule-calc.js'
import { invalidInput, notConfigured, guardUpstream } from './lib/errors.js'
import { translator, resolveLocale } from './lib/i18n.js'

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
  // S6 own scheduler. False keeps the host schedule in charge (safe default and
  // the R2 rollback switch); true hands tick/fire to createScheduler.
  useOwnScheduler: z.boolean().default(false),
  schedulerIntervalMs: z.number().default(60000),
  schedulerLeaseMs: z.number().default(1800000),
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

  // Sidecar store + service: the host schedule is the execution carrier, while
  // DTI keeps the fuller task model (origin/state/category/limits) here. Built
  // lazily so a host without `schedule` still registers the read-only tools.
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
          limits: undefined,
          notifications: undefined,
        })
      }
      return createTaskService({
        store,
        schedule: ctx.schedule,
        definitions,
        defaultCwd: resolved.defaultCwd,
        profileName: 'desktop',
        settings: {},
      })
    })()
    return servicePromise
  }

  // ── S6 own scheduler (dual-write by default) ──────────────────────────────
  // The host schedule stays the source of truth until `useOwnScheduler` flips
  // on. In the default dual-write mode tick() only observes: it recomputes each
  // task's next fire from the DTI trigger and logs any divergence from the host
  // carrier's scheduledAt as `trigger_mismatch`. Nothing here runs at apply()
  // time — the task table and host carriers are read lazily on the first tick,
  // and start() is only armed when the switch is explicitly enabled.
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
      const trigger = row.trigger && typeof row.trigger === 'object'
        ? row.trigger
        : (row.sourceBuiltinId && triggerByTemplate.get(row.sourceBuiltinId)) || undefined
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
    listCarriers: async () => {
      const page = await guardUpstream('schedule.list', () => ctx.schedule.list({}))
      return Array.isArray(page && page.items) ? page.items : []
    },
    nextFireAt,
    isDue,
    log,
    now: () => new Date(),
    state: schedulerState,
    onStateChange: persistSchedulerState,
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
          time: t.time, timezone: t.timezone, agentPreset: t.agentPreset,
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
          agentPreset: { type: 'string', required: true },
        },
      },
    },
    async execute(args, exec) {
      const list = await templates()
      const template = list.find(t => t.id === args.id)
      if (!template) throw invalidInput(t('errors.unknownTemplate', { id: args.id }), { id: args.id })
      const vars = defaultVars(template, args, resolved)
      const instruction = renderTemplate(template, vars).trim()
      const unresolved = unresolvedVars(instruction)
      if (unresolved.length > 0) throw invalidInput(t('errors.unresolvedVars', { vars: unresolved.join(',') }), { unresolved })
      const title = '[DTI] ' + template.title
      // The stored prompt is the full runtime contract. The instruction is the
      // only editable part; the builder supplies identity, background, category
      // guidance and rules at creation time, exactly as the page path does.
      const prompt = buildRunPrompt({
        id: template.id,
        title,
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
      const entry = await guardUpstream('schedule.create', () => ctx.schedule.create({
        title,
        prompt,
        timing: { kind: 'rrule', rrule: buildRrule(template) },
        target: { kind: 'new', create: { cwd: args.cwd || resolved.defaultCwd, agentPreset: template.agentPreset || resolved.defaultPreset } },
      }, exec.agent && exec.agent.session ? exec.agent.session.id : undefined))
      // Register the sidecar model so the page can recognize and edit this task
      // as a builtin (origin/state/category/limits live here, not in the carrier).
      await store.put({
        id: `dti_builtin_${template.id}`,
        origin: 'builtin',
        sourceBuiltinId: template.id,
        state: 'active',
        category: template.category || template.cadence,
        overrides: {},
        carrierId: String(entry.id),
      }).catch(error => log('warn', 'sidecar register failed', { message: String(error?.message ?? error) }))
      log('info', t('logs.taskCreated'), { id: String(entry.id), template: template.id })
      return { id: String(entry.id), title: entry.title, status: entry.status, scheduledAt: entry.scheduledAt, agentPreset: template.agentPreset }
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
      const page = await guardUpstream('schedule.list', () => ctx.schedule.list(args.active === undefined ? {} : { active: args.active }))
      const tasks = page.items.filter(item => String(item.title).startsWith('[DTI] '))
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
