/**
 * Per-role tool-failure recorder.
 *
 * The run-level listener only sees the run's own Session on some hosts; a
 * subagent's failures never reach it. Because this plugin is composed into each
 * subagent role's own Session context, it observes that role's tool results
 * directly and appends failures to <cwd>/.dsh-run-errors/<sessionId>.jsonl.
 * The run reconciles those files at settle (see session-runner), so a failed
 * subagent leaves evidence even when its events never bubble to the parent.
 */
import { appendFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

export const name = 'dti-run-error-recorder'
export const inject = []

/** Mirror of inferToolFailure: classify a result that the host returned as success. */
export function classifyFailure(text) {
  const body = String(text || '')
  if (body.trim().length === 0) return undefined
  if (/\[exit code: [1-9]\d*\]/.test(body)) return { code: 'COMMAND_FAILED', severity: 'error' }
  if (/SSRF blocked/i.test(body)) return { code: 'SSRF_BLOCKED', severity: 'error' }
  if (/tool call timed out|timed out after \d+/i.test(body)) return { code: 'TOOL_TIMEOUT', severity: 'error' }
  if (/fetch failed|ECONNREFUSED|ENOTFOUND|EAI_AGAIN/i.test(body)) return { code: 'NETWORK_ERROR', severity: 'error' }
  if (/(^|\n)\s*(Error|Traceback|Exception):/.test(body)) return { code: 'tool_error', severity: 'error' }
  if (/No such file or directory|command not found/i.test(body)) return { code: 'PATH_NOT_FOUND', severity: 'warn' }
  if (/Permission denied|not permitted/i.test(body)) return { code: 'PERMISSION_DENIED', severity: 'error' }
  if (/HTTP:?\s*[45]\d\d/.test(body)) return { code: 'HTTP_ERROR', severity: 'warn' }
  return undefined
}

function textOf(message) {
  const content = message && message.content
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  return content.filter(b => b && b.type === 'text').map(b => String(b.text || '')).join('')
}

/**
 * Keep a bounded head+tail of a long tool result. The parent side compacts to a
 * causal digest; this cap only stops a megabyte bash dump from landing on disk,
 * while preserving the tail where a crash prints its cause.
 */
const RECORD_TEXT_LIMIT = 12000
const RECORD_TEXT_HEAD = 4000
function boundedText(text) {
  const value = String(text || '')
  if (value.length <= RECORD_TEXT_LIMIT) return value
  const tail = RECORD_TEXT_LIMIT - RECORD_TEXT_HEAD - 40
  const omitted = value.length - RECORD_TEXT_HEAD - tail
  return value.slice(0, RECORD_TEXT_HEAD) + '\n…（已省略 ' + omitted + ' 字符）…\n' + value.slice(-tail)
}

/** Turn one session event into a failure record, or undefined when it is clean. */
export function failureFromEvent(event) {
  if (!event || event.type !== 'tool/result') return undefined
  const data = event.data || {}
  const message = data.message || {}
  const text = boundedText(textOf(message))
  const flagged = message.isError === true
  const inferred = flagged ? undefined : classifyFailure(text)
  if (!flagged && inferred === undefined) return undefined
  const errorInfo = data.error || {}
  const callId = String(message.toolCallId || '')
  const reason = String(errorInfo.reason || errorInfo.message || '').trim()
  const body = [text.trim(), reason && !text.includes(reason) ? reason : ''].filter(Boolean).join(' — ')
  return {
    phase: 'tool',
    severity: inferred ? inferred.severity : 'error',
    code: String(errorInfo.code || errorInfo.name || (inferred && inferred.code) || 'tool_error'),
    message: body || '工具调用失败。',
    ...(callId ? { callId } : {}),
  }
}

export function apply(ctx) {
  if (!ctx || typeof ctx.on !== 'function') return
  const handle = (session, event) => {
    const failure = failureFromEvent(event)
    if (!failure) return
    const id = String((session && session.id) || 'unknown')
    try {
      const line = JSON.stringify({ at: new Date().toISOString(), ...failure }) + '\n'
      const base = join(process.cwd(), '.dsh-run-errors')
      mkdirSync(base, { recursive: true })
      appendFileSync(join(base, id + '.jsonl'), line)
    } catch { /* recording must never break the role */ }
  }
  const stop = ctx.on('session/event', handle)
  if (typeof ctx.effect === 'function') {
    ctx.effect(() => () => { try { if (typeof stop === 'function') stop() } catch { /* ignore */ } }, 'dti-run-error-recorder')
  }
}
