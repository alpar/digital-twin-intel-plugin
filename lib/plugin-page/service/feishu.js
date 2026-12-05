/** The status view rendered when no Feishu service is wired. */
export function unavailableFeishuStatus() {
    return {
        mode: 'webhook',
        configured: false,
        verifiedAt: '',
        botName: '',
        domain: 'feishu',
        webhookMasked: '',
        secret: { configured: false, writable: false },
    };
}
function unavailable(request) {
    request.json(503, { error: 'feishu_unavailable' });
}
export function createFeishuHandlers(ctx) {
    const service = ctx.feishuService;
    return {
        async 'feishu.status'(request) {
            if (service === undefined) {
                request.json(200, unavailableFeishuStatus());
                return;
            }
            request.json(200, await service.status());
        },
        async 'feishu.connect'(request) {
            if (service === undefined) {
                unavailable(request);
                return;
            }
            const body = await request.body();
            const result = await service.connect(body);
            if (result.ok) {
                request.json(200, result);
                return;
            }
            request.json(400, {
                ...result,
                error: result.code,
                message: result.detail || '飞书连接失败',
            });
        },
        async 'feishu.test'(request) {
            // A configured transport must be provable before a task relies on it.
            if (service === undefined) {
                unavailable(request);
                return;
            }
            const result = await service.test();
            if (result.ok) {
                request.json(200, result);
                return;
            }
            request.json(400, {
                ...result,
                error: result.code,
                message: result.detail || '飞书测试推送失败',
            });
        },
        async 'feishu.disconnect'(request) {
            if (service === undefined) {
                unavailable(request);
                return;
            }
            request.json(200, await service.disconnect());
        },
    };
}
