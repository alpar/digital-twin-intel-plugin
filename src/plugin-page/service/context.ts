/**
 * PageContext: everything the route services may touch, assembled once by
 * `createPageHandler`. Services receive this object instead of importing the
 * host plugin context, so they stay testable with a plain object.
 */
import { join } from 'node:path'
import type { IncomingMessage } from 'node:http'

import { createTaskStore, type TaskStore } from '../../automation/lib/task-store.js'
import { createTaskService, type TaskService } from '../../automation/lib/task-service.js'
import { normalizeRunStatus } from '../../automation/lib/run-status.js'
import { nextFireAt } from '../../automation/lib/schedule-calc.js'
import type { ResolvedTask, TaskTrigger } from '../../automation/lib/task-model.js'
import type { FeishuService } from '../../feishu/service.js'
import { openInDefaultBrowser } from '../open-path.js'
import {
  compareTemplates,
  describeTrigger,
  listMarkdownTemplates,
  listTemplates,
  appendRun as appendRunRecord,
  readRunHistory,
  renderTemplateBody,
  type TemplateRow,
} from '../server/index.js'

/** A page task row: the shape the Tasks tab has always rendered. */
export interface PageTaskRow {
  id: string
  title: string
  status: 'active' | 'paused'
  enabled: boolean
  running: boolean
  lastDeliveryStatus: string
  kind: string
  trigger: string
  scheduledAt: string
  nextRunAt: string
  time: string
  weekdays: number[]
  timeZone: string
  lastDelivery: { deliveredAt: string; status: string } | null
  createdAt: string
  updatedAt: string
  prompt: string
  description: string
  instruction: string
  origin: string
  state: string
  category: string
  workspace: string
  workspaceTitle: string
  mode: string
  effectiveLimits: unknown
  sourceBuiltinId: string | undefined
  notifications: unknown
}

/** Minimal session-controller surface used by the cancel route. */
export interface SessionControllerLike {
  cancel?: (input: { sessionId: string }) => unknown
}

/** Result of the page authorizer: 401/403/undefined. */
export type AuthorizeFn = (req: IncomingMessage) => number | undefined

/** Options accepted by `createPageHandler`; unknown keys are ignored (legacy callers). */
export interface PageHandlerOptions {
  pipelineRoot?: unknown
  maxReports?: unknown
  maxRuns?: unknown
  bundledTemplateRoot?: unknown
  runTask?: (task: ResolvedTask) => unknown
  listWorkspaces?: () => unknown
  getWorkspaceTitle?: (id: string) => unknown
  listModes?: () => Promise<unknown> | unknown
  actorSessionId?: unknown
  appendRun?: (row: unknown) => void
  authorize?: AuthorizeFn
  /** Open one host file in its default application; tests inject a stub. */
  openPath?: (filePath: string) => Promise<void> | void
  getSessionController?: () => SessionControllerLike | undefined
  getSchedulerStatus?: () => unknown
  feishuService?: FeishuService
  feishuWebhook?: string
  feishuTitlePrefix?: string
  [key: string]: unknown
}

/** One dispatched request; `body()` is lazy so read-only routes never buffer. */
export interface PageRequest {
  readonly method: 'GET' | 'POST'
  readonly url: URL
  readonly params: Readonly<Record<string, string>>
  body(): Promise<Record<string, unknown>>
  json(status: number, body: unknown): void
  html(status: number, body: string): void
}

export type PageHandler = (request: PageRequest) => Promise<void> | void
export type PageHandlers = Record<string, PageHandler>

