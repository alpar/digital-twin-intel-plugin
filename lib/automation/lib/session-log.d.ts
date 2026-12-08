/** Turn-end reason, the same shape the live path maps with `outcomeOf`. */
export interface TurnEndProof {
    kind?: string;
    timeout?: boolean;
}
/** `<dsh-home>/automation/<pipeline>` → `<dsh-home>/sessions`. */
export declare function sessionsRootFor(pipelineRoot: string): string;
/**
 * Last `turn/end` reason for one session, or undefined when it cannot be read.
 *
 * Never throws: a recovery helper that fails must leave the run "unknown", not
 * break startup.
 */
export declare function readLastTurnEndFromLog(sessionsRoot: string, sessionId: string): TurnEndProof | undefined;
