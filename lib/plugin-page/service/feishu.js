/**
 * Feishu test-push handler.
 *
 * There is a single Feishu delivery implementation in this project: the runtime
 * script `dsh_feishu_send.mjs` (Feishu IM app mode via dsh-plugin-feishu-im and
 * ~/.dsh/feishu-im/state.json). The settings page's "send test" button reuses
 * that exact script instead of carrying a second transport. This handler finds
 * the newest report, maps it to a task id, and runs the script with execFile
 * (argument array, no shell) so the card and credentials stay identical to a
 * real delivery.
 */
import { execFile } from 'node:child_process';
import { statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { legacyPipelineRoot } from '../../paths.js';
import { getRuntimeConfig } from '../../config/index.js';
/** Infer the task id from the report file name, matching the script's own rule. */
function taskIdFor(file, explicit) {
    if (typeof explicit === 'string' && explicit.trim())
        return explicit.trim();
    const lower = String(file || '').toLowerCase();
    if (/research-brief|weekly/.test(lower))
        return 'ddi_builtin_dti-weekly-research';
    if (/deepdive|monthly/.test(lower))
        return 'ddi_builtin_dti-monthly-deepdive';
    return 'ddi_builtin_dti-daily-news';
}
/** Run the legacy script and resolve its parsed JSON verdict. */
function runSendScript(scriptPath, args, cwd) {
    return new Promise(resolve => {
        execFile(process.execPath, [scriptPath, ...args], { cwd, timeout: 60_000, maxBuffer: 1 << 20 }, (error, stdout, stderr) => {
            const parse = (text) => {
                for (const line of String(text || '').trim().split('\n').reverse()) {
                    const trimmed = line.trim();
                    if (!trimmed.startsWith('{'))
                        continue;
                    try {
                        return JSON.parse(trimmed);
                    }
                    catch { /* keep scanning */ }
                }
                return undefined;
            };
            const fromOut = parse(stdout);
            const fromErr = parse(stderr);
            if (fromOut) {
                resolve({ ok: true, ...fromOut });
                return;
            }
            if (fromErr) {
                resolve({ ok: false, ...fromErr });
                return;
            }
            resolve({ ok: false, code: 'SEND_FAILED', message: error ? String(error.message || error) : (String(stderr || '').trim() || '脚本未返回结果') });
        });
    });
}
/**
 * Locate the Feishu send script.
 *
 * It ships with the plugin: it is a tool, not a run artifact, so it must not
 * depend on a workspace carrying a copy. A workspace copy still wins when one
 * exists (a user may have customised it), and the retired pipeline root is the
 * last resort for an install that has not migrated yet.
 * @param workspaceRoot - the workspace that produced the report.
 * @returns an absolute path to the script to run.
 */
export function findSendScript(workspaceRoot) {
    const candidates = [
        workspaceScript(workspaceRoot),
        pluginScript(),
        join(legacyPipelineRoot(), 'scripts', 'dsh_feishu_send.mjs'),
    ].filter(Boolean);
    for (const candidate of candidates) {
        try {
            if (statSync(candidate).isFile())
                return candidate;
        }
        catch { /* try the next one */ }
    }
    return candidates[0] ?? '';
}
/** The plugin's own copy, resolved from this module's location in `lib/`. */
function pluginScript() {
    // lib/plugin-page/service/feishu.js -> <package>/scripts/dsh_feishu_send.mjs
    return join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'scripts', 'dsh_feishu_send.mjs');
}
/** A workspace-local override, if the workspace carries one. */
function workspaceScript(workspaceRoot) {
    return workspaceRoot ? join(workspaceRoot, 'scripts', 'dsh_feishu_send.mjs') : '';
}
export function createFeishuHandlers(ctx) {
    return {
        async 'feishu.test'(request) {
            const body = await request.body();
            // Reports live in each task's own workspace, so a single directory cannot
            // describe where they are. Read the index (the same source the board uses)
            // and open the newest one from the workspace that actually produced it.
            // Looking only at the page's own root answered "no report" while the run
            // that just finished had written one.
            const indexed = await ctx.reportIndex();
            const newest = indexed[0];
            if (newest === undefined) {
                request.json(400, { ok: false, code: 'NO_REPORT', error: 'NO_REPORT', message: '没有可推送的报告' });
                return;
            }
            const reportRoot = newest.workspacePath ? join(String(newest.workspacePath), 'reports') : ctx.reportRoot;
            const workspaceRoot = newest.workspacePath ? String(newest.workspacePath) : ctx.workspaceRoot;
            const args = [
                '--report', join(reportRoot, String(newest.file || '')),
                '--task', taskIdFor(String(newest.file || ''), typeof body.taskId === 'string' ? body.taskId : undefined),
            ];
            const chat = String(getRuntimeConfig().feishuHomeChatId || '').trim();
            if (chat)
                args.push('--chat', chat);
            if (body.dryRun === true)
                args.push('--dry-run');
            // The send script is not a per-run artifact, so it may live outside the
            // workspace: an install upgraded from the old fixed root still keeps it
            // there. Look in the workspace first, then the retired root — a single
            // hard-coded path answered "Cannot find module" for a healthy install.
            const scriptPath = findSendScript(workspaceRoot);
            const result = await runSendScript(scriptPath, args, workspaceRoot);
            if (result.ok) {
                request.json(200, result);
                return;
            }
            request.json(400, {
                ...result,
                error: String(result.code || 'SEND_FAILED'),
                message: String(result.message || '飞书测试推送失败'),
            });
        },
    };
}
