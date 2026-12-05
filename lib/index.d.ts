/**
 * Hide the six delegated roles from the new-session preset picker.
 *
 * The host registry keeps every declaration so a delegation row can resolve its
 * `agentPreset` pointer, and its roster export returns them all. There is no
 * `hidden` flag on the preset schema, so the roster method is wrapped here and
 * the internal ids are filtered out of the response. Verified against CapGen
 * (`lib/agents/preset-roster.js`), which does exactly this.
 *
 * The wrapper is installed through `ctx.effect` so it is removed when the plugin
 * unloads. Unknown result shapes pass through untouched, so a future host that
 * changes the roster contract degrades to "roles visible" rather than breaking.
 */
/** Presets reachable only through the main preset's spawn tools. The list is
 *  single-sourced in role-guard.ts so the roster filter and the tool guard can
 *  never drift apart. */
export declare const INTERNAL_ROLE_PRESET_IDS: readonly string[];
interface EffectContextLike {
    effect?: (fn: () => unknown, label?: string) => unknown;
    inject?: (deps: string[], fn: (injected: unknown) => void) => unknown;
}
/** Drop internal rows without mutating the caller's array; unknown shapes pass through. */
export declare function filterPresetRoster(value: unknown): unknown;
export declare function installPresetRosterFilter(service: unknown, ctx: EffectContextLike | undefined): boolean;
export declare function registerPresetRosterFilter(ctx: EffectContextLike | undefined): void;
export declare const name = "dti-digital-twin-intel";
export declare function apply(ctx: EffectContextLike): void;
export {};