/** The shared dependency slice every service factory receives. */
export interface PageContext {
  readonly pipelineRoot: string
  readonly reportRoot: string
  readonly logRoot: string
  readonly runRoot: string
  readonly templateRoot: string
  readonly bundledTemplateRoot: string
  readonly maxReports: number
  readonly maxRuns: number
  readonly profileName: string
  readonly feishuWebhook: string
  readonly feishuTitlePrefix: string
  readonly feishuService?: FeishuService
  readonly taskStore: TaskStore
  getTaskService(): Promise<TaskService>
  listPageTasks(): Promise<PageTaskRow[]>
  listAllTemplates(): TemplateRow[]
  buildTemplateVars(template: TemplateRow, now: number): Record<string, string>
  triggerFromTiming(timing: unknown, fallbackZone?: string): TaskTrigger | undefined
  listWorkspaces(): unknown[]
  getWorkspaceTitle(id: string): string
  listModes(): Promise<unknown[]>
  getSessionController(): SessionControllerLike | undefined
  /** Hand one rendered report file to the OS default browser. */
  openPath(filePath: string): Promise<void> | void
  getSchedulerStatus?(): unknown
  getDefaultSchedule?(): { daily: string; weekly: string }
  readonly defaultSchedule: { daily: string; weekly: string }
  appendRun(row: unknown): void
}

/** Human-readable trigger, reusing the page's one formatter. */
function triggerText(trigger: unknown): string {
  const t = trigger && typeof trigger === 'object' ? (trigger as Record<string, unknown>) : {}
  const monthlyExpression = t.cadence === 'monthly'
    ? (String(t.time || '08:00').split(':').reverse().join(' ') + ' '
      + (t.dayOfMonth === 'last' ? '28' : String(t.dayOfMonth || 1)) + ' * *')
    : undefined
  return describeTrigger({
    kind: t.cadence === 'monthly' ? 'cron' : t.cadence,
    time: t.time,
    timeZone: t.timeZone,
    weekdays: t.weekdays,
    expression: monthlyExpression,
  }) || '—'
}

/** Convert the page's host timing union back into a DTI trigger. */
function convertTriggerFromTiming(timing: unknown, fallbackZone?: string): TaskTrigger | undefined {
  const t = timing && typeof timing === 'object' ? (timing as Record<string, unknown>) : undefined
  if (t === undefined) return undefined
  const blockOf = (value: unknown): Record<string, unknown> => (value && typeof value === 'object' ? value as Record<string, unknown> : {})
  const zoneOf = (block: Record<string, unknown>): string => String(block.time_zone || fallbackZone || 'Asia/Shanghai')
  const hhmm = (value: unknown): string => String(value || '').slice(0, 5)
  const weekly = blockOf(t.weekly)
  if (t.kind === 'weekly' && t.weekly) {
    return {
      cadence: 'weekly',
      time: hhmm(weekly.time),
      timeZone: zoneOf(weekly),
      weekdays: Array.isArray(weekly.weekdays) ? weekly.weekdays as number[] : [],
    }
  }
  const cron = blockOf(t.cron)
  if (t.kind === 'cron' && t.cron) {
    const parts = String(cron.expression || '').trim().split(/\s+/)
    const minute = Number(parts[0])
    const hour = Number(parts[1])
    const dom = parts[2]
    return {
      cadence: 'monthly',
      time: String(hour).padStart(2, '0') + ':' + String(minute).padStart(2, '0'),
      timeZone: zoneOf(cron),
      dayOfMonth: dom === '28' ? 'last' : Number(dom) || 1,
    }
  }
  const daily = blockOf(t.daily)
  if (t.kind === 'daily' && t.daily) return { cadence: 'daily', time: hhmm(daily.time), timeZone: zoneOf(daily) }
  const at = blockOf(t.at)
  if (t.kind === 'at' && t.at) return { cadence: 'daily', time: hhmm(at.time), timeZone: zoneOf(at) }
  return undefined
}

