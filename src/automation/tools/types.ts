/**
 * Shared contracts for the automation tool families.
 *
 * Tool modules receive a narrow `ToolDeps` bundle so they never reach into the
 * plugin config or host context directly; the plugin entry owns assembly.
 */
import type { Template } from '../lib/template-engine.js'
import type { TaskService } from '../lib/task-service.js'

/** Minimal tool registry contract used by this module. */
export interface ToolRegistryLike {
  register: (tool: unknown) => unknown
}

/** Minimal credentials service contract used by the secret tools. */
export interface CredentialsLike {
  describe: (ref: string) => Promise<unknown>
  set: (ref: string, value: string) => Promise<unknown>
  unset: (ref: string) => Promise<unknown>
}

export interface PluginLoggerLike {
  [level: string]: unknown
}

/** Minimal host context: only the services this plugin actually touches. */
export interface PluginContext {
  [key: string]: unknown
  tools: ToolRegistryLike
  credentials: CredentialsLike
  logger?: PluginLoggerLike
  get?: (name: string) => unknown
  on?: (event: string, handler: (payload: unknown) => void) => unknown
  dtiScheduler?: unknown
}

/** Resolved plugin config handed to `apply`; schema defaults fill the rest. */
export interface AutomationConfig {
  templateDir: string
  pipelineRoot: string
  defaultCwd: string
  defaultPreset?: string
  timezone?: string
  locale?: string
  useOwnScheduler?: boolean
  schedulerIntervalMs?: number
  schedulerLeaseMs?: number
  subagentProvider?: string
}

/** Config slice the tools read (template defaults plus preview timezone). */
export interface ToolConfig {
  pipelineRoot: string
  timezone?: string
}

export type Translator = (key: unknown, vars?: Record<string, unknown>) => string

/** Everything a tool family needs from the assembled plugin runtime. */
export interface ToolDeps {
  t: Translator
  log: (level: string, message: string, detail?: unknown) => void
  templates: () => Promise<Template[]>
  service: () => Promise<TaskService>
  config: ToolConfig
  captureAgent: (exec: unknown) => void
  credentials: CredentialsLike
}

/** JSON tool output renderer shared by every automation tool. */
export const renderJson = (_args: unknown, value: unknown): Array<{ type: string; text: string }> => [
  { type: 'text', text: JSON.stringify(value, null, 2) as string },
]

export function isObjectLike(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}
