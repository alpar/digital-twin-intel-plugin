/**
 * Host half of the Digital Twin Intel page bundle.
 *
 * The 1,135-line monolith now only assembles: one context, seven service maps
 * and one dispatcher. Every route's behaviour lives in `service/*.ts`; the
 * machinery (auth, method gate, body cap, error mapping) lives in
 * `dispatcher.ts`.
 */
import z from '@deepseek-ai/schemastery'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { buildCard } from '../automation/lib/feishu.js'
import { notConfigured } from '../automation/lib/errors.js'
import { createFeishuService, type CredentialStore } from '../feishu/service.js'
import { getRuntimeConfig, updateRuntimeConfig } from '../config/index.js'
import { defaultPipelineRoot } from '../paths.js'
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
import { listMarkdownTemplates, listTemplates } from './server/index.js'
import type { ResolvedTask } from '../automation/lib/task-model.js'

export { PANEL_ID, PAGE_ROUTE }
export const name = PLUGIN_NAME

/** Resolved once: the same value feeds the schema default and the fallback. */
const DEFAULT_PIPELINE_ROOT = defaultPipelineRoot()

/** Markdown templates shipped inside this package (lib/automation/templates after build). */
export const BUNDLED_TEMPLATE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'automation', 'templates')

export const Config = z.object({
  pipelineRoot: z.string().default(DEFAULT_PIPELINE_ROOT).volatile(),
  scheduleFilter: z.string().default('[DTI] ').volatile(),
  maxReports: z.number().min(5).max(200).default(60).volatile(),
  maxRuns: z.number().min(5).max(500).default(40).volatile(),
  // One workspace has one bot, so the credential lives here and a task carries
  // only a boolean. `volatile` here is schemastery's stable-reference mode, not
  // a secrecy flag: the value is stored like any other field, so treat the
  // plugin config as secret-bearing.
  feishuWebhook: z.string().default('').volatile()
    .description('飞书机器人 webhook。留空则任务里的飞书开关无效。'),
  feishuTitlePrefix: z.string().default('数字孪生情报').volatile()
    .description('推送卡片标题前缀。'),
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
function buildPageRunTask(ctx: PagePluginContext, pipelineRoot: string, explicitProvider: string): (task: ResolvedTask) => Promise<unknown> {
  return async (task: ResolvedTask): Promise<unknown> => {
    let sessionController: unknown
    try { sessionController = ctx.get('sessionController') } catch { sessionController = undefined }
    const controller = sessionController as { create?: unknown; prompt?: unknown } | undefined
    if (controller && typeof controller.create === 'function' && typeof controller.prompt === 'function') {
      const mod = await loadAutomation('session-runner')
      const runTaskInNewSession = mod.runTaskInNewSession as AnyFn
      return runTaskInNewSession(ctx, task, {
        runRoot: join(pipelineRoot, 'runs'),
        pipelineRoot,
        fallbackCwd: pipelineRoot,
        runtime: getRuntimeConfig(),
        trigger: 'manual',
        profileName: 'desktop',
      })
    }
    const templates = []
    for (const row of listTemplates(join(pipelineRoot, 'templates'))) templates.push(row)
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
    const launcher = createLauncher({ subagents, provider, parent, cwd: pipelineRoot })
    const runnerModule = await loadAutomation('runner')
    const createRunner = runnerModule.createRunner as AnyFn
    const runner = createRunner({ launcher, runsRoot: join(pipelineRoot, 'runs'), ctx: { config: getRuntimeConfig() } })
    return (runner as (input: unknown) => Promise<unknown>)({
      taskId: task.id,
      title: task.title,
      instruction: task.instruction,
      trigger: task.trigger,
      roles,
    })
  }
}

function isCredentialStore(value: unknown): value is CredentialStore {
  if (!value || typeof value !== 'object') return false
  const candidate = value as { describe?: unknown; set?: unknown; unset?: unknown }
  return typeof candidate.describe === 'function' && typeof candidate.set === 'function' && typeof candidate.unset === 'function'
}

/** Prefer the injected service; a missing provider is a normal headless state. */
function resolveCredentials(ctx: PagePluginContext): CredentialStore | undefined {
  // Cordis context properties are inject-gated: reading `ctx.credentials`
  // directly throws "cannot get property without inject" and takes the whole
  // page row down. `ctx.get` is the safe service lookup used everywhere else.
  try {
    const found = ctx.get('credentials')
    if (isCredentialStore(found)) return found
  } catch {
    /* not mounted on this row */
  }
  return undefined
}

export function apply(ctx: PagePluginContext, config?: Record<string, unknown>): void {
  const settings = config || {}
  const authorize = makeAuthorize(ctx)
  const pipelineRoot = String(readSetting(settings, 'pipelineRoot', DEFAULT_PIPELINE_ROOT))
  const credentials = resolveCredentials(ctx)
  // Connection actions must survive a restart: the runtime snapshot covers the
  // current process, while the host settings form owns the durable profile
  // patch. Both are updated; a minimal host without `settings` stays in-memory.
  const settingsService = (() => {
    try {
      return ctx.get('settings') as { update?: (ns: string, patch: object) => Promise<void> } | undefined
    } catch {
      return undefined
    }
  })()
  const persistConfig = async (patch: Record<string, unknown>): Promise<void> => {
    updateRuntimeConfig(patch)
    if (settingsService && typeof settingsService.update === 'function') {
      try {
        await settingsService.update('dti-config', patch)
      } catch {
        /* read-only or headless host: the runtime snapshot still applies */
      }
    }
  }
  const feishuService = credentials === undefined
    ? undefined
    : createFeishuService({
      pipelineRoot,
      getConfig: () => {
        const runtime = getRuntimeConfig()
        return {
          feishuWebhook: runtime.feishuWebhook,
          feishuAppId: runtime.feishuAppId,
          feishuHomeChatId: runtime.feishuHomeChatId,
          feishuDomain: runtime.feishuDomain,
          feishuAppSecretRef: runtime.feishuAppSecretRef,
          pushTimeoutMs: runtime.pushTimeoutMs,
          pushRetryCount: runtime.pushRetryCount,
          quietHoursStart: runtime.quietHoursStart,
          quietHoursEnd: runtime.quietHoursEnd,
        }
      },
      updateConfig: persistConfig,
      credentials,
      buildCard: input => buildCard(input),
    })
  ctx.inject(['webServer'], injected => {
    const webCtx = injected as WebContext
    const register = (): unknown => webCtx.webServer.register({
      kind: 'prefix',
      path: PAGE_ROUTE,
      handler: createPageHandler({
        pipelineRoot,
        maxReports: readSetting(settings, 'maxReports', 60),
        getDefaultSchedule: () => ({ daily: getRuntimeConfig().dailySchedule, weekly: getRuntimeConfig().weeklySchedule }),
        bundledTemplateRoot: BUNDLED_TEMPLATE_DIR,
        profileName: readSetting(settings, 'profileName', 'desktop'),
        authorize,
        runTask: buildPageRunTask(ctx, pipelineRoot, String(readSetting(settings, 'subagentProvider', ''))),
        getSessionController: () => {
          try { return ctx.get('sessionController') as never } catch { return undefined }
        },
        listModes: async () => {
          try {
            const registry = ctx.get('agentPresets') as { list?: () => Promise<Array<Record<string, unknown>>> } | undefined
            if (!registry || typeof registry.list !== 'function') return []
            return (await registry.list()).map(preset => ({
              id: String(preset.id || ''),
              title: String(preset.name || preset.id || ''),
              description: String(preset.description || ''),
            })).filter(preset => preset.id)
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
        ...(feishuService === undefined ? {} : { feishuService }),
        feishuWebhook: String(readSetting(settings, 'feishuWebhook', '')),
        feishuTitlePrefix: String(readSetting(settings, 'feishuTitlePrefix', '数字孪生情报')),
        actorSessionId: readSetting(settings, 'actorSessionId', undefined),
        getSchedulerStatus: () => {
          try {
            const scheduler = ctx.get('dtiScheduler') as { status?: () => unknown } | undefined
            return scheduler && typeof scheduler.status === 'function' ? scheduler.status() : undefined
          } catch { return undefined }
        },
      }),
    })
    if (typeof webCtx.effect === 'function') webCtx.effect(register, 'dti-daily-page: report data route')
    else register()
  })
  ctx.logger?.info?.('dti-daily-page: host route active at ' + PAGE_ROUTE)
}
