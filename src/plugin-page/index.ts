/**
 * Host half of the DTi Intel page bundle.
 *
 * The 1,135-line monolith now only assembles: one context, seven service maps
 * and one dispatcher. Every route's behaviour lives in `service/*.ts`; the
 * machinery (auth, method gate, body cap, error mapping) lives in
 * `dispatcher.ts`.
 */
import z from '@deepseek-ai/schemastery'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { notConfigured } from '../automation/lib/errors.js'
import { openDomainAccess } from '../automation/lib/domain-access.js'
import { getRuntimeConfig } from '../config/index.js'
import { PANEL_ID, PAGE_ROUTE, PLUGIN_NAME } from './contract.js'
import { createDispatcher, makeAuthorize } from './dispatcher.js'
import { createBoardService } from './service/board.js'
import { createPageContext, type PageHandlerOptions, type PageHandlers } from './service/context.js'
import { createFeishuHandlers } from './service/feishu.js'
import { createReportsService } from './service/reports.js'
import { createRunsService } from './service/runs.js'
import { createSystemService } from './service/system.js'
import { createTasksService } from './service/tasks.js'
import { createTemplatesService } from './service/templates.js'
import { listMarkdownTemplates } from './server/index.js'
import type { TemplateRow } from './server/templates.js'
import type { ResolvedTask } from '../automation/lib/task-model.js'

export { PANEL_ID, PAGE_ROUTE }
export const name = PLUGIN_NAME

/**
 * `storageDomain` is the plugin's own data plane (task table, run records,
 * report index). Declaring it makes the host resolve the service before this
 * plugin mounts; without it `ctx.get('storageDomain')` answers undefined and the
 * plugin would silently fall back to a private in-memory table.
 */
export const inject = ['storageDomain']

/** Markdown templates shipped inside this package (lib/automation/templates after build). */
export const BUNDLED_TEMPLATE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'automation', 'templates')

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
})

/** .volatile() fields resolve to a wrapper with get(); a bare read yields the wrapper itself. */
export function readSetting<T>(settings: unknown, key: string, fallback: T): T {
  const source = settings && typeof settings === 'object' ? settings as Record<string, unknown> : {}
  const value = source[key]
  const plain = value && typeof (value as { get?: () => unknown }).get === 'function'
    ? (value as { get: () => unknown }).get()
    : value
  return (plain === undefined || plain === null || plain === '' ? fallback : plain) as T
}

/** Assemble PageContext + the seven service maps + one dispatcher. */
export function createPageHandler(options: PageHandlerOptions = {}): ReturnType<typeof createDispatcher> {
  const context = createPageContext(options)
  const handlers: PageHandlers = {
    ...createReportsService(context),
    ...createRunsService(context),
    ...createTasksService(context),
    ...createTemplatesService(context),
    ...createSystemService(context),
    ...createBoardService(context),
    ...createFeishuHandlers(context),
  }
  return createDispatcher({
    handlers,
    ...(options.authorize === undefined ? {} : { authorize: options.authorize }),
  })
}

/** Minimal Cordis context shape used by apply; the host provides more. */
interface PagePluginContext {
  get(name: string): unknown
  inject(deps: string[], fn: (ctx: PagePluginContext) => void): unknown
  logger?: { info?: (message: string) => void }
}

interface WebServerLike {
  register(options: { kind: 'prefix'; path: string; handler: (req: never, res: never) => unknown }): unknown
}

interface WebContext extends PagePluginContext {
  effect?: (fn: () => unknown, label?: string) => unknown
  webServer: WebServerLike
}

type AnyFn = (...args: unknown[]) => unknown

/** Load one automation runtime module, preferring the compiled TS copy. */
async function loadAutomation(name: string): Promise<Record<string, AnyFn>> {
  let lastError: unknown
  for (const specifier of ['../automation/lib/' + name + '.js', '../../automation/lib/' + name + '.js']) {
    try {
      return await import(specifier) as Record<string, AnyFn>
    } catch (error) {
      lastError = error
    }
  }
  throw lastError instanceof Error ? lastError : new Error('automation module unavailable: ' + name)
}

