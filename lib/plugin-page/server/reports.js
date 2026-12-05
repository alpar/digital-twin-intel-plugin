/**
 * Report tab data: dated report listing, markdown reading and rendering,
 * digest, and operation-log parsing.
 *
 * Pure functions over the file system, so the page contract can be tested
 * without a running host.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
// Daily (YYYY-MM-DD-*), weekly (YYYY-Www-*) and monthly (YYYY-MM-*) reports.
// The capture is the display key; each kind keeps its own date grammar.
const REPORT_PATTERN = /^(\d{4}-\d{2}-\d{2}|\d{4}-W\d{2}|\d{4}-\d{2})-.+\.md$/;
const REPORT_KEY = /^(\d{4}-\d{2}-\d{2}|\d{4}-W\d{2}|\d{4}-\d{2})/;
const MAX_LOG_BYTES = 512 * 1024;
/**
 * Calendar position of a report key as epoch ms, so daily, weekly and monthly
 * keys sort on one axis. Daily uses its date, weekly its ISO week start,
 * monthly the first of the month. Invalid keys sort to the bottom.
 */
export function reportSortKey(key) {
    const text = String(key || '');
    // Match the leading period token; a report key carries a trailing slug.
    let match = /^(\d{4})-(\d{2})-(\d{2})/.exec(text);
    if (match)
        return Date.UTC(+match[1], +match[2] - 1, +match[3]);
    match = /^(\d{4})-W(\d{2})/.exec(text);
    if (match) {
        const jan4 = Date.UTC(+match[1], 0, 4);
        const weekMs = 7 * 86400000;
        return jan4 + (+match[2] - 1) * weekMs - ((new Date(jan4).getUTCDay() + 6) % 7) * 86400000;
    }
    match = /^(\d{4})-(\d{2})(?:-|$)/.exec(text);
    if (match)
        return Date.UTC(+match[1], +match[2] - 1, 1);
    return -Infinity;
}
/** Title from the first markdown heading, falling back to the file name. */
export function reportTitle(text, fallback) {
    const line = String(text || '').split('\n').find(row => row.startsWith('#'));
    if (!line)
        return fallback;
    return line.replace(/^#+\s*/, '').replace(/[📰📊]/g, '').trim() || fallback;
}
/** Item count from the "共 N 条" summary line; 0 when the line is absent. */
export function reportItemCount(text) {
    const match = /共\s*(\d+)\s*条/.exec(String(text || ''));
    return match ? Number(match[1]) : 0;
}
/**
 * Category id for the card icon/chip. Inferred from the file name so a renamed
 * or hand-added report still lands in a sane bucket; unknown stays generic.
 */
export function reportCategory(file) {
    const name = String(file || '').toLowerCase();
    if (/^\d{4}-w\d{2}-|week|周报|weekly/.test(name))
        return 'weekly';
    if (/month|月报|deepdive|monthly/.test(name))
        return 'monthly';
    if (/research|研究|brief/.test(name))
        return 'research';
    if (/monitor|监控|核验/.test(name))
        return 'monitor';
    if (/review|复盘/.test(name))
        return 'review';
    if (/market|行情|港股|a股/.test(name))
        return 'market';
    return 'daily';
}
/**
 * Card digest, 150–200 characters: enough to read as a summary instead of a
 * teaser. Prefers the report's 当日要点 bullets, joined at sentence boundary;
 * falls back to the first body paragraphs. Skips headings, quotes, tables and
 * metadata lines such as "来源 / 链接 / 共 N 条". No raw markdown survives.
 */
export function reportSummary(text, limit = 190) {
    const lines = String(text || '').split('\n');
    const tidy = (line) => String(line)
        .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/[*_`>#]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    const eligible = (line) => {
        const raw = String(line || '').trim();
        if (!raw || raw.startsWith('#') || raw.startsWith('>') || raw.startsWith('|'))
            return false;
        const clean = tidy(raw).replace(/^[-*•]\s*/, '');
        if (/^(共\s*\d+\s*条|生成时间|数据来源|日期[:：]|今日五条主线)/.test(clean))
            return false;
        if (/^(来源|链接|共)\s*[:：]/.test(clean))
            return false;
        if (/^[-*]{2,}$/.test(clean))
            return false;
        return clean.length >= 12;
    };
    const proseOf = (line) => tidy(line).replace(/^[-*•]\s*/, '');
    const cut = (parts) => {
        const joined = parts.join(' ');
        if (joined.length <= limit)
            return joined;
        const head = joined.slice(0, limit);
        const stop = Math.max(head.lastIndexOf('。'), head.lastIndexOf('；'), head.lastIndexOf('，'));
        return (stop >= limit * 0.6 ? head.slice(0, stop + 1) : head) + '…';
    };
    const highlightsAt = lines.findIndex(line => /^#{2,3}\s*当日要点/.test(String(line).trim()));
    if (highlightsAt >= 0) {
        const parts = [];
        for (const line of lines.slice(highlightsAt + 1)) {
            if (/^#{2,3}\s/.test(String(line).trim()))
                break;
            if (!eligible(line))
                continue;
            parts.push(proseOf(line));
            if (parts.join(' ').length >= 150)
                break;
        }
        if (parts.length > 0)
            return cut(parts);
    }
    const parts = [];
    for (const line of lines) {
        if (!eligible(line))
            continue;
        parts.push(proseOf(line));
        if (parts.join(' ').length >= 150)
            break;
    }
    return cut(parts);
}
/** Newest first. Only files that look like a dated report are listed. */
export function listReports(reportRoot) {
    if (!existsSync(reportRoot))
        return [];
    const rows = [];
    for (const name of readdirSync(reportRoot)) {
        const match = REPORT_PATTERN.exec(name);
        if (!match)
            continue;
        const full = join(reportRoot, name);
        let text = '';
        let bytes = 0;
        let createdAt = '';
        try {
            text = readFileSync(full, 'utf8');
            const stat = statSync(full);
            bytes = stat.size;
            createdAt = stat.mtime.toISOString();
        }
        catch {
            continue;
        }
        rows.push({
            date: match[1],
            // Full stem is the stable detail key: `2026-W02-research-brief` and
            // `2026-12-deepdive` cannot be opened by their period prefix alone.
            key: name.replace(/\.md$/, ''),
            file: name,
            title: reportTitle(text, match[1]),
            items: reportItemCount(text),
            bytes,
            createdAt,
            category: reportCategory(name),
            summary: reportSummary(text),
        });
    }
    return rows.sort((a, b) => {
        // Newest first by actual generation time: this is the same stamp the card
        // shows as a relative time, so the list reads strictly in time order. The
        // filename period is only a tiebreaker — a weekly or monthly brief carries
        // an old period even when it was produced minutes ago.
        const byCreated = Date.parse(b.createdAt) - Date.parse(a.createdAt);
        if (Number.isFinite(byCreated) && byCreated !== 0)
            return byCreated;
        const byPeriod = reportSortKey(b.key) - reportSortKey(a.key);
        if (Number.isFinite(byPeriod) && byPeriod !== 0)
            return byPeriod;
        return a.key < b.key ? 1 : a.key > b.key ? -1 : 0;
    });
}
/** The period token of a report key: a date, an ISO week, or a month. */
export function reportPeriod(key) {
    const s = String(key || '');
    let m = /^(\d{4}-\d{2}-\d{2})/.exec(s);
    if (m)
        return m[1];
    m = /^(\d{4}-W\d{2})/.exec(s);
    if (m)
        return m[1];
    m = /^(\d{4}-\d{2})(?:-|$)/.exec(s);
    if (m)
        return m[1];
    return '';
}
/**
 * Full markdown for one report. Accepts the stable stem key from listReports
 * (`2026-W02-research-brief`) and the legacy date prefix (`2026-12-03`), so old
 * deep links keep working while weekly/monthly reports become openable.
 */
export function resolveReportPath(reportRoot, date) {
    const requested = String(date || '');
    if (!/^[0-9A-Za-z-]+$/.test(requested))
        return undefined;
    if (!REPORT_KEY.test(requested) && !REPORT_PATTERN.test(requested + '-x.md'))
        return undefined;
    const exact = join(reportRoot, requested + '.md');
    if (existsSync(exact))
        return exact;
    try {
        const match = readdirSync(reportRoot)
            .filter(name => name.startsWith(requested + '-') && name.endsWith('.md'))
            .sort()[0];
        if (match)
            return join(reportRoot, match);
    }
    catch { /* missing/unreadable directory reads as no report */ }
    return undefined;
}
export function readReport(reportRoot, date) {
    const file = resolveReportPath(reportRoot, date);
    return file ? readFileSync(file, 'utf8') : undefined;
}
function escapeHtml(text) {
    return String(text || '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
/** Inline markdown (bold, code, links) on an already-escaped line. */
function inlineMd(text) {
    return escapeHtml(text)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/`(.+?)`/g, '<code>$1</code>')
        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (whole, label, href) => '<a href="' + href.replace(/"/g, '&quot;') + '" target="_blank" rel="noreferrer">' + label + '</a>');
}
/** Minimal markdown → HTML for the report subset (headings, quote, list, links). */
export function markdownToHtml(markdown) {
    const lines = String(markdown || '').split('\n');
    const out = [];
    let listOpen = false;
    const closeList = () => { if (listOpen) {
        out.push('</ul>');
        listOpen = false;
    } };
    for (const raw of lines) {
        const line = raw.replace(/\s+$/, '');
        if (!line.trim()) {
            closeList();
            continue;
        }
        const m = /^(#{1,4})\s+(.*)$/.exec(line);
        if (m) {
            closeList();
            const lvl = m[1].length;
            out.push('<h' + lvl + '>' + inlineMd(m[2]) + '</h' + lvl + '>');
            continue;
        }
        if (/^>\s?/.test(line)) {
            closeList();
            out.push('<blockquote>' + inlineMd(line.replace(/^>\s?/, '')) + '</blockquote>');
            continue;
        }
        if (/^[-*]\s+/.test(line)) {
            if (!listOpen) {
                out.push('<ul>');
                listOpen = true;
            }
            out.push('<li>' + inlineMd(line.replace(/^[-*]\s+/, '')) + '</li>');
            continue;
        }
        if (/^-{3,}$/.test(line)) {
            closeList();
            out.push('<hr>');
            continue;
        }
        closeList();
        out.push('<p>' + inlineMd(line) + '</p>');
    }
    closeList();
    return out.join('\n');
}
const REPORT_HTML_STYLE = [
    ':root{color-scheme:light dark}',
    '*{box-sizing:border-box}',
    'body{margin:0;background:#f5f6f8;color:#1f2328;font:16px/1.75 -apple-system,"Segoe UI",Roboto,"PingFang SC",sans-serif}',
    'article.report{width:100%;max-width:none;margin:0;padding:44px clamp(24px,4vw,72px) 90px;background:#fff;min-height:100vh}',
    'h2{font-size:24px;font-weight:700;margin:0 0 6px;letter-spacing:.1px}',
    'h3{font-size:18px;font-weight:650;margin:30px 0 8px;padding-left:12px;border-left:3px solid #2f63d6;line-height:1.5}',
    'h4{font-size:15px;margin:16px 0 6px;color:#57606a}',
    'p{margin:10px 0}',
    'blockquote{margin:0 0 20px;padding:10px 14px;background:#f1f5ff;border-left:3px solid #2f63d6;border-radius:8px;color:#4b5563;font-size:14px}',
    'ul{margin:8px 0;padding-left:20px}',
    'li{margin:4px 0}',
    'a{color:#2f63d6;text-decoration:none}a:hover{text-decoration:underline}',
    'strong{color:#111}',
    'code{background:#eef1f4;padding:1px 5px;border-radius:4px;font-size:.9em}',
    'hr{border:0;border-top:1px solid #e6e8eb;margin:22px 0}',
    '@media (prefers-color-scheme:dark){body{background:#0f1115;color:#e6e6e6}article.report{background:#16181d}h3{border-color:#4a8cff}blockquote{background:#1b2130;color:#aeb6c2}h4{color:#9aa3af}a{color:#6ea8ff}code{background:#22262e}strong{color:#fff}}',
].join('');
/** A self-contained, readable HTML page for one report (plugin fallback). */
export function renderReportHtml({ title, markdown, date, kind } = {}) {
    const heading = escapeHtml(title || date || '报告');
    const meta = escapeHtml([date, kind].filter(Boolean).join(' · '));
    return '<!doctype html><html lang="zh"><head><meta charset="utf-8">'
        + '<meta name="viewport" content="width=device-width,initial-scale=1">'
        + '<title>' + heading + '</title><style>' + REPORT_HTML_STYLE + '</style></head><body>'
        + '<article class="report">'
        + (meta ? '<blockquote>' + meta + '</blockquote>' : '')
        + markdownToHtml(markdown)
        + '</article></body></html>';
}
/** Parse a report markdown into a Feishu digest: summary plus top item titles. */
export function reportDigest(text) {
    const md = String(text || '');
    const title = reportTitle(md, '');
    const summary = reportSummary(md, 120);
    const lines = md.split('\n');
    const items = [];
    for (let i = 0; i < lines.length; i += 1) {
        const m = /^###\s+(.*)$/.exec(lines[i].trim());
        if (!m)
            continue;
        const itemTitle = m[1].replace(/^[0-9]+[.、)]\s*/, '').replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D]/gu, '').trim();
        let source = '';
        for (let j = i + 1; j < Math.min(i + 6, lines.length); j += 1) {
            if (/来源/.test(lines[j])) {
                const clean = lines[j].replace(/[*>#]/g, '');
                const idx = clean.indexOf('来源');
                source = clean.slice(idx + 2).replace(/^[:：]\s*/, '').split('·')[0].trim();
                break;
            }
        }
        items.push({ title: itemTitle, source });
        if (items.length >= 8)
            break;
    }
    return { title, summary, items };
}
/**
 * Split the operation log into entries. Headings start a new entry; bullet
 * lines become its details. The file is append-only, so newest last — the page
 * shows newest first.
 */
export function parseOperationLog(text) {
    const lines = String(text || '').split('\n');
    const entries = [];
    let current;
    for (const raw of lines) {
        const line = raw.trimEnd();
        if (/^##\s+/.test(line)) {
            current = { heading: line.replace(/^##\s*/, '').trim(), details: [] };
            entries.push(current);
            continue;
        }
        if (/^#\s+/.test(line))
            continue;
        if (!current)
            continue;
        if (/^[-*]\s+/.test(line))
            current.details.push(line.replace(/^[-*]\s*/, '').trim());
        else if (line.trim() && current.details.length > 0) {
            // Continuation of the previous bullet (the log wraps long entries).
            current.details[current.details.length - 1] += ' ' + line.trim();
        }
    }
    // Also surface the single-line "date | action | change" rows that follow a heading.
    for (const entry of entries) {
        const single = entry.details.filter(row => /^\d{4}-\d{2}-\d{2}\s*\|/.test(row));
        if (single.length > 0)
            entry.details = single;
    }
    return entries.reverse();
}
export function readOperationLog(logRoot) {
    const full = join(logRoot, 'operation-log.md');
    if (!existsSync(full))
        return { entries: [], bytes: 0 };
    const size = statSync(full).size;
    // Guard against a runaway log: read the tail, not the whole file.
    const text = size > MAX_LOG_BYTES
        ? readFileSync(full, 'utf8').slice(-MAX_LOG_BYTES)
        : readFileSync(full, 'utf8');
    return { entries: parseOperationLog(text), bytes: size };
}
/** Collect files in the log directory with their sizes, newest first. */
export function listLogFiles(logRoot) {
    if (!existsSync(logRoot))
        return [];
    const rows = [];
    for (const name of readdirSync(logRoot)) {
        const full = join(logRoot, name);
        try {
            const info = statSync(full);
            if (!info.isFile())
                continue;
            rows.push({ name, bytes: info.size, modifiedAt: info.mtime.toISOString() });
        }
        catch {
            continue;
        }
    }
    return rows.sort((a, b) => (a.modifiedAt < b.modifiedAt ? 1 : -1));
}
