import { buildNotices, buildRunHealth, listReports, readRunHistory, summarize } from '../server/index.js';
/** The shared `days` window: reports by mtime, runs by start time. */
function collectWindow(ctx, days) {
    let reports = listReports(ctx.reportRoot);
    let runs = readRunHistory(ctx.runRoot, ctx.maxRuns);
    if (days > 0) {
        // Same window rule as /reports: report files by mtime, runs by start.
        const cutoff = Date.now() - days * 86400000;
        const isoCut = new Date(cutoff).toISOString().slice(0, 10);
        reports = reports.filter(report => {
            const at = Date.parse(report.createdAt);
            return Number.isFinite(at) ? at >= cutoff : String(report.date || '') >= isoCut;
        });
        runs = runs.filter(run => {
            const at = Date.parse(run.startedAt);
            return Number.isFinite(at) ? at >= cutoff : false;
        });
    }
    reports = reports.slice(0, ctx.maxReports);
    return { reports, runs };
}
function reportCards(reports) {
    return reports.slice(0, 12).map(report => ({
        date: report.date,
        title: report.title,
        items: report.items,
        bytes: report.bytes,
    }));
}
export function createBoardService(ctx) {
    return {
        async 'board.notices'(request) {
            const runs = readRunHistory(ctx.runRoot, 500);
            const tasks = await ctx.listPageTasks();
            request.json(200, { notices: buildNotices(runs, tasks) });
        },
        async 'board.summary'(request) {
            const days = Number(request.url.searchParams.get('days')) || 0;
            const { reports, runs } = collectWindow(ctx, days);
            let tasks = [];
            try {
                tasks = await ctx.listPageTasks();
            }
            catch {
                tasks = [];
            }
            request.json(200, {
                ...summarize(reports, runs, tasks),
                // One aggregate so the board does not fan out to four endpoints.
                health: buildRunHealth(runs, tasks),
                cards: reportCards(reports),
                notices: buildNotices(runs, tasks),
            });
        },
        async 'board.aggregate'(request) {
            const days = Number(request.url.searchParams.get('days')) || 0;
            const { reports, runs } = collectWindow(ctx, days);
            let tasks = [];
            try {
                tasks = await ctx.listPageTasks();
            }
            catch {
                tasks = [];
            }
            request.json(200, {
                ok: true,
                generatedAt: new Date().toISOString(),
                summary: summarize(reports, runs, tasks),
                health: buildRunHealth(runs, tasks),
                notices: buildNotices(runs, tasks),
                cards: reportCards(reports),
                tasks,
                runs,
                reports,
            });
        },
    };
}