/**
 * Execution seam for the page's "run now" action. Binds the live subagent
 * services lazily; when the host cannot supply them the action reports 503
 * rather than pretending a run started.
 */
function buildPageRunTask(ctx: PagePluginContext, workspaceRoot: string, explicitProvider: string): (task: ResolvedTask) => Promise<unknown> {
  return async (task: ResolvedTask): Promise<unknown> => {
    let sessionController: unknown
    try { sessionController = ctx.get('sessionController') } catch { sessionController = undefined }
    const controller = sessionController as { create?: unknown; prompt?: unknown } | undefined
    if (controller && typeof controller.create === 'function' && typeof controller.prompt === 'function') {
      const mod = await loadAutomation('session-runner')
      const runTaskInNewSession = mod.runTaskInNewSession as AnyFn
      return runTaskInNewSession(ctx, task, {
        runtime: getRuntimeConfig(),
        trigger: 'manual',
        profileName: 'desktop',
      })
    }
    const templates: TemplateRow[] = []
    for (const row of listMarkdownTemplates(BUNDLED_TEMPLATE_DIR)) {
      if (!templates.some(existing => existing.id === row.id)) templates.push(row)
    }
    const template = templates.find(item => item.id === (task.sourceBuiltinId || task.id)) as (typeof templates[number] & { roles?: unknown }) | undefined
    const roles = Array.isArray(template?.roles) && template.roles.length > 0
      ? template.roles
      : [{ id: 'main', wave: 1 }]
    let subagents: unknown
    try { subagents = ctx.get('subagents') } catch { subagents = undefined }
    const agentService = subagents as { startActivation?: unknown; providers?: unknown } | undefined
    if (!agentService || typeof agentService.startActivation !== 'function') {
      throw notConfigured('ctx.subagents.startActivation is required for page-triggered runs')
    }
    let provider = explicitProvider
    const providers = agentService.providers
    if (!provider && providers instanceof Map && providers.size > 0) provider = String([...providers.keys()][0])
    if (!provider && providers && typeof providers === 'object') provider = String(Object.keys(providers)[0] || '')
    if (!provider) throw notConfigured('no subagent provider is registered')
    let agents: unknown
    try { agents = ctx.get('agents') } catch { agents = undefined }
    const agentRegistry = agents as { currentInitiator?: unknown; list?: unknown } | undefined
    let parent: unknown
    if (typeof agentRegistry?.currentInitiator === 'function') {
      try { parent = (agentRegistry.currentInitiator as () => unknown)() } catch { parent = undefined }
    }
    if (parent === undefined && typeof agentRegistry?.list === 'function') {
      try { parent = (agentRegistry.list as () => unknown[])()[0] } catch { parent = undefined }
    }
    if (parent === undefined) throw notConfigured('no initiating agent is available for a page-triggered run')
    const orchestrator = await loadAutomation('subagent-orchestrator')
    const createLauncher = orchestrator.createLauncher as AnyFn
    const launcher = createLauncher({ subagents, provider, parent, cwd: workspaceRoot })
    const runnerModule = await loadAutomation('runner')
    const createRunner = runnerModule.createRunner as AnyFn
    const runner = createRunner({ launcher, runsRoot: join(workspaceRoot, 'runs'), ctx: { config: getRuntimeConfig() } })
    return (runner as (input: unknown) => Promise<unknown>)({
      taskId: task.id,
      title: task.title,
      instruction: task.instruction,
      trigger: task.trigger,
      roles,
    })
  }
}

