/** One parsed role line from a template frontmatter block. */
export interface TemplateRole {
    id: string;
    wave: number;
    output?: string;
    prompt?: string;
}
/** A loaded template, as consumed by the automation tools. */
export interface Template {
    id: string;
    title: string;
    description: string;
    cadence: string;
    time: string;
    timezone: string;
    weekdays: number[];
    category: string;
    output: string;
    roles: TemplateRole[];
    variables: string[];
    body: string;
}
export interface TemplateArgs {
    date?: string;
    runId?: string;
    week?: string;
    month?: string;
    pipelineRoot?: string;
}
export interface TemplateConfig {
    pipelineRoot: string;
}
export interface TemplateDefaults {
    date: string;
    runId: string;
    week: string;
    month: string;
    pipelineRoot: string;
    reportRoot: string;
}
export interface NextStart {
    date: string;
    time: string;
}
interface ParsedFrontmatter {
    meta: Record<string, unknown>;
    body: string;
}
export declare function parseScalar(value: string): string | string[];
export declare function parseFrontmatter(text: string): ParsedFrontmatter;
export declare function loadTemplates(dir: string): Promise<Template[]>;
export declare function renderTemplate(template: Template, vars: Record<string, string>): string;
export declare function unresolvedVars(text: string): string[];
export declare function nextStart(template: Template, now?: Date): NextStart;
export declare function buildRrule(template: Template, now?: Date): string;
export declare function defaultVars(template: Template, args: TemplateArgs, config: TemplateConfig): TemplateDefaults;
export {};
