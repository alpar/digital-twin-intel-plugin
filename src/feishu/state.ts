/**
 * Feishu connection state file.
 *
 * Only non-secret connection facts live here: mode, app id, domain, bot name
 * and the last verification timestamp. The app secret never touches this file;
 * it lives in the DSH credential provider. The file is written with mode 0600
 * so another local user cannot read even the app id.
 */
import { chmodSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import type { FeishuDomain, FeishuMode } from '../plugin-page/contract.js'

export interface FeishuConnectionState {
  mode: FeishuMode
  appId?: string
  domain: FeishuDomain
  botName?: string
  verifiedAt?: string
}

export function feishuStatePath(pipelineRoot: string): string {
  return join(pipelineRoot, 'state', 'feishu.json')
}

function isMode(value: unknown): value is FeishuMode {
  return value === 'webhook' || value === 'app'
}

function isDomain(value: unknown): value is FeishuDomain {
  return value === 'feishu' || value === 'lark'
}

/** Read the connection state; a missing or malformed file reads as "not connected". */
export function readFeishuState(pipelineRoot: string): FeishuConnectionState | undefined {
  const file = feishuStatePath(pipelineRoot)
  if (!existsSync(file)) return undefined
  try {
    const parsed = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown>
    if (!isMode(parsed.mode)) return undefined
    return {
      mode: parsed.mode,
      ...(typeof parsed.appId === 'string' && parsed.appId.length > 0 ? { appId: parsed.appId } : {}),
      domain: isDomain(parsed.domain) ? parsed.domain : 'feishu',
      ...(typeof parsed.botName === 'string' && parsed.botName.length > 0 ? { botName: parsed.botName } : {}),
      ...(typeof parsed.verifiedAt === 'string' && parsed.verifiedAt.length > 0 ? { verifiedAt: parsed.verifiedAt } : {}),
    }
  } catch {
    return undefined
  }
}

/** Write state atomically-enough for a single-writer settings page; mode 0600. */
export function writeFeishuState(pipelineRoot: string, state: FeishuConnectionState): string {
  const file = feishuStatePath(pipelineRoot)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, JSON.stringify(state, null, 2) + '\n', { encoding: 'utf8', mode: 0o600 })
  try {
    chmodSync(file, 0o600)
  } catch {
    /* best effort on filesystems without POSIX modes */
  }
  return file
}

/** Remove the state file. Returns whether a file was actually removed. */
export function clearFeishuState(pipelineRoot: string): boolean {
  const file = feishuStatePath(pipelineRoot)
  if (!existsSync(file)) return false
  rmSync(file, { force: true })
  return true
}
