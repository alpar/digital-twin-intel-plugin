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

/**
 * One card bullet. The fields mirror the report digest, so the card shows the
 * same hierarchy the HTML page does instead of a flat list of titles.
 */
export interface CardItem {
  [key: string]: unknown
  title?: unknown
  source?: unknown
  /** One-line impact: why the item matters. */
  impact?: unknown
  /** Caveat or scope note. */
  note?: unknown
  /** Event date shown next to the source. */
  date?: unknown
  /** Evidence grade: 一手 / 二手 / 聚合 / 转述. */
  grade?: unknown
}

/** Input accepted by `buildCard`; every field is normalized below. */
export interface CardInput {
  [key: string]: unknown
  status?: unknown
  summary?: unknown
  body?: unknown
  items?: unknown
  subtitle?: unknown
  date?: unknown
  url?: unknown
  title?: unknown
  atAll?: unknown
}

/** The interactive card payload Feishu accepts. */
export interface FeishuCard {
  msg_type: 'interactive'
  card: {
    config: { wide_screen_mode: boolean }
    header: {
      title: { tag: 'plain_text'; content: string }
      template: string
    }
    elements: Array<Record<string, unknown>>
  }
}

/** Push settings consumed from the plugin config snapshot. */
export interface PushConfig {
  [key: string]: unknown
  pushEnabled?: unknown
  pushChannels?: unknown
  pushTimeoutMs?: unknown
  pushRetryCount?: unknown
  quietHoursStart?: unknown
  quietHoursEnd?: unknown
}

/** Options for `send`; `config` is the settings card snapshot. */
export interface SendOptions {
  config?: unknown
  now?: unknown
  fetch?: unknown
}

/** Delivery verdict; a failed push never throws. */
export interface SendVerdict {
  ok: boolean
  code: string
  detail?: string
}

/** Minimal fetch surface, so tests can inject a plain function. */
type FetchLike = (
  url: string,
  init: {
    method: string
    headers: Record<string, string>
    body: string
    signal?: AbortSignal
  },
) => Promise<{
  ok: boolean
  status: number
  json(): Promise<unknown>
}>

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

/** Build an interactive card with clear hierarchy: summary, top items, meta. */
export function buildCard(input: CardInput = {}): FeishuCard {
  const o: CardInput = isRecord(input) ? input : {}
  const elements: Array<Record<string, unknown>> = []
  const color = o.status === 'failed' ? 'red' : o.status === 'succeeded' ? 'green' : 'blue'
  if (o.summary) {
    elements.push({ tag: 'div', text: { tag: 'lark_md', content: '**核心结论**\n' + String(o.summary) } })
  } else if (o.body) {
    elements.push({ tag: 'div', text: { tag: 'lark_md', content: String(o.body).slice(0, MAX_TEXT) } })
  }
  if (Array.isArray(o.items) && o.items.length > 0) {
    if (o.summary) elements.push({ tag: 'hr' })
    // Same weight order as the HTML renderer: title, then impact, then the
    // citation line. A card that only lists titles loses the reason to read it.
    const blocks = o.items.slice(0, 5).map((it, i) => {
      const item: CardItem = isRecord(it) ? it : {}
      const name = String(item.title || '').trim()
      const impact = String(item.impact || '').trim()
      const source = String(item.source || '').trim()
      const date = String(item.date || '').trim()
      const grade = String(item.grade || '').trim()
      const cite = [source, date, grade].filter(Boolean).join(' · ')
      const lines = [(i + 1) + '. **' + name + '**']
      if (impact) lines.push('　' + impact)
      if (cite) lines.push('　— ' + cite)
      return lines.join('\n')
    })
    elements.push({ tag: 'div', text: { tag: 'lark_md', content: '**要点**\n' + blocks.join('\n') } })
    // A note that belongs to an item, not to the whole report: fold it into a
    // single subdued line so it never competes with the titles.
    const notes = o.items.slice(0, 5)
      .map(it => String((isRecord(it) ? (it as CardItem).note : '') || '').trim())
      .filter(Boolean)
    if (notes.length > 0) {
      elements.push({ tag: 'note', elements: [{ tag: 'plain_text', content: '旁注：' + notes.slice(0, 3).join('；') }] })
    }
  }
  const meta = o.subtitle || o.date
  if (meta) elements.push({ tag: 'note', elements: [{ tag: 'plain_text', content: String(meta) }] })
  if (o.atAll === true) {
    elements.push({ tag: 'div', text: { tag: 'lark_md', content: '<at id=all></at>' } })
  }
  if (o.url) {
    elements.push({
      tag: 'action',
      actions: [{
        tag: 'button',
        text: { tag: 'plain_text', content: '查看完整报告' },
        url: String(o.url),
        type: 'primary',
      }],
    })
  }
  return {
    msg_type: 'interactive',
    card: {
      config: { wide_screen_mode: true },
      header: {
        title: { tag: 'plain_text', content: String(o.title || '数字孪生情报') },
        template: color,
      },
      elements,
    },
  }
}

