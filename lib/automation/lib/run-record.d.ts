/** Dynamic row accepted by the writers; known fields are normalized below. */
export interface RunRecordInput {
    [key: string]: unknown;
    runId?: unknown;
    taskId?: unknown;
    status?: unknown;
    startedAt?: unknown;
    finishedAt?: unknown;
    durationMs?: unknown;
    errorCount?: unknown;
}
export interface RunRow extends RunRecordInput {
    runId: string;
    taskId: string;
    status: string;
    startedAt: string;
    finishedAt: string;
    durationMs: number;
    errorCount: number;
}
export interface WaveRecordInput {
    [key: string]: unknown;
    wave?: unknown;
    status?: unknown;
}
export interface WaveRow extends WaveRecordInput {
    runId: string;
    wave: number;
    status: string;
}
export interface AgentRecordInput {
    [key: string]: unknown;
    wave?: unknown;
    role?: unknown;
    id?: unknown;
    status?: unknown;
}
export interface AgentRow extends AgentRecordInput {
    runId: string;
    wave: number;
    role: string;
    status: string;
}
export interface ReadAgentsOptions {
    wave?: unknown;
}
/** Append one run-level record to <runRoot>/runs.jsonl. */
export declare function writeRun(runRoot: unknown, record?: RunRecordInput): RunRow;
/** Append one wave-level record to <runRoot>/<runId>/waves.jsonl. */
export declare function writeWave(runRoot: unknown, runId: unknown, wave?: WaveRecordInput): WaveRow;
/** Append one agent/role-level record to <runRoot>/<runId>/agents.jsonl. */
export declare function writeAgent(runRoot: unknown, runId: unknown, agent?: AgentRecordInput): AgentRow;
/** Raw run-level rows, file order (dedup/window lives in the page reader). */
export declare function readRuns(runRoot: unknown): Record<string, unknown>[];
/** Wave rows for one run, file order. */
export declare function readWaves(runRoot: unknown, runId: unknown): Record<string, unknown>[];
/** Agent rows for one run; optionally scoped to a single wave. */
export declare function readAgents(runRoot: unknown, runId: unknown, options?: ReadAgentsOptions): Record<string, unknown>[];
