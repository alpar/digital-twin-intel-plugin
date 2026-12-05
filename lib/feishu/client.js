export function feishuBaseUrl(domain) {
    return domain === 'lark' ? 'https://open.larksuite.com' : 'https://open.feishu.cn';
}
function resolveFetch(options) {
    return options.fetchImpl ?? globalThis.fetch;
}
function timeoutOf(options) {
    const value = Number(options.timeoutMs);
    if (!Number.isFinite(value) || value <= 0)
        return 10000;
    return Math.min(30000, Math.max(1000, value));
}
async function requestJson(url, init, options) {
    const fetchImpl = resolveFetch(options);
    if (typeof fetchImpl !== 'function') {
        return { ok: false, code: 'network', detail: '当前环境无 fetch' };
    }
    const controller = typeof AbortController === 'function' ? new AbortController() : undefined;
    const timer = controller === undefined ? undefined : setTimeout(() => controller.abort(), timeoutOf(options));
    try {
        const response = await fetchImpl(url, { ...init, ...(controller === undefined ? {} : { signal: controller.signal }) });
        let body = {};
        try {
            const parsed = await response.json();
            if (parsed && typeof parsed === 'object')
                body = parsed;
        }
        catch {
            /* non-JSON error page: keep the HTTP status as the signal */
        }
        return { ok: true, code: 'http', data: { status: response.status, ok: response.ok, body } };
    }
    catch (error) {
        const aborted = error instanceof Error && error.name === 'AbortError';
        return { ok: false, code: aborted ? 'timeout' : 'network', detail: error instanceof Error ? error.message : String(error) };
    }
    finally {
        if (timer !== undefined)
            clearTimeout(timer);
    }
}
function codeOf(body) {
    const code = Number(body.code ?? body.StatusCode ?? 0);
    return Number.isFinite(code) ? code : 0;
}
function messageOf(body, fallback) {
    const message = body.msg ?? body.StatusMessage;
    return message === undefined || message === null || String(message).length === 0 ? fallback : String(message);
}
/** Exchange app id + secret for a tenant access token. */
export async function getTenantToken(appId, appSecret, options = {}) {
    const url = feishuBaseUrl(options.domain) + '/open-apis/auth/v3/tenant_access_token/internal';
    const result = await requestJson(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ app_id: appId, app_secret: appSecret }),
    }, options);
    if (!result.ok)
        return { ok: false, code: result.code, detail: result.detail };
    const response = result.data;
    const code = codeOf(response.body);
    const token = response.body.tenant_access_token;
    if (!response.ok || code !== 0 || typeof token !== 'string' || token.length === 0) {
        return { ok: false, code: 'auth_failed', detail: messageOf(response.body, 'tenant token request rejected') };
    }
    const expiresIn = Number(response.body.expire);
    return { ok: true, code: 'sent', data: { token, expiresIn: Number.isFinite(expiresIn) ? expiresIn : 0 } };
}
/** Read the bot identity for the connected app; used by the status card. */
export async function getBotInfo(token, options = {}) {
    const url = feishuBaseUrl(options.domain) + '/open-apis/bot/v3/info';
    const result = await requestJson(url, {
        method: 'GET',
        headers: { authorization: 'Bearer ' + token },
    }, options);
    if (!result.ok)
        return { ok: false, code: result.code, detail: result.detail };
    const response = result.data;
    const code = codeOf(response.body);
    if (!response.ok || code !== 0) {
        return { ok: false, code: 'auth_failed', detail: messageOf(response.body, 'bot info request rejected') };
    }
    const bot = response.body.bot && typeof response.body.bot === 'object' ? response.body.bot : {};
    const name = String(bot.app_name ?? bot.name ?? '').trim();
    return { ok: true, code: 'sent', data: { name, ...(typeof bot.open_id === 'string' ? { openId: bot.open_id } : {}) } };
}
/** Send one interactive card to a chat through the IM API. */
export async function sendMessage(token, chatId, card, options = {}) {
    const url = feishuBaseUrl(options.domain) + '/open-apis/im/v1/messages?receive_id_type=chat_id';
    const result = await requestJson(url, {
        method: 'POST',
        headers: {
            'content-type': 'application/json; charset=utf-8',
            authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({ receive_id: chatId, msg_type: 'interactive', content: JSON.stringify(card) }),
    }, options);
    if (!result.ok)
        return { ok: false, code: result.code, detail: result.detail };
    const response = result.data;
    const code = codeOf(response.body);
    if (!response.ok || code !== 0) {
        return { ok: false, code: 'rejected', detail: messageOf(response.body, 'message rejected') };
    }
    const data = response.body.data && typeof response.body.data === 'object' ? response.body.data : {};
    return { ok: true, code: 'sent', data: { ...(typeof data.message_id === 'string' ? { messageId: data.message_id } : {}) } };
}
/** One-shot app-mode delivery: token -> IM message. */
export async function sendAppCard(input) {
    const options = input.options ?? {};
    const token = await getTenantToken(input.appId, input.appSecret, options);
    if (!token.ok || token.data === undefined)
        return { ok: false, code: token.code, detail: token.detail };
    return await sendMessage(token.data.token, input.chatId, input.card, options);
}
/**
 * Deliver one interactive card through a group-bot webhook. Kept here beside
 * the app-mode client so both transports share one timeout/verdict vocabulary.
 */
export async function sendWebhookCard(webhook, card, options = {}) {
    const url = String(webhook || '').trim();
    if (!/^https:\/\/open\.(feishu\.cn|larksuite\.com)\/open-apis\/bot\/v2\/hook\//.test(url)) {
        return { ok: false, code: 'invalid_webhook', detail: 'webhook 必须是飞书机器人地址' };
    }
    const result = await requestJson(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json; charset=utf-8' },
        body: JSON.stringify(card),
    }, options);
    if (!result.ok)
        return { ok: false, code: result.code, detail: result.detail };
    const response = result.data;
    const code = codeOf(response.body);
    if (!response.ok || code !== 0) {
        return { ok: false, code: 'rejected', detail: messageOf(response.body, 'HTTP ' + response.status) };
    }
    return { ok: true, code: 'sent' };
}
