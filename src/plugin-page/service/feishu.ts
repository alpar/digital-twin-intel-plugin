/**
 * Feishu service handlers: status, connect, test and disconnect.
 *
 * The transport lives in `src/feishu/service.ts`; this module only maps HTTP
 * requests onto it. When the host has no credential provider the page plugin
 * still answers status with a "not configured" view, while the three write
 * routes report 503 so the settings card can explain the missing capability.
 */
import type { FeishuStatus } from '../../feishu/service.js'
import type { PageContext, PageHandlers, PageRequest } from './context.js'

/** The status view rendered when no Feishu service is wired. */
export function unavailableFeishuStatus(): FeishuStatus {
  return {
    mode: 'webhook',
    configured: false,
    verifiedAt: '',
    botName: '',
    domain: 'feishu',
    webhookMasked: '',
    secret: { configured: false, writable: false },
  }
}

function unavailable(request: PageRequest): void {
  request.json(503, { error: 'feishu_unavailable' })
}

export function createFeishuHandlers(ctx: PageContext): PageHandlers {
  const service = ctx.feishuService
  return {
    async 'feishu.status'(request: PageRequest): Promise<void> {
      if (service === undefined) {
        request.json(200, unavailableFeishuStatus())
        return
      }
      request.json(200, await service.status())
    },

    async 'feishu.connect'(request: PageRequest): Promise<void> {
      if (service === undefined) {
        unavailable(request)
        return
      }
      const body = await request.body()
      const result = await service.connect(body)
      if (result.ok) {
        request.json(200, result)
        return
      }
      request.json(400, {
        ...result,
        error: result.code,
        message: result.detail || '飞书连接失败',
      })
    },

    async 'feishu.test'(request: PageRequest): Promise<void> {
      // A configured transport must be provable before a task relies on it.
      if (service === undefined) {
        unavailable(request)
        return
      }
      const result = await service.test()
      if (result.ok) {
        request.json(200, result)
        return
      }
      request.json(400, {
        ...result,
        error: result.code,
        message: result.detail || '飞书测试推送失败',
      })
    },

    async 'feishu.disconnect'(request: PageRequest): Promise<void> {
      if (service === undefined) {
        unavailable(request)
        return
      }
      request.json(200, await service.disconnect())
    },
  }
}
