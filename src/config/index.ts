import z from '@deepseek-ai/schemastery'
import {
  connectionFields,
  preferenceFields,
  DEFAULTS_CONNECTION,
  DEFAULTS_PREFERENCES,
} from './fields.js'

export const name = 'ddi-config'

/**
 * Two editable fields, both `.volatile()`: the push gate and the destination
 * chat id. `.volatile()` is required or the host skips the settings row, and
 * each field carries a description so the schema self-describes.
 */
export const Config = z.object({ ...connectionFields, ...preferenceFields })

/** Runtime snapshot shape; matches every field declared above. */
export interface DdiRuntimeConfig {
  pushEnabled: boolean
  feishuHomeChatId: string
  defaultWorkspace: string
  runTimeoutMinutes: number
  idleTimeoutMinutes: number
  maxSteps: number
  maxToolCalls: number
  inAppNotify: boolean
}

/**
 * Live task settings for the task model: getters keep limit/notification
 * defaults current even though the task service is created once.
 */
export function taskSettingsFromRuntime(): Record<string, unknown> {
  return {
    get runTimeoutMinutes() { return getRuntimeConfig().runTimeoutMinutes },
    get idleTimeoutMinutes() { return getRuntimeConfig().idleTimeoutMinutes },
    get maxSteps() { return getRuntimeConfig().maxSteps },
    get maxToolCalls() { return getRuntimeConfig().maxToolCalls },
    get notifyInApp() { return getRuntimeConfig().inAppNotify },
  }
}

/** Snapshot defaults, kept in sync with the schema above for headless callers. */
const DEFAULTS: DdiRuntimeConfig = Object.freeze({
  ...DEFAULTS_CONNECTION,
  ...DEFAULTS_PREFERENCES,
})

// Module-level snapshot: the config row and the automation/page plugins are
// separate Cordis rows but run in the same process, so this is the bridge that
// lets the execution layer consume the value the settings card writes.
let runtimeConfig: DdiRuntimeConfig = { ...DEFAULTS }
// The raw config row: .volatile() fields stay live, so reading them on demand
// reflects a settings change without re-mounting this plugin.
let liveConfig: Record<string, unknown> | undefined

/** Read the latest effective config (defensive copy). */
export function getRuntimeConfig(): DdiRuntimeConfig {
  if (liveConfig === undefined) return { ...runtimeConfig }
  const out: Record<string, unknown> = { ...DEFAULTS }
  for (const key of Object.keys(DEFAULTS)) {
    const value = plainValue(liveConfig[key])
    if (value !== undefined && value !== null && value !== '') out[key] = value
  }
  return out as unknown as DdiRuntimeConfig
}

interface ProvideCapableContext {
  provide?: (name: string, value: unknown) => void
}

/**
 * Publish the settings for execution consumers. `ctx.provide` is the service
 * lookup for hosts that support it; the module snapshot covers the preset-row
 * case where the config row is mounted under a different plugin context.
 */
function plainValue(value: unknown): unknown {
  // `.volatile()` fields arrive as stable references with `get()`; spreading
  // the raw config would persist the wrapper object (serialized as `{}`) into
  // run records and later read a non-string chat id.
  if (value && typeof value === 'object' && typeof (value as { get?: unknown }).get === 'function') {
    return (value as { get: () => unknown }).get()
  }
  return value
}

export function apply(ctx: ProvideCapableContext | undefined, config: Partial<DdiRuntimeConfig> | undefined): DdiRuntimeConfig {
  const raw = config && typeof config === 'object' ? config as Record<string, unknown> : {}
  liveConfig = raw
  const incoming = Object.fromEntries(Object.entries(raw).map(([key, value]) => [key, plainValue(value)]))
  runtimeConfig = { ...DEFAULTS, ...incoming } as DdiRuntimeConfig
  if (ctx && typeof ctx.provide === 'function') {
    try {
      ctx.provide('dtiConfig', getRuntimeConfig())
    } catch {
      /* service name already owned */
    }
  }
  return runtimeConfig
}
