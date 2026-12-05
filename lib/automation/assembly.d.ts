import type { AutomationConfig, PluginContext, ToolDeps } from './tools/types.js';
export interface AutomationRuntime {
    deps: ToolDeps;
}
export declare function createAutomationRuntime(ctx: PluginContext, config: AutomationConfig): AutomationRuntime;
