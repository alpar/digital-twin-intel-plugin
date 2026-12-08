/**
 * Failure-message digestion for run records.
 *
 * A tool result can be megabytes: a bash probe prints thousands of progress
 * lines, a `cat` prints a whole JSON report. Cutting such a body at a fixed
 * prefix kept the noisy start and dropped the cause, which sat at the end. This
 * module compacts a long body to what locates the failure: the exit code, the
 * lines that name the error, and — for a crash — the tail that prints the cause.
 */
/** Bodies longer than this are compacted instead of stored whole. */
export const ERROR_DIGEST_TRIGGER = 400;
const ERROR_DIGEST_CHARS = 1200;
const ERROR_SIGNAL_LINE_MAX = 200;
const ERROR_SIGNAL_MAX_LINES = 8;
const ERROR_TAIL_MAX_LINES = 5;
/** A line that carries a failure cause rather than bulk tool output. */
const FAILURE_SIGNAL_LINE = /(\[exit code: [1-9]\d*\]|npm ERR!|\berrno \d+|\b(?:error|traceback|exception|fatal|panic|failed|failure|cannot|could not|unable to|no such file|permission denied|denied)\b|"status"\s*:\s*"(?:fail|failed|error|timeout)"|"error"\s*:\s*"[^"]+"|\b(?:ENOENT|EACCES|ECONNREFUSED|ETIMEDOUT|EAI_AGAIN|ERR_[A-Z_]+)\b|\bHTTP[:/ ]?[1-5]\d\d\b)/i;
function isFailureSignalLine(line) {
    if (line.length === 0)
        return false;
    if (/^[\[\]{}(),:;]+$/.test(line))
        return false;
    if (/"status"\s*:\s*"ok"/i.test(line) && !/"error"\s*:\s*"[^"]+"/i.test(line))
        return false;
    if (/"error"\s*:\s*""/i.test(line))
        return false;
    return FAILURE_SIGNAL_LINE.test(line);
}
function clipSignalLine(line) {
    return line.length > ERROR_SIGNAL_LINE_MAX ? line.slice(0, ERROR_SIGNAL_LINE_MAX - 1) + '…' : line;
}
/**
 * Compact a long failure body to its locating facts. A body with no explicit
 * error line keeps its opening lines so the source still shows.
 */
export function digestLongMessage(text) {
    const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    const total = lines.length;
    const exitMatch = text.match(/\[exit code: (\d+)\]/i);
    const seen = new Set();
    const signals = [];
    for (const line of lines) {
        if (!isFailureSignalLine(line))
            continue;
        const clipped = clipSignalLine(line);
        if (seen.has(clipped))
            continue;
        seen.add(clipped);
        signals.push(clipped);
        if (signals.length >= ERROR_SIGNAL_MAX_LINES)
            break;
    }
    const tail = [];
    for (let i = lines.length - 1; i >= 0 && tail.length < ERROR_TAIL_MAX_LINES; i -= 1) {
        const line = lines[i];
        if (/^[\[\]{}(),:;]+$/.test(line))
            continue;
        if (/"status"\s*:\s*"ok"/i.test(line) || /"error"\s*:\s*""/i.test(line))
            continue;
        const clipped = clipSignalLine(line);
        if (seen.has(clipped))
            continue;
        seen.add(clipped);
        tail.unshift(clipped);
    }
    const header = [exitMatch ? 'exit ' + exitMatch[1] : '', total + ' 行'].filter(Boolean).join(' · ');
    const out = ['〔' + header + '〕'];
    if (signals.length > 0) {
        out.push('关键行：');
        for (const line of signals)
            out.push('· ' + line);
    }
    else {
        const head = [];
        for (const line of lines) {
            if (/^[\[\]{}(),:;]+$/.test(line))
                continue;
            head.push(clipSignalLine(line));
            if (head.length >= 3)
                break;
        }
        if (head.length > 0) {
            out.push('开头：');
            for (const line of head)
                out.push('  ' + line);
        }
    }
    // The tail helps when it holds a crash frame; for a JSON/report dump with an
    // explicit cause the trailing lines are just bulk, so skip them.
    const tailHelps = signals.length === 0 || /(Traceback|\n\s*at\s|\n\s*File\s")/i.test(text);
    if (tailHelps && tail.length > 0) {
        out.push('末尾：');
        for (const line of tail)
            out.push('  ' + line);
    }
    // The transport reason is appended after ' — ' by the caller; it is short and
    // meaningful, so keep it even when the bulk body is compacted away.
    const reasonAt = text.lastIndexOf(' — ');
    if (reasonAt >= 0) {
        const reason = clipSignalLine(text.slice(reasonAt + 3).replace(/\s*\n\s*/g, ' ').trim());
        if (reason.length > 0 && !seen.has(reason))
            out.push('原因：' + reason);
    }
    let digest = out.join('\n');
    if (digest.length > ERROR_DIGEST_CHARS)
        digest = digest.slice(0, ERROR_DIGEST_CHARS - 1) + '…';
    return digest;
}
