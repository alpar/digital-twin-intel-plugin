/**
 * Reports service: list, read, HTML detail and the observable report gate.
 * All paging/window rules are the ones the page shipped with; only the
 * plumbing moved out of the monolith.
 */
import { existsSync, readFileSync } from 'node:fs';
import { checkDailyReport } from '../../automation/lib/report-gate.js';
import { ERROR_CODES } from '../contract.js';
import { badRequest } from '../errors.js';
import { listReports, readReport, renderReportHtml, reportDigest, reportPeriod, resolveReportPath, } from '../server/index.js';
export function createReportsService(ctx) {
    return {
        'reports.list'(request) {
            const all = listReports(ctx.reportRoot);
            const days = Number(request.url.searchParams.get('days')) || 0;
            const offset = Math.max(0, Number(request.url.searchParams.get('offset')) || 0);
            const limit = Math.max(1, Math.min(120, Number(request.url.searchParams.get('limit')) || 20));
            let filtered = all;
            if (days > 0) {
                // Weekly/monthly keys are not calendar dates; filter by real mtime so
                // every report kind obeys the same window.
                const cutoff = Date.now() - days * 86400000;
                const isoCut = new Date(cutoff).toISOString().slice(0, 10);
                filtered = all.filter(report => {
                    const at = Date.parse(report.createdAt);
                    return Number.isFinite(at) ? at >= cutoff : String(report.date || '') >= isoCut;
                });
            }
            const capped = filtered.slice(0, ctx.maxReports);
            const reports = capped.slice(offset, offset + limit);
            request.json(200, {
                reports, reportRoot: ctx.reportRoot, total: capped.length, offset, limit,
                hasMore: offset + reports.length < capped.length,
            });
        },
        'reports.html'(request) {
            const date = request.url.searchParams.get('date') || '';
            const file = resolveReportPath(ctx.reportRoot, date);
            if (!file) {
                request.html(404, '<!doctype html><meta charset="utf-8"><h1>报告不存在</h1>');
                return;
            }
            // Prefer a sibling HTML produced by the writer (answer-me-with-html);
            // fall back to the plugin's own styled render so the board always has one.
            const htmlFile = file.replace(/\.md$/, '.html');
            if (existsSync(htmlFile)) {
                request.html(200, readFileSync(htmlFile, 'utf8'));
                return;
            }
            const md = readFileSync(file, 'utf8');
            const digest = reportDigest(md);
            request.html(200, renderReportHtml({ title: digest.title, markdown: md, date: reportPeriod(date) || date }));
        },
        'reports.read'(request) {
            const date = request.url.searchParams.get('date') || '';
            const text = readReport(ctx.reportRoot, date);
            if (text === undefined) {
                request.json(404, { error: ERROR_CODES.reportNotFound, date });
                return;
            }
            request.json(200, { date, markdown: text });
        },
        'reports.verify'(request) {
            // Observable checks live here, not in the prompt: a report that fails
            // these is not accepted, whatever the run claimed.
            const date = request.url.searchParams.get('date') || '';
            if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
                throw badRequest('date must be YYYY-MM-DD');
            }
            const markdown = readReport(ctx.reportRoot, date);
            if (markdown === undefined) {
                request.json(404, { error: ERROR_CODES.reportNotFound, date });
                return;
            }
            request.json(200, { date, ...checkDailyReport(markdown) });
        },
    };
}
