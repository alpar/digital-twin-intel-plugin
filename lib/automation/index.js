/**
 * DTi Intel automation plane.
 *
 * Entry point only: the plugin config schema, `apply`, and the wiring of the
 * three tool families. Tool definitions live in `./tools/*`; the task table,
 * runner seam and scheduler are assembled in `./assembly`.
 */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import z from '@deepseek-ai/schemastery';
import { defaultPipelineRoot } from '../paths.js';
import { createAutomationRuntime } from './assembly.js';
import { reconcileStaleRuns } from './lib/run-reconcile.js';
import { syncRunArtifacts, lastTurnEnd } from './lib/session-runner-support.js';
import { outcomeOf } from './lib/run-status.js';
import { readLastTurnEndFromLog, sessionsRootFor } from './lib/session-log.js';
import { registerTemplateTools } from './tools/template.js';
import { registerTaskTools } from './tools/task.js';
import { registerSecretTools } from './tools/secret.js';
export const name = 'ddi-automation';
export const inject = ['tools', 'schedule', 'credentials'];
const HERE = dirname(fileURLToPath(import.meta.url));
export const Config = z.object({
    templateDir: z.string().default(join(HERE, 'templates')),
    // Resolved at runtime so the plugin is portable across machines and users.
    pipelineRoot: z.string().default(defaultPipelineRoot()),
    defaultCwd: z.string().default(process.cwd()),
    timezone: z.string().default('Asia/Shanghai'),
    locale: z.string().default('zh'),
    // S7 own scheduler: the local task table is now the only execution source.
    // The switch stays as the rollback seam; false re-enters observe-only mode.
    useOwnScheduler: z.boolean().default(true),
    schedulerIntervalMs: z.number().default(60000),
    schedulerLeaseMs: z.number().default(1800000),
    // Optional explicit subagent provider for scheduled runs; empty = first
    // provider registered in this host.
    subagentProvider: z.string().default(''),
});
/**
 * Assemble the automation plane: build the runtime first, then register the
 * seven tools grouped by family. Every tool description resolves through
 * t('tools.*') and every user-facing error through t('errors.*') inside its
 * family module.
 */
export function apply(ctx, config) {
    const runtime = createAutomationRuntime(ctx, config);
    registerTemplateTools(ctx, runtime.deps);
    registerTaskTools(ctx, runtime.deps);
    registerSecretTools(ctx, runtime.deps);
    // A run interrupted by a restart never reaches its finalize step: the row
    // stays `running` and the report finished in the workspace is never copied to
    // the pipeline root. Close those rows here and re-sync their artifacts, once,
    // without blocking plugin load.
    const pipelineRoot = String(runtime.deps.config?.pipelineRoot || '');
    if (pipelineRoot) {
        const reconcile = () => reconcileStaleRuns({
            runRoot: join(pipelineRoot, 'runs'),
            pipelineRoot,
            // Proof first, exactly like the live path: the durable session log still
            // holds the `turn/end` event the interrupted run never got to write down.
            outcomeFor: async (row) => {
                const sessionId = String(row.sessionId || '');
                if (!sessionId)
                    return undefined;
                const statusOf = (kind, timeout) => outcomeOf({
                    kind: kind === undefined ? undefined : String(kind),
                    hasTurnBoundary: true,
                    timeout,
                });
                // Primary: the host resolves the session, the same reader a live run uses.
                try {
                    const getService = ctx.get;
                    const controller = typeof getService === 'function'
                        ? getService.call(ctx, 'sessionController')
                        : undefined;
                    const resolve = controller?.resolveAgent;
                    if (typeof resolve === 'function') {
                        const resolved = await resolve.call(controller, sessionId);
                        const turnEnd = lastTurnEnd(resolved?.agent?.session);
                        const reason = turnEnd?.data?.reason;
                        if (reason) {
                            return { status: statusOf(reason.kind === undefined ? undefined : String(reason.kind), reason.timeout === true) };
                        }
                    }
                }
                catch { /* fall through to the log */ }
                // Fallback: read the durable session log directly.
                const logged = readLastTurnEndFromLog(sessionsRootFor(pipelineRoot), sessionId);
                if (!logged)
                    return undefined;
                return { status: statusOf(logged.kind, logged.timeout === true) };
            },
            syncArtifacts: syncRunArtifacts,
        }).catch(() => { });
        // Give the host services a moment to come up; a failure here is silent by
        // design and the next restart retries it.
        const timer = setTimeout(reconcile, 3_000);
        if (typeof timer.unref === 'function')
            timer.unref();
    }
}
