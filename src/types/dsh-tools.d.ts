/**
 * Minimal ambient declaration for @deepseek-ai/dsh-tools.
 *
 * The shipped package declares `types` in its manifest but does not publish the
 * `lib/types` directory, so TypeScript cannot resolve it. Only the surface DTI
 * uses is declared here; the runtime behaviour is unchanged.
 */
declare module '@deepseek-ai/dsh-tools' {
  export interface ToolContentBlock {
    type: string
    text: string
  }

  export interface ToolExecutionLike {
    [key: string]: unknown
  }

  export interface ToolOutputLike {
    render: (args: unknown, value: unknown) => ToolContentBlock[]
    schema: unknown
  }

  export interface ToolDefinitionLike {
    name: string
    description: string
    parameters: Record<string, unknown>
    output: ToolOutputLike
    execute: (args: Record<string, unknown>, exec: ToolExecutionLike) => unknown | Promise<unknown>
    [key: string]: unknown
  }

  export interface DefineToolOptionsLike {
    name: string
    description: string
    parameters: Record<string, unknown>
    output: ToolOutputLike
    execute: (args: Record<string, unknown>, exec: ToolExecutionLike) => unknown | Promise<unknown>
    [key: string]: unknown
  }

  export function defineTool(options: DefineToolOptionsLike): ToolDefinitionLike
}
