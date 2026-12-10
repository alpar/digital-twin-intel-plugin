import type { AutomationConfig, PluginContext } from './tools/types.js';
export type { AutomationConfig, CredentialsLike, PluginContext, PluginLoggerLike, ToolRegistryLike, } from './tools/types.js';
export declare const name = "dti-automation";
export declare const inject: string[];
export declare const Config: import("@deepseek-ai/schemastery").Schema<Record<string, unknown>>;
/**
 * Assemble the automation plane: build the runtime first, then register the
 * seven tools grouped by family. Every tool description resolves through
 * t('tools.*') and every user-facing error through t('errors.*') inside its
 * family module.
 */
export declare function apply(ctx: PluginContext, config: AutomationConfig): void;
