import type { ResolvedTask, TaskSettings } from './task-model.js';
/** Stored row: known fields are repaired on read, unknown fields pass through. */
export interface TaskRow {
    [key: string]: unknown;
    id?: string;
    createdAt?: string;
    updatedAt?: string;
    origin?: string;
    state?: string;
    category?: unknown;
    limits?: unknown;
    custom?: unknown;
    overrides?: unknown;
    sourceBuiltinId?: unknown;
    trigger?: unknown;
    ownSchedule?: boolean;
    carrierId?: unknown;
}
export interface TaskStoreOptions {
    root?: unknown;
    file?: unknown;
    now?: () => number;
}
/** The store contract task-service is written against. */
export interface TaskStore {
    list(): Promise<TaskRow[]>;
    get(id: unknown): Promise<TaskRow | undefined>;
    put(input: unknown): Promise<TaskRow>;
    patch(id: unknown, patcher: (row: TaskRow) => TaskRow): Promise<TaskRow | undefined>;
    remove(id: unknown): Promise<boolean>;
    resolvedFor(row: unknown, definition: unknown, settings?: TaskSettings): ResolvedTask;
    readonly file: string;
}
export declare function createTaskStore(options: TaskStoreOptions): TaskStore;
