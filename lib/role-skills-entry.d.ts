/**
 * Preset entry for the role-scoped skill provider.
 *
 * Mounted once per role preset with `config.role`, the way CapGen mounts
 * `capital-selected-skills` in each of its presets. Registration happens in
 * the preset's own scope at composition time, so it needs no `agent/created`
 * listener and cannot race the first prompt.
 */
export declare const name = "dti-role-skills";
/**
 * Read the registry only through an injected capability.
 *
 * Touching `ctx.skills` without declaring the dependency throws
 * `cannot get property "skills" without inject`, and because this row lives in
 * a role preset that failure aborts the whole preset — every role session then
 * fails to start. Declaring the inject makes Cordis mount this row only once
 * the registry exists (the group provides it a row earlier).
 */
export declare const inject: string[];
export interface RoleSkillsConfig {
    role?: unknown;
}
interface SkillRegistryLike {
    registerProvider?: (create: (control: {
        signal: AbortSignal;
        invalidate: () => void;
    }) => unknown) => unknown;
}
interface EntryContext {
    skills?: SkillRegistryLike;
    get?: (name: string) => unknown;
    effect?: (fn: () => unknown, label?: string) => unknown;
    logger?: {
        warn?: (message: string) => void;
    };
}
export declare function apply(ctx: EntryContext, config?: RoleSkillsConfig): void;
export {};
