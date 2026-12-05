export declare const name = "dti-automation";
export declare const inject: string[];
export declare const Config: import("@deepseek-ai/schemastery").Schema<Record<string, unknown>>;
/** Resolved plugin config handed to `apply`; schema defaults fill the rest. */
export interface AutomationConfig {
    templateDir: string;
    pipelineRoot: string;
    defaultCwd: string;
    defaultPreset?: string;
    timezone?: string;
    locale?: string;
    useOwnScheduler?: boolean;
    schedulerIntervalMs?: number;
    schedulerLeaseMs?: number;
    subagentProvider?: string;
}
/** Minimal tool registry contract used by this module. */
export interface ToolRegistryLike {
    register: (tool: unknown) => unknown;
}
/** Minimal credentials service contract used by the secret tools. */
export interface CredentialsLike {
    describe: (ref: string) => Promise<unknown>;
    set: (ref: string, value: string) => Promise<unknown>;
    unset: (ref: string) => Promise<unknown>;
}
export interface PluginLoggerLike {
    [level: string]: unknown;
}
/** Minimal host context: only the services this plugin actually touches. */
export interface PluginContext {
    [key: string]: unknown;
    tools: ToolRegistryLike;
    credentials: CredentialsLike;
    logger?: PluginLoggerLike;
    get?: (name: string) => unknown;
    on?: (event: string, handler: (payload: unknown) => void) => unknown;
    dtiScheduler?: unknown;
}
export declare function apply(ctx: PluginContext, config: AutomationConfig): void;
