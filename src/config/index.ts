import z from '@deepseek-ai/schemastery'
import {
  connectionFields,
  preferenceFields,
  DEFAULTS_CONNECTION,
  DEFAULTS_PREFERENCES,
} from './fields.js'

export const name = 'dti-config'

/**
 * Two editable fields, both `.volatile()`: the push gate and the destination
 * chat id. `.volatile()` is required or the host skips the settings row, and
 * each field carries a description so the schema self-describes.
 */
export const Config = z.object({ ...connectionFields, ...preferenceFields })

/** Runtime snapshot shape; matches every field declared above. */
export interface DtiRuntimeConfig {
  pushEnabled: boolean
  feishuHomeChatId: string
}

/** Snapshot defaults, kept in sync with the schema above for headless callers. */
const DEFAULTS: DtiRuntimeConfig = Object.freeze({
  ...DEFAULTS_CONNECTION,
  ...DEFAULTS_PREFERENCES,
})

// Module-level snapshot: the config row and the automation/page plugins are
// separate Cordis rows but run in the same process, so this is the bridge that
// lets the execution layer consume the value the settings card writes.
let runtimeConfig: DtiRuntimeConfig = { ...DEFAULTS }

/** Read the latest effective config (defensive copy). */
export function getRuntimeConfig(): DtiRuntimeConfig {
  return { ...runtimeConfig }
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

export function apply(ctx: ProvideCapableContext | undefined, config: Partial<DtiRuntimeConfig> | undefined): DtiRuntimeConfig {
  const raw = config && typeof config === 'object' ? config as Record<string, unknown> : {}
  const incoming = Object.fromEntries(Object.entries(raw).map(([key, value]) => [key, plainValue(value)]))
  runtimeConfig = { ...DEFAULTS, ...incoming } as DtiRuntimeConfig
  if (ctx && typeof ctx.provide === 'function') {
    try {
      ctx.provide('dtiConfig', getRuntimeConfig())
    } catch {
      /* service name already owned */
    }
  }
  return runtimeConfig
}
