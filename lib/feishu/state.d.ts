import type { FeishuDomain, FeishuMode } from '../plugin-page/contract.js';
export interface FeishuConnectionState {
    mode: FeishuMode;
    appId?: string;
    domain: FeishuDomain;
    botName?: string;
    verifiedAt?: string;
}
export declare function feishuStatePath(pipelineRoot: string): string;
/** Read the connection state; a missing or malformed file reads as "not connected". */
export declare function readFeishuState(pipelineRoot: string): FeishuConnectionState | undefined;
/** Write state atomically-enough for a single-writer settings page; mode 0600. */
export declare function writeFeishuState(pipelineRoot: string, state: FeishuConnectionState): string;
/** Remove the state file. Returns whether a file was actually removed. */
export declare function clearFeishuState(pipelineRoot: string): boolean;
