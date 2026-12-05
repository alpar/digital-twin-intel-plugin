import z from '@deepseek-ai/schemastery';
import { connectionFields, preferenceFields, ConnectionConfig, PreferenceConfig, DEFAULTS_CONNECTION, DEFAULTS_PREFERENCES, } from './fields.js';
export const name = 'dti-config';
/**
 * Every editable field is .volatile(): without it the settings entry is skipped
 * by describe() and the detail-page card disappears without an error.
 *
 * Ranges are enforced in `fields.ts`, not only in the UI. A profile file edited
 * by hand bypasses the form, so the schema has to be the last line of defence.
 * Every field also carries a .description() so the schema is self-describing.
 *
 * The schema is composed from two blocks so the connection workflow and the
 * push preferences can evolve independently while the host still sees the one
 * historical `Config` object with the same 18 fields.
 */
export const Config = z.object({ ...connectionFields, ...preferenceFields });
export { ConnectionConfig, PreferenceConfig };
/** Snapshot defaults, kept in sync with the schema above for headless callers. */
const DEFAULTS = Object.freeze({
    ...DEFAULTS_CONNECTION,
    ...DEFAULTS_PREFERENCES,
    pushChannels: [...DEFAULTS_PREFERENCES.pushChannels],
});
// Module-level snapshot: the config row and the automation/page plugins are
// separate Cordis rows but run in the same process, so this is the bridge that
// lets the execution layer consume values the settings card writes.
let runtimeConfig = { ...DEFAULTS };
/** Read the latest effective config (defensive copy). */
export function getRuntimeConfig() {
    // A profile file edited by hand can carry an empty/undefined channel field;
    // spreading it must never break the first page-triggered run.
    const channels = Array.isArray(runtimeConfig.pushChannels) ? runtimeConfig.pushChannels : DEFAULTS.pushChannels;
    return { ...runtimeConfig, pushChannels: [...channels] };
}
/**
 * Publish the settings for execution consumers. `ctx.provide` is the service
 * lookup for hosts that support it; the module snapshot covers the preset-row
 * case where the config row is mounted under a different plugin context.
 */
function plainValue(value) {
    // `.volatile()` fields arrive as stable references with `get()`; spreading
    // the raw config would persist the wrapper object (serialized as `{}`) into
    // run records and later read a non-string webhook.
    if (value && typeof value === 'object' && typeof value.get === 'function') {
        return value.get();
    }
    return value;
}
export function apply(ctx, config) {
    const raw = config && typeof config === 'object' ? config : {};
    const incoming = Object.fromEntries(Object.entries(raw).map(([key, value]) => [key, plainValue(value)]));
    runtimeConfig = { ...DEFAULTS, ...incoming };
    if (ctx && typeof ctx.provide === 'function') {
        try {
            ctx.provide('dtiConfig', getRuntimeConfig());
        }
        catch {
            /* service name already owned */
        }
    }
    return runtimeConfig;
}
/**
 * Merge a partial patch into the runtime snapshot. The settings card owns the
 * durable form; this bridge exists so an in-page action (Feishu "connect")
 * takes effect for execution consumers in the same process immediately.
 */
export function updateRuntimeConfig(patch) {
    runtimeConfig = { ...runtimeConfig, ...patch };
    return getRuntimeConfig();
}
