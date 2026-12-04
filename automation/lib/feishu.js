/**
 * Feishu (Lark) webhook delivery.
 *
 * Credentials live in the plugin config, not in a task: one workspace has one
 * bot. A task only carries a boolean, so turning push on or off never copies a
 * secret into a task record.
 *
 * The webhook is called from the host process; nothing here writes to disk.
 */

/** Feishu's webhook rejects bodies over 20 KB, so long reports are truncated. */
const MAX_TEXT = 12000

/** Build the interactive-card payload Feishu expects for a text digest. */
export function buildCard({ title, body, date, url }) {
  const text = String(body || '').slice(0, MAX_TEXT)
  const elements = [{ tag: 'div', text: { tag: 'lark_md', content: text } }]
  if (url) {
    elements.push({
      tag: 'action',
      actions: [{
        tag: 'button',
        text: { tag: 'plain_text', content: '查看完整报告' },
        url: String(url),
        type: 'primary',
      }],
    })
  }
  return {
    msg_type: 'interactive',
    card: {
      config: { wide_screen_mode: true },
      header: {
        title: { tag: 'plain_text', content: String(title || '数字孪生情报') },
        template: 'blue',
      },
      elements,
    },
  }
}

/**
 * Deliver one message. Returns a verdict instead of throwing so the caller can
 * record a failed push on the run without losing the run itself.
 */
export async function send(webhook, payload, options = {}) {
  // S8: the settings card is the authority. An explicit config object can turn
  // delivery off (or drop the feishu channel) without touching the webhook.
  const config = options && typeof options.config === 'object' && options.config !== null ? options.config : {}
  if (config.pushEnabled === false) return { ok: false, code: 'push_disabled', detail: '推送已关闭' }
  const channels = Array.isArray(config.pushChannels) ? config.pushChannels.map(String) : ['feishu']
  if (!channels.includes('feishu')) return { ok: false, code: 'channel_disabled', detail: '飞书通道未启用' }
  const url = String(webhook || '').trim()
  if (!url) return { ok: false, code: 'not_configured', detail: '未配置飞书 webhook' }
  if (!/^https:\/\/open\.(feishu\.cn|larksuite\.com)\/open-apis\/bot\/v2\/hook\//.test(url)) {
    // Refuse anything else: this string is a credential target, and a typo must
    // not leak the payload to an unrelated host.
    return { ok: false, code: 'invalid_webhook', detail: 'webhook 必须是飞书机器人地址' }
  }
  const fetchImpl = options.fetch || globalThis.fetch
  if (typeof fetchImpl !== 'function') return { ok: false, code: 'no_fetch', detail: '当前环境无 fetch' }
  try {
    const response = await fetchImpl(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    })
    let body = {}
    try { body = await response.json() } catch {}
    // Feishu answers 200 with a non-zero code on logical failures.
    const code = Number(body.code ?? body.StatusCode ?? 0)
    if (!response.ok || code !== 0) {
      return { ok: false, code: 'rejected', detail: String(body.msg || body.StatusMessage || ('HTTP ' + response.status)) }
    }
    return { ok: true, code: 'sent' }
  } catch (error) {
    return { ok: false, code: 'network', detail: error instanceof Error ? error.message : String(error) }
  }
}
