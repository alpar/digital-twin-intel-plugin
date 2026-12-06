import type { IncomingMessage } from 'node:http';
import { type TaskStore } from '../../automation/lib/task-store.js';
import { type TaskService } from '../../automation/lib/task-service.js';
import type { ResolvedTask, TaskTrigger } from '../../automation/lib/task-model.js';
import type { FeishuService } from '../../feishu/service.js';
import { type TemplateRow } from '../server/index.js';
/** A page task row: the shape the Tasks tab has always rendered. */
export interface PageTaskRow {
    id: string;
    title: string;
    status: 'active' | 'paused';
    enabled: boolean;
    running: boolean;
    lastDeliveryStatus: string;
    kind: string;
    trigger: string;
    scheduledAt: string;
    nextRunAt: string;
    time: string;
    weekdays: number[];
    timeZone: string;
    lastDelivery: {
        deliveredAt: string;
        status: string;
    } | null;
    createdAt: string;
    updatedAt: string;
    prompt: string;
    description: string;
    instruction: string;
    origin: string;
    state: string;
    category: string;
    workspace: string;
    workspaceTitle: string;
    mode: string;
    effectiveLimits: unknown;
    sourceBuiltinId: string | undefined;
    notifications: unknown;
}
/** Minimal session-controller surface used by the cancel route. */
export interface SessionControllerLike {
    cancel?: (input: {
        sessionId: string;
    }) => unknown;
}
/** Result of the page authorizer: 401/403/undefined. */
export type AuthorizeFn = (req: IncomingMessage) => number | undefined;
/** Options accepted by `createPageHandler`; unknown keys are ignored (legacy callers). */
export interface PageHandlerOptions {
    pipelineRoot?: unknown;
    maxReports?: unknown;
    maxRuns?: unknown;
    bundledTemplateRoot?: unknown;
    runTask?: (task: ResolvedTask) => unknown;
    listWorkspaces?: () => unknown;
    getWorkspaceTitle?: (id: string) => unknown;
    listModes?: () => Promise<unknown> | unknown;
    actorSessionId?: unknown;
    appendRun?: (row: unknown) => void;
    authorize?: AuthorizeFn;
    /** Open one host file in its default application; tests inject a stub. */
    openPath?: (filePath: string) => Promise<void> | void;
    getSessionController?: () => SessionControllerLike | undefined;
    getSchedulerStatus?: () => unknown;
    feishuService?: FeishuService;
    feishuWebhook?: string;
    feishuTitlePrefix?: string;
    [key: string]: unknown;
}
/** One dispatched request; `body()` is lazy so read-only routes never buffer. */
export interface PageRequest {
    readonly method: 'GET' | 'POST';
    readonly url: URL;
    readonly params: Readonly<Record<string, string>>;
    body(): Promise<Record<string, unknown>>;
    json(status: number, body: unknown): void;
    html(status: number, body: string): void;
}
export type PageHandler = (request: PageRequest) => Promise<void> | void;
export type PageHandlers = Record<string, PageHandler>;
/** The shared dependency slice every service factory receives. */
export interface PageContext {
    readonly pipelineRoot: string;
    readonly reportRoot: string;
    readonly logRoot: string;
    readonly runRoot: string;
    readonly templateRoot: string;
    readonly bundledTemplateRoot: string;
    readonly maxReports: number;
    readonly maxRuns: number;
    readonly profileName: string;
    readonly feishuWebhook: string;
    readonly feishuTitlePrefix: string;
    readonly feishuService?: FeishuService;
    readonly taskStore: TaskStore;
    getTaskService(): Promise<TaskService>;
    listPageTasks(): Promise<PageTaskRow[]>;
    listAllTemplates(): TemplateRow[];
    buildTemplateVars(template: TemplateRow, now: number): Record<string, string>;
    triggerFromTiming(timing: unknown, fallbackZone?: string): TaskTrigger | undefined;
    listWorkspaces(): unknown[];
    getWorkspaceTitle(id: string): string;
    listModes(): Promise<unknown[]>;
    getSessionController(): SessionControllerLike | undefined;
    /** Hand one rendered report file to the OS default browser. */
    openPath(filePath: string): Promise<void> | void;
    getSchedulerStatus?(): unknown;
    getDefaultSchedule?(): {
        daily: string;
        weekly: string;
    };
    readonly defaultSchedule: {
        daily: string;
        weekly: string;
    };
    appendRun(row: unknown): void;
}
/** Assemble the page context once; services never re-derive these paths. */
export declare function createPageContext(options: PageHandlerOptions): PageContext;
