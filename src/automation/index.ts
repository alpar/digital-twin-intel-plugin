/**
 * Digital Twin Intel automation plane.
 *
 * Entry point only: the plugin config schema, `apply`, and the wiring of the
 * three tool families. Tool definitions live in `./tools/*`; the task table,
 * runner seam and scheduler are assembled in `./assembly`.
 */
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import z from '@deepseek-ai/schemastery'
import { defaultPipelineRoot } from '../paths.js'
import { createAutomationRuntime } from './assembly.js'
import { registerTemplateTools } from './tools/template.js'
import { registerTaskTools } from './tools/task.js'
import { registerSecretTools } from './tools/secret.js'
import type { AutomationConfig, PluginContext } from './tools/types.js'

export type {
  AutomationConfig,
  CredentialsLike,
  PluginContext,
  PluginLoggerLike,
  ToolRegistryLike,
} from './tools/types.js'

export const name = 'dti-automation'

export const inject = ['tools', 'schedule', 'credentials']

const HERE = dirname(fileURLToPath(import.meta.url))

export const Config = z.object({
  templateDir: z.string().default(join(HERE, 'templates')),
  // Resolved at runtime so the plugin is portable across machines and users.
  pipelineRoot: z.string().default(defaultPipelineRoot()),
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

/**
 * Assemble the automation plane: build the runtime first, then register the
 * seven tools grouped by family. Every tool description resolves through
 * t('tools.*') and every user-facing error through t('errors.*') inside its
 * family module.
 */
export function apply(ctx: PluginContext, config: AutomationConfig): void {
  const runtime = createAutomationRuntime(ctx, config)
  registerTemplateTools(ctx, runtime.deps)
  registerTaskTools(ctx, runtime.deps)
  registerSecretTools(ctx, runtime.deps)
}