/** Parse HH:mm into minutes; malformed values disable quiet-hours handling. */
function minutesOf(value: unknown): number | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(value || ''))
  return match ? Number(match[1]) * 60 + Number(match[2]) : null
}

/** True when `now` falls inside the configured quiet-hours window. */
function inQuietHours(config: PushConfig, now: Date): boolean {
  const start = minutesOf(config.quietHoursStart)
  const end = minutesOf(config.quietHoursEnd)
  if (start === null || end === null || start === end) return false
  const current = now.getHours() * 60 + now.getMinutes()
  return start < end ? current >= start && current < end : current >= start || current < end
}

/**
 * Deliver one message. Returns a verdict instead of throwing so the caller can
 * record a failed push on the run without losing the run itself.
 */
export async function send(webhook: unknown, payload: unknown, options: SendOptions = {}): Promise<SendVerdict> {
  // S8: the settings card is the authority. An explicit config object can turn
  // delivery off (or drop the feishu channel) without touching the webhook.
  const config: PushConfig = isRecord(options.config) ? options.config : {}
  if (config.pushEnabled === false) return { ok: false, code: 'push_disabled', detail: '推送已关闭' }
  const channels = Array.isArray(config.pushChannels) ? config.pushChannels.map(String) : ['feishu']
  if (!channels.includes('feishu')) return { ok: false, code: 'channel_disabled', detail: '飞书通道未启用' }
  if (inQuietHours(config, options.now instanceof Date ? options.now : new Date())) {
    return { ok: false, code: 'quiet_hours', detail: '当前处于安静时段' }
  }
  const url = String(webhook || '').trim()
  if (!url) return { ok: false, code: 'not_configured', detail: '未配置飞书 webhook' }
  if (!/^https:\/\/open\.(feishu\.cn|larksuite\.com)\/open-apis\/bot\/v2\/hook\//.test(url)) {
    // Refuse anything else: this string is a credential target, and a typo must
    // not leak the payload to an unrelated host.
    return { ok: false, code: 'invalid_webhook', detail: 'webhook 必须是飞书机器人地址' }
  }
  const fetchImpl = (options.fetch || globalThis.fetch) as unknown
  if (typeof fetchImpl !== 'function') return { ok: false, code: 'network', detail: '当前环境无 fetch' }
  const timeoutMs = Number.isFinite(Number(config.pushTimeoutMs)) && Number(config.pushTimeoutMs) > 0
    ? Math.min(30000, Math.max(1000, Number(config.pushTimeoutMs)))
    : 10000
  const retries = Number.isFinite(Number(config.pushRetryCount)) && Number(config.pushRetryCount) >= 0
    ? Math.min(3, Math.max(0, Math.trunc(Number(config.pushRetryCount))))
    : 2
  let last: SendVerdict = { ok: false, code: 'network', detail: 'push failed' }
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null
    try {
      const response = await (fetchImpl as FetchLike)(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
        ...(controller ? { signal: controller.signal } : {}),
      })
      let body: unknown = {}
      try { body = await response.json() } catch {}
      const payloadBody = body as Record<string, unknown>
      // Feishu answers 200 with a non-zero code on logical failures.
      const code = Number(payloadBody.code ?? payloadBody.StatusCode ?? 0)
      if (response.ok && code === 0) return { ok: true, code: 'sent' }
      last = { ok: false, code: 'rejected', detail: String(payloadBody.msg || payloadBody.StatusMessage || ('HTTP ' + response.status)) }
    } catch (error) {
      const aborted = isRecord(error) && error.name === 'AbortError'
      last = {
        ok: false,
        code: aborted ? 'timeout' : 'network',
        detail: error instanceof Error ? error.message : String(error),
      }
    } finally {
      if (timer !== null) clearTimeout(timer)
    }
  }
  return last
}
