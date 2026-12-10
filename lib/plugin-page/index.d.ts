import { PANEL_ID, PAGE_ROUTE } from './contract.js';
import { createDispatcher } from './dispatcher.js';
import { type PageHandlerOptions } from './service/context.js';
export { PANEL_ID, PAGE_ROUTE };
export declare const name = "dti-daily-page";
/**
 * `storageDomain` is the plugin's own data plane (task table, run records,
 * report index). Declaring it makes the host resolve the service before this
 * plugin mounts; without it `ctx.get('storageDomain')` answers undefined and the
 * plugin would silently fall back to a private in-memory table.
 */
export declare const inject: string[];
/** Markdown templates shipped inside this package (lib/automation/templates after build). */
export declare const BUNDLED_TEMPLATE_DIR: string;
/**
 * No data-root setting: a run's files belong to the workspace its session runs
 * in. The page reads and writes through that workspace, which is also the only
 * directory an unattended run is allowed to write to.
 */
export declare const Config: import("@deepseek-ai/schemastery").Schema<Record<string, unknown>>;
/** .volatile() fields resolve to a wrapper with get(); a bare read yields the wrapper itself. */
export declare function readSetting<T>(settings: unknown, key: string, fallback: T): T;
/** Assemble PageContext + the seven service maps + one dispatcher. */
export declare function createPageHandler(options?: PageHandlerOptions): ReturnType<typeof createDispatcher>;
/** Minimal Cordis context shape used by apply; the host provides more. */
interface PagePluginContext {
    get(name: string): unknown;
    inject(deps: string[], fn: (ctx: PagePluginContext) => void): unknown;
    logger?: {
        info?: (message: string) => void;
    };
}
export declare function apply(ctx: PagePluginContext, config?: Record<string, unknown>): void;
