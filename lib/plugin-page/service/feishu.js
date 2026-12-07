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
import { join } from 'node:path';
import { getRuntimeConfig } from '../../config/index.js';
import { listReports } from '../server/index.js';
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
export function createFeishuHandlers(ctx) {
    return {
        async 'feishu.test'(request) {
            const body = await request.body();
            const pipelineRoot = ctx.pipelineRoot;
            const newest = listReports(join(pipelineRoot, 'reports'))[0];
            if (newest === undefined) {
                request.json(400, { ok: false, code: 'NO_REPORT', error: 'NO_REPORT', message: '没有可推送的报告' });
                return;
            }
            const args = [
                '--report', join(pipelineRoot, 'reports', newest.file),
                '--task', taskIdFor(newest.file, typeof body.taskId === 'string' ? body.taskId : undefined),
            ];
            const chat = String(getRuntimeConfig().feishuHomeChatId || '').trim();
            if (chat)
                args.push('--chat', chat);
            if (body.dryRun === true)
                args.push('--dry-run');
            const scriptPath = join(pipelineRoot, 'scripts', 'dsh_feishu_send.mjs');
            const result = await runSendScript(scriptPath, args, pipelineRoot);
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