/** Resolve one local task into the row shape the page has always rendered. */
function toPageTask(svc: TaskService, model: ResolvedTask, workspaceTitle: string): PageTaskRow {
  const next = nextFireAt(model.trigger, new Date())
  const status = model.state === 'active' ? 'active' : 'paused'
  return {
    id: model.id,
    title: model.title,
    status,
    enabled: status === 'active',
    running: false,
    lastDeliveryStatus: '',
    kind: model.trigger?.cadence || 'daily',
    trigger: triggerText(model.trigger),
    scheduledAt: next ? next.toISOString() : '',
    nextRunAt: next ? next.toISOString() : '',
    time: model.trigger?.time || '',
    weekdays: model.trigger?.weekdays || [],
    timeZone: model.trigger?.timeZone || '',
    lastDelivery: null,
    createdAt: model.createdAt,
    updatedAt: model.updatedAt,
    prompt: svc.promptFor(model),
    description: model.description,
    instruction: model.instruction,
    origin: model.origin,
    state: model.state,
    category: model.category,
    workspace: model.workspace || '',
    workspaceTitle: workspaceTitle || model.workspaceTitle || '',
    mode: model.mode || '',
    effectiveLimits: model.effectiveLimits,
    sourceBuiltinId: model.sourceBuiltinId,
    notifications: model.notifications,
  }
}

