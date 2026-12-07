/**
 * Task-row projection for the Tasks tab: the host schedule entry is far wider
 * than the list needs, so these pure helpers pick the fields the page renders
 * and turn a trigger rule into one readable line.
 */
export interface ScheduleEntry {
    id?: unknown;
    title?: unknown;
    status?: unknown;
    scheduledAt?: unknown;
    kind?: unknown;
    executionActive?: unknown;
    lastDelivery?: {
        status?: unknown;
        scheduledAt?: unknown;
        deliveredAt?: unknown;
        targetSessionId?: unknown;
    } | null;
    time?: unknown;
    timeOfDay?: unknown;
    timeZone?: unknown;
    weekdays?: unknown;
    everySeconds?: unknown;
    afterSeconds?: unknown;
    scheduledAtLocal?: unknown;
    expression?: unknown;
    createdAt?: unknown;
    updatedAt?: unknown;
    prompt?: unknown;
}
export interface TaskRow {
    id: string;
    title: string;
    status: string;
    scheduledAt: string;
}
export interface TaskDelivery {
    scheduledAt: string;
    deliveredAt: string;
    targetSessionId: string;
}
export interface TaskRowDetailed extends TaskRow {
    enabled: boolean;
    running: boolean;
    lastDeliveryStatus: string;
    kind: string;
    trigger: string;
    time: string;
    weekdays: unknown[];
    timeZone: string;
    lastDelivery: TaskDelivery | null;
    createdAt: string;
    updatedAt: string;
    prompt: string;
}
/** Map a host schedule entry to the row shape the page renders. */
export declare function toTaskRow(entry: ScheduleEntry | null | undefined): TaskRow;
/** Keep only tasks this plugin created; the title prefix is the only marker we own. */
export declare const TASK_PREFIX = "[DDI] ";
export declare function filterDdiTasks(items: unknown): TaskRow[];
/** Host times arrive as HH:mm:ss.SSS; the UI only ever needs HH:mm. */
export declare function shortTime(value: unknown): string;
/** One human line for the trigger, so the list can show "每周二 07:00" not a raw rule. */
export declare function describeTrigger(entry: ScheduleEntry | null | undefined): string;
/** Full row for the task list: the host entry carries far more than the five fields the first version rendered. */
export declare function toTaskRowDetailed(entry: ScheduleEntry | null | undefined): TaskRowDetailed;
/** Same filter, richer rows. */
export declare function filterDdiTasksDetailed(items: unknown): TaskRowDetailed[];
