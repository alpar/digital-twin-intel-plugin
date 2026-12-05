export declare const PIPELINE_DIRNAME = "digital-twin-intel-pipeline";
export declare const ROOT_ENV = "DTI_PIPELINE_ROOT";
export declare const LEGACY_ROOT_ENV = "HERMES_HOME";
/** Marker used in shipped docs and templates; never a real filesystem path. */
export declare const ROOT_PLACEHOLDER = "<PIPELINE_ROOT>";
export type EnvLike = Record<string, string | undefined>;
export type ExistsFn = (path: string) => boolean;
/** Structural subset of `Dirent`, so tests can pass plain objects. */
export interface DirEntryLike {
    name: string;
    isDirectory(): boolean;
    isSymbolicLink(): boolean;
}
export interface CommonOptions {
    env?: EnvLike;
    home?: string;
    exists?: ExistsFn;
    listing?: readonly DirEntryLike[];
}
export interface ResolveOptions extends CommonOptions {
    envKey?: string;
}
export interface NormalizeOptions {
    env?: EnvLike;
    home?: string;
}
export interface DiscoverOptions extends CommonOptions {
    cwd?: string;
}
interface TestHooks {
    pathTail(value: unknown): string;
    firstExisting(candidates: readonly string[], exists: ExistsFn): string;
}
export declare function pluginRoot(): string;
/** Canonical default: overridable by env, otherwise under the user's home. */
export declare function defaultPipelineRoot(env?: EnvLike, home?: string): string;
export declare function expandHome(value: unknown, home?: string): string;
/** Distinct profile roots: the active one plus every installed profile. */
export declare function profileDirs(env?: EnvLike, home?: string, listing?: readonly DirEntryLike[]): string[];
/** Find a profile-local binary without assuming the profile is named "desktop". */
export declare function resolveProfileBin(name: string, options?: ResolveOptions): string;
/** Find an installed package directory across profiles. */
export declare function resolveProfilePackage(packageName: string, options?: ResolveOptions): string;
export declare function isPipelinePath(value: unknown): boolean;
/**
 * Rewrite any machine-specific pipeline root found inside text to `target`.
 *
 * Matches literal absolute roots, `~/.dsh/...` spellings and the shipped
 * `<PIPELINE_ROOT>` placeholder. Relative paths and unrelated absolutes stay
 * byte-identical, so a path such as `/tmp/report.md` is never touched.
 */
export declare function normalizePipelinePaths(text: unknown, target?: string, options?: NormalizeOptions): string;
/** Feature-file check used by the skill's root-discovery protocol. */
export declare function looksLikePipelineRoot(path: unknown, options?: CommonOptions): boolean;
export declare function discoverPipelineRoot(options?: DiscoverOptions): string;
export declare function displayPath(path: unknown, home?: string): string;
export declare const __test__: TestHooks;
export {};