/** Assemble the page context once; services never re-derive these paths. */
export function createPageContext(options: PageHandlerOptions): PageContext {
  const pipelineRoot = String(options.pipelineRoot || '')
  const maxReports = Number(options.maxReports) || 60
  const maxRuns = Number(options.maxRuns) || 40
  const profileName = String(options.profileName || 'desktop')
  const defaultSchedule = typeof options.getDefaultSchedule === 'function'
    ? options.getDefaultSchedule()
    : { daily: '08:00', weekly: 'MON 09:00' }
  const reportRoot = join(pipelineRoot, 'reports')
  const logRoot = join(pipelineRoot, 'logs')
  const runRoot = join(pipelineRoot, 'runs')
  const templateRoot = join(pipelineRoot, 'templates')
  const bundledTemplateRoot = String(options.bundledTemplateRoot || '')
  const listWorkspaces = typeof options.listWorkspaces === 'function' ? options.listWorkspaces : () => []
  const getWorkspaceTitleOption = typeof options.getWorkspaceTitle === 'function' ? options.getWorkspaceTitle : undefined
  const listModesOption = typeof options.listModes === 'function' ? options.listModes : async () => []
  const appendRunOption = typeof options.appendRun === 'function'
    ? options.appendRun
    : (row: unknown): void => { appendRunRecord(runRoot, row) }
  const getSessionController = typeof options.getSessionController === 'function'
    ? options.getSessionController
    : () => undefined
  const openPathOption = typeof options.openPath === 'function'
    ? options.openPath
    : openInDefaultBrowser

  const buildTemplateVars = (template: TemplateRow, now: number): Record<string, string> => {
    const date = new Date(now)
    const pad = (value: number): string => String(value).padStart(2, '0')
    const ymd = date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate())
    const week = ymd.slice(0, 4) + '-W' + String(Math.ceil((date.getDate() + 3) / 7)).padStart(2, '0')
    return {
      date: ymd,
      week,
      month: ymd.slice(0, 7),
      runId: ymd + '-' + pad(date.getHours()) + pad(date.getMinutes()),
      pipelineRoot,
      reportRoot: join(pipelineRoot, 'reports'),
    }
  }

  // Merge bundled markdown templates with the pipeline's own JSON ones.
  const listAllTemplates = (): TemplateRow[] => {
    const seen = new Map<string, TemplateRow>()
    for (const row of listTemplates(templateRoot)) seen.set(row.id, row)
    if (bundledTemplateRoot) {
      for (const row of listMarkdownTemplates(bundledTemplateRoot)) seen.set(row.id, row)
    }
    return [...seen.values()].sort(compareTemplates)
  }

  // The local task table is the single source of truth (S7).
  let taskServicePromise: Promise<TaskService> | undefined
  const taskStore = createTaskStore({ root: pipelineRoot })
  const getTaskService = (): Promise<TaskService> => {
    if (taskServicePromise !== undefined) return taskServicePromise
    taskServicePromise = (async () => {
      const definitions = new Map<string, unknown>()
      for (const row of listAllTemplates()) {
        const meta = row as TemplateRow & { roles?: unknown }
        definitions.set(row.id, {
          category: row.category || row.cadence || 'daily',
          title: row.title,
          description: row.summary || '',
          instruction: row.body ? renderTemplateBody(row.body, buildTemplateVars(row, Date.now())) : (row.prompt || row.summary || row.title),
          trigger: {
            cadence: row.cadence || 'daily',
            time: row.time || (row.cadence === 'weekly'
              ? (String(defaultSchedule.weekly).split(' ').pop() || '09:00')
              : defaultSchedule.daily),
            timeZone: row.timeZone || 'Asia/Shanghai',
            weekdays: row.weekdays || [],
          },
          roles: meta.roles,
          limits: undefined,
          notifications: undefined,
        })
      }
      return createTaskService({
        store: taskStore,
        definitions,
        profileName: 'desktop',
        settings: {},
        runTask: options.runTask,
      })
    })()
    return taskServicePromise
  }

  const listPageTasks = async (): Promise<PageTaskRow[]> => {
    const svc = await getTaskService()
    const models = await svc.list()
    const runs = readRunHistory(runRoot, 500)
    const activeTaskIds = new Set(
      runs
        .filter(run => normalizeRunStatus(run.status) === 'running')
        .map(run => String(run.taskId || '')),
    )
    // Most recent run per task; readRunHistory is already sorted and deduped.
    const lastRunByTask = new Map<string, (typeof runs)[number]>()
    for (const run of runs) {
      const id = String(run.taskId || '')
      if (id && !lastRunByTask.has(id)) lastRunByTask.set(id, run)
    }
    const rows: PageTaskRow[] = []
    for (const model of models) {
      if (model.state === 'dormant') continue
      try {
        const lastRun = lastRunByTask.get(String(model.id))
        const workspaceTitle = getWorkspaceTitleOption !== undefined ? String(getWorkspaceTitleOption(model.workspace) || '') : ''
        rows.push({
          ...toPageTask(svc, model, workspaceTitle),
          lastDelivery: lastRun ? { deliveredAt: lastRun.startedAt, status: String(lastRun.status) } : null,
          lastDeliveryStatus: lastRun ? String(lastRun.status) : '',
          running: activeTaskIds.has(String(model.id)),
        })
      } catch {
        /* one malformed task must not take down the whole home page */
      }
    }
    return rows
  }

  return {
    pipelineRoot,
    reportRoot,
    logRoot,
    runRoot,
    templateRoot,
    bundledTemplateRoot,
    maxReports,
    maxRuns,
    profileName,
    defaultSchedule,
    feishuWebhook: String(options.feishuWebhook || ''),
    feishuTitlePrefix: String(options.feishuTitlePrefix || ''),
    ...(options.feishuService === undefined ? {} : { feishuService: options.feishuService }),
    taskStore,
    getTaskService,
    listPageTasks,
    listAllTemplates,
    buildTemplateVars,
    triggerFromTiming: convertTriggerFromTiming,
    listWorkspaces: (): unknown[] => {
      let workspaces: unknown = []
      try { workspaces = listWorkspaces() } catch { workspaces = [] }
      return Array.isArray(workspaces) ? workspaces : []
    },
    getWorkspaceTitle: (id: string): string => {
      if (getWorkspaceTitleOption === undefined) return ''
      try { return String(getWorkspaceTitleOption(id) || '') } catch { return '' }
    },
    listModes: async (): Promise<unknown[]> => {
      let modes: unknown = []
      try { modes = await listModesOption() } catch { modes = [] }
      return Array.isArray(modes) ? modes : []
    },
    getSessionController,
    openPath: (filePath: string) => openPathOption(filePath),
    ...(typeof options.getSchedulerStatus === 'function' ? { getSchedulerStatus: options.getSchedulerStatus } : {}),
    appendRun: (row: unknown): void => { appendRunOption(row) },
  }
}