export function apply(ctx: PagePluginContext, config?: Record<string, unknown>): void {
  const settings = config || {}
  const authorize = makeAuthorize(ctx)
  const workspaceRoot = String(readSetting(settings, 'defaultWorkspacePath', '')) || process.cwd()
  // The page reads and writes the same host-owned task table the automation
  // plane uses. Two stores over two files would let the page and the scheduler
  // disagree about which tasks exist — the exact split this refactor removes.
  const domain = openDomainAccess(ctx as unknown as { get?: (name: string) => unknown })
  const runTable = {
    get: (key: string): unknown => domain.domain?.tables.runs?.get(key),
    put: async (key: string, value: unknown): Promise<void> => {
      await domain.ready()
      await domain.domain?.tables.runs?.put(key, value)
    },
    delete: async (key: string): Promise<void> => {
      await domain.ready()
      await domain.domain?.tables.runs?.delete(key)
    },
    entries: (): IterableIterator<[string, unknown]> => {
      const table = domain.domain?.tables.runs
      if (table !== undefined) return table.entries()
      const empty = new Map<string, unknown>()
      return empty.entries()
    },
  }
  const reportTable = {
    get: (key: string): unknown => domain.domain?.tables.reports?.get(key),
    put: async (key: string, value: unknown): Promise<void> => {
      await domain.ready()
      await domain.domain?.tables.reports?.put(key, value)
    },
    entries: (): IterableIterator<[string, unknown]> => {
      const table = domain.domain?.tables.reports
      if (table !== undefined) return table.entries()
      const empty = new Map<string, unknown>()
      return empty.entries()
    },
  }
  const taskTable = {
    get: (key: string): unknown => domain.domain?.tables.tasks?.get(key),
    put: async (key: string, value: unknown): Promise<void> => {
      await domain.ready()
      await domain.domain?.tables.tasks?.put(key, value)
    },
    delete: async (key: string): Promise<void> => {
      await domain.ready()
      await domain.domain?.tables.tasks?.delete(key)
    },
    entries: (): IterableIterator<[string, unknown]> => {
      const table = domain.domain?.tables.tasks
      if (table !== undefined) return table.entries()
      const empty = new Map<string, unknown>()
      return empty.entries()
    },
  }
  // The domain handle lives as long as this plugin's registration; the host
  // closes it when the plugin unloads, so no explicit dispose call is needed
  // here. `dispose()` stays available for tests that open one directly.
  ctx.inject(['webServer'], injected => {
    const webCtx = injected as WebContext
    const register = (): unknown => webCtx.webServer.register({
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
          try { return ctx.get('sessionController') as never } catch { return undefined }
        },
        listModes: async () => {
          try {
            const registry = ctx.get('agentPresets') as { list?: () => Promise<Array<Record<string, unknown>>> } | undefined
            if (!registry || typeof registry.list !== 'function') return []
            return (await registry.list())
              // The host's own picker drops a row carrying `broken`: it failed
              // to activate, so a task created against it would fail at run time.
              .filter(preset => preset.broken === undefined)
              // Only presets that can run a task belong here. The `ddi-` ids are
              // this plugin's leaf roles — they exist to be spawned by the lead
              // and never schedule anything themselves. Everything else stays,
              // including the host's own modes, so this list matches the host's.
              .filter(preset => {
                const id = String(preset.id || '')
                return id !== '' && !id.startsWith('ddi-')
              })
              .map(preset => ({
                id: String(preset.id || ''),
                title: String(preset.name || preset.id || ''),
                description: String(preset.description || ''),
              }))
          } catch { return [] }
        },
        listWorkspaces: () => {
          try {
            const registry = ctx.get('workspaceRegistry') as { list?: () => Array<Record<string, unknown>> } | undefined
            return registry && typeof registry.list === 'function'
              ? registry.list().map(workspace => ({ id: String(workspace.id), title: String(workspace.title || workspace.path || ''), path: String(workspace.path || '') }))
              : []
          } catch { return [] }
        },
        getWorkspaceTitle: (id: string) => {
          try {
            const registry = ctx.get('workspaceRegistry') as { get?: (id: string) => Record<string, unknown> | undefined } | undefined
            const workspace = registry && typeof registry.get === 'function' ? registry.get(id) : undefined
            return workspace && workspace.title ? String(workspace.title) : ''
          } catch { return '' }
        },
        getSchedulerStatus: () => {
          try {
            const scheduler = ctx.get('dtiScheduler') as { status?: () => unknown } | undefined
            return scheduler && typeof scheduler.status === 'function' ? scheduler.status() : undefined
          } catch { return undefined }
        },
      }),
    })
    if (typeof webCtx.effect === 'function') webCtx.effect(register, 'ddi-daily-page: report data route')
    else register()
  })
  ctx.logger?.info?.('ddi-daily-page: host route active at ' + PAGE_ROUTE)
}
