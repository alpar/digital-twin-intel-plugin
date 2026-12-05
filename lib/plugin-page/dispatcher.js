import { ERROR_CODES, MAX_BODY_BYTES } from './contract.js';
import { PageError, errorResponse } from './errors.js';
import { matchRoute, notFoundBody, splitPagePath } from './route.js';
function sendJson(res, status, body) {
    res.statusCode = status;
    res.setHeader('content-type', 'application/json; charset=utf-8');
    res.setHeader('cache-control', 'no-store');
    res.end(JSON.stringify(body));
}
function sendHtml(res, status, body) {
    res.statusCode = status;
    res.setHeader('content-type', 'text/html; charset=utf-8');
    res.end(body);
}
/** Refuse an oversized payload before buffering it, then parse JSON strictly. */
export function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        const declared = Number(req.headers?.['content-length'] ?? 0);
        if (declared > MAX_BODY_BYTES) {
            reject(new PageError(ERROR_CODES.bodyTooLarge, 'body_too_large', { status: 413, reason: 'body_too_large' }));
            return;
        }
        const chunks = [];
        let size = 0;
        let settled = false;
        const fail = (error) => {
            if (settled)
                return;
            settled = true;
            reject(error);
        };
        req.on('data', chunk => {
            const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
            size += buffer.length;
            if (size > MAX_BODY_BYTES) {
                fail(new PageError(ERROR_CODES.bodyTooLarge, 'body_too_large', { status: 413, reason: 'body_too_large' }));
                req.destroy();
                return;
            }
            chunks.push(buffer);
        });
        req.on('end', () => {
            if (settled)
                return;
            if (chunks.length === 0) {
                settled = true;
                resolve({});
                return;
            }
            try {
                const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
                settled = true;
                resolve(parsed);
            }
            catch {
                fail(new PageError(ERROR_CODES.invalidJson, 'invalid_json', { status: 400, reason: 'invalid_json' }));
            }
        });
        req.on('error', error => fail(error));
    });
}
/**
 * Authorizer: absent connection plane means no auth; a throwing or undefined
 * connection means reject. Fail closed — an authorizer that cannot answer must
 * not read as "no auth".
 */
export function makeAuthorize(ctx) {
    return (req) => {
        let connection;
        try {
            connection = ctx.get('connection');
        }
        catch {
            return 401;
        }
        if (connection === undefined || connection === null)
            return undefined;
        const candidate = connection;
        if (typeof candidate.requestRejection !== 'function')
            return undefined;
        return candidate.requestRejection(req);
    };
}
/** Build the (req,res) handler the web server registers for PAGE_ROUTE. */
export function createDispatcher(options) {
    const { handlers } = options;
    return async function handler(req, res) {
        if (typeof options.authorize === 'function') {
            let rejection;
            try {
                rejection = options.authorize(req);
            }
            catch {
                rejection = 401;
            }
            if (rejection !== undefined && rejection !== null) {
                sendJson(res, rejection === 401 ? 401 : 403, {
                    error: rejection === 401 ? ERROR_CODES.unauthorized : ERROR_CODES.forbidden,
                });
                return;
            }
        }
        // Reads are GET; every write is POST so a stale link cannot mutate state.
        const method = req?.method;
        if (method !== 'GET' && method !== 'POST') {
            sendJson(res, 405, { error: ERROR_CODES.methodNotAllowed });
            return;
        }
        let url;
        try {
            url = new URL(req.url ?? '/', 'http://localhost');
        }
        catch {
            sendJson(res, 400, { error: ERROR_CODES.badRequest });
            return;
        }
        const sub = splitPagePath(url.pathname);
        const matched = matchRoute(method, sub);
        if (matched === undefined) {
            sendJson(res, 404, notFoundBody(url.pathname));
            return;
        }
        const routeHandler = handlers[matched.route.handler];
        if (typeof routeHandler !== 'function') {
            sendJson(res, 404, notFoundBody(url.pathname));
            return;
        }
        let bodyPromise;
        const request = {
            method,
            url,
            params: matched.params,
            body: () => {
                bodyPromise ??= readJsonBody(req);
                return bodyPromise;
            },
            json: (status, body) => sendJson(res, status, body),
            html: (status, body) => sendHtml(res, status, body),
        };
        try {
            await routeHandler(request);
        }
        catch (error) {
            const mapped = errorResponse(error);
            sendJson(res, mapped.status, mapped.body);
        }
    };
}
