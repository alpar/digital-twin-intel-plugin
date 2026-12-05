/**
 * Feishu connection service: validate, save, test and disconnect.
 *
 * Mirrors the feishu-im plugin's flow without its inbound SDK: the settings
 * card can see whether the bot is usable, switch between webhook and app mode,
 * prove the outbound link with one test message, and reset to "not connected".
 * Secrets are write-only from the UI's perspective: they go to the credential
 * provider and never come back in a response.
 */
import { FEISHU_DOMAINS, FEISHU_MODES, FEISHU_PATTERNS, PUSH_VERDICTS, } from '../plugin-page/contract.js';
import { getBotInfo, getTenantToken, sendAppCard, sendWebhookCard, } from './client.js';
import { clearFeishuState, readFeishuState, writeFeishuState } from './state.js';
/** Validation results are error strings; undefined means valid. */
export function validateAppId(value) {
    return FEISHU_PATTERNS.appId.test(String(value ?? '').trim()) ? undefined : 'App ID 应形如 cli_xxxxxxxx';
}
export function validateAppSecret(value) {
    const text = String(value ?? '');
    if (text.length < 8)
        return 'App Secret 看起来不完整';
    if (/\s/.test(text))
        return 'App Secret 不能包含空白字符';
    return undefined;
}
export function validateWebhook(value) {
    return FEISHU_PATTERNS.webhook.test(String(value ?? '').trim()) ? undefined : 'webhook 必须是飞书机器人地址';
}
export function validateChatId(value) {
    return FEISHU_PATTERNS.chatId.test(String(value ?? '').trim()) ? undefined : 'chat_id 应以 oc_ 开头';
}
export function validateDomain(value) {
    return FEISHU_DOMAINS.includes(String(value ?? '')) ? undefined : '只支持 feishu 或 lark 两个域名';
}
export function validateQuietHours(start, end) {
    const first = String(start ?? '');
    const second = String(end ?? '');
    if (!FEISHU_PATTERNS.time.test(first) || !FEISHU_PATTERNS.time.test(second))
        return '时间格式无效，应为 HH:mm';
    if (first === second)
        return '安静时段起止不能相同';
    return undefined;
}
/** Mask a webhook while keeping enough shape to recognise it. */
export function maskWebhook(value) {
    const url = String(value ?? '').trim();
    if (url.length === 0)
        return '';
    const match = /^(https:\/\/open\.(?:feishu\.cn|larksuite\.com)\/open-apis\/bot\/v2\/hook\/)(.*)$/.exec(url);
    if (match === null)
        return '••••••••';
    const token = match[2];
    const tail = token.length >= 4 ? token.slice(-4) : '';
    return match[1] + '••••••••' + tail;
}
function defaultCard(input) {
    return {
        msg_type: 'interactive',
        card: {
            config: { wide_screen_mode: true },
            header: { title: { tag: 'plain_text', content: input.title }, template: 'blue' },
            elements: [{ tag: 'div', text: { tag: 'lark_md', content: input.body } }],
        },
    };
}
function verdictCode(result) {
    return result.ok ? PUSH_VERDICTS.sent : result.code;
}
/** Build one service bound to a pipeline root, config view and credential store. */
export function createFeishuService(deps) {
    const now = () => (typeof deps.now === 'function' ? deps.now() : new Date());
    const buildCard = deps.buildCard ?? defaultCard;
    const httpOptions = () => ({ fetchImpl: deps.fetchImpl, timeoutMs: deps.getConfig().pushTimeoutMs });
    async function describeSecret() {
        const ref = deps.getConfig().feishuAppSecretRef;
        try {
            const view = await deps.credentials.describe(ref);
            return { configured: view.configured === true, writable: view.writable !== false, ...(view.masked ? { masked: view.masked } : {}) };
        }
        catch {
            return { configured: false, writable: false };
        }
    }
    async function status() {
        const config = deps.getConfig();
        const state = readFeishuState(deps.pipelineRoot);
        const secret = await describeSecret();
        const mode = state?.mode ?? (String(config.feishuWebhook || '').trim() ? 'webhook' : 'app');
        const configured = mode === 'webhook'
            ? String(config.feishuWebhook || '').trim().length > 0
            : String(config.feishuAppId || '').trim().length > 0 && secret.configured;
        return {
            mode,
            configured,
            verifiedAt: state?.verifiedAt ?? '',
            botName: state?.botName ?? '',
            domain: state?.domain ?? config.feishuDomain ?? 'feishu',
            webhookMasked: maskWebhook(config.feishuWebhook),
            secret: { configured: secret.configured, writable: secret.writable },
        };
    }
    async function connect(input) {
        const config = deps.getConfig();
        const mode = String(input.mode ?? '');
        if (!FEISHU_MODES.includes(mode)) {
            return { ok: false, code: 'invalid_mode', detail: '连接方式必须是 webhook 或 app' };
        }
        const domain = String(input.domain ?? config.feishuDomain ?? 'feishu');
        const domainError = validateDomain(domain);
        if (domainError !== undefined)
            return { ok: false, code: 'invalid_domain', detail: domainError };
        if (mode === 'webhook') {
            const webhook = String(input.webhook ?? config.feishuWebhook ?? '').trim();
            const error = validateWebhook(webhook);
            if (error !== undefined)
                return { ok: false, code: PUSH_VERDICTS.invalidWebhook, detail: error };
            await deps.updateConfig({ feishuWebhook: webhook, feishuDomain: domain });
            const state = { mode, domain, botName: '群机器人', verifiedAt: now().toISOString() };
            writeFeishuState(deps.pipelineRoot, state);
            return { ok: true, code: 'connected', status: await status() };
        }
        const appId = String(input.appId ?? config.feishuAppId ?? '').trim();
        const appIdError = validateAppId(appId);
        if (appIdError !== undefined)
            return { ok: false, code: 'invalid_app_id', detail: appIdError };
        const chatId = String(input.chatId ?? config.feishuHomeChatId ?? '').trim();
        const chatIdError = validateChatId(chatId);
        if (chatIdError !== undefined)
            return { ok: false, code: 'invalid_chat_id', detail: chatIdError };
        const suppliedSecret = String(input.appSecret ?? '');
        let secret = suppliedSecret.trim();
        if (secret.length > 0) {
            const secretError = validateAppSecret(secret);
            if (secretError !== undefined)
                return { ok: false, code: 'invalid_app_secret', detail: secretError };
        }
        else {
            const existing = await resolveSecret(config.feishuAppSecretRef);
            if (existing === undefined || existing.length === 0) {
                return { ok: false, code: PUSH_VERDICTS.notConfigured, detail: 'App Secret 未配置' };
            }
            secret = existing;
        }
        // Verify before persisting: a bad app id/secret must not overwrite a working connection.
        const token = await getTenantToken(appId, secret, { domain, ...httpOptions() });
        if (!token.ok || token.data === undefined) {
            return { ok: false, code: PUSH_VERDICTS.authFailed, detail: token.detail || 'tenant token 校验失败' };
        }
        const bot = await getBotInfo(token.data.token, { domain, ...httpOptions() });
        if (!bot.ok || bot.data === undefined) {
            return { ok: false, code: PUSH_VERDICTS.authFailed, detail: bot.detail || '机器人信息校验失败' };
        }
        if (suppliedSecret.trim().length > 0) {
            try {
                await deps.credentials.set(config.feishuAppSecretRef, secret);
            }
            catch (error) {
                return { ok: false, code: 'secret_write_failed', detail: error instanceof Error ? error.message : String(error) };
            }
        }
        await deps.updateConfig({ feishuAppId: appId, feishuHomeChatId: chatId, feishuDomain: domain });
        writeFeishuState(deps.pipelineRoot, {
            mode,
            appId,
            domain,
            ...(bot.data.name ? { botName: bot.data.name } : {}),
            verifiedAt: now().toISOString(),
        });
        return { ok: true, code: 'connected', status: await status() };
    }
    async function resolveSecret(ref) {
        try {
            const hit = await deps.credentials.resolve(ref);
            return hit && typeof hit.value === 'string' && hit.value.length > 0 ? hit.value : undefined;
        }
        catch {
            return undefined;
        }
    }
    async function test() {
        const config = deps.getConfig();
        const state = readFeishuState(deps.pipelineRoot);
        const mode = state?.mode ?? (config.feishuWebhook ? 'webhook' : 'app');
        const card = buildCard({ title: '数字孪生情报 · 连通性测试', body: '这是一条来自插件配置页的测试消息。收到即表示推送链路可用。' });
        let result;
        if (mode === 'webhook') {
            if (!config.feishuWebhook)
                return { ok: false, code: PUSH_VERDICTS.notConfigured, detail: '未配置飞书 webhook' };
            result = await sendWebhookCard(config.feishuWebhook, card, httpOptions());
        }
        else {
            const appId = state?.appId ?? config.feishuAppId;
            const chatId = config.feishuHomeChatId;
            const secret = await resolveSecret(config.feishuAppSecretRef);
            if (!appId || !chatId || secret === undefined) {
                return { ok: false, code: PUSH_VERDICTS.notConfigured, detail: '应用模式缺少 App ID、chat_id 或密钥' };
            }
            result = await sendAppCard({ appId, appSecret: secret, chatId, card, options: { domain: state?.domain ?? config.feishuDomain, ...httpOptions() } });
        }
        const ok = result.ok;
        if (ok && state !== undefined) {
            writeFeishuState(deps.pipelineRoot, { ...state, verifiedAt: now().toISOString() });
        }
        return { ok, code: verdictCode(result), ...(result.detail ? { detail: result.detail } : {}), ...(ok ? { status: await status() } : {}) };
    }
    async function disconnect() {
        const config = deps.getConfig();
        clearFeishuState(deps.pipelineRoot);
        try {
            await deps.credentials.unset(config.feishuAppSecretRef);
        }
        catch {
            /* an absent secret is already disconnected */
        }
        await deps.updateConfig({ feishuWebhook: '', feishuAppId: '', feishuHomeChatId: '' });
        return { ok: true, status: await status() };
    }
    return { status, connect, test, disconnect };
}
