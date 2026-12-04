/**
 * E0 S0 runtime probe plugin (temporary, S0-only).
 *
 * Booted inside a disposable dsh host (CLI 0.2.2-rc.1, temporary DSH_HOME
 * under this repo's gitignored .tmp/). At apply(ctx) time it records:
 *   - the runtime surface of ctx.subagents (walks the prototype chain and
 *     prints `key: typeof` members, so `startActivation: function` shows up
 *     as a literal line in the probe output);
 *   - the real result of ctx.schedule.list({}) including scheduleItemKeys;
 *   - whether a temporary plugin tool (dti_probe_subagents) can register
 *     (plan D8 / Q4: temporary tool registration check).
 *
 * The dump file path comes from $E0_PROBE_OUT. Everything is written
 * defensively: the probe must never break the host boot.
 */
import { mkdirSync, renameSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

export const name = 'e0-probe-plugin'
export const inject = ['subagents', 'schedule', 'tools']

const withTimeout = (promise, ms, label) => Promise.race([
  promise,
  new Promise((resolve) => setTimeout(() => resolve({ __timeout: label }), ms)),
])

/** Enumerate `key: typeof` across the prototype chain without invoking accessors. */
function surfaceOf(target) {
  const members = {}
  const seen = new Set()
  let layer = target
  while (layer && layer !== Object.prototype) {
    for (const key of Reflect.ownKeys(layer)) {
      const keyName = String(key)
      if (keyName === 'constructor' || seen.has(keyName)) continue
      seen.add(keyName)
      let descriptor
      try { descriptor = Reflect.getOwnPropertyDescriptor(layer, key) } catch { continue }
      if (!descriptor) continue
      if (descriptor.get !== undefined || descriptor.set !== undefined) {
        members[keyName] = 'accessor'
        continue
      }
      try { members[keyName] = typeof target[key] } catch { members[keyName] = 'throws' }
    }
    layer = Object.getPrototypeOf(layer)
  }
  return members
}

/** Scalar-only projection of one schedule item (long strings truncated). */
function sampleScalars(item) {
  const out = {}
  for (const [key, value] of Object.entries(item)) {
    if (typeof value === 'string') {
      out[key] = value.length > 120 ? value.slice(0, 120) + '…(' + value.length + ' chars)' : value
    } else if (typeof value === 'number' || typeof value === 'boolean' || value === null) {
      out[key] = value
    } else if (Array.isArray(value)) {
      out[key] = '[array:' + value.length + ']'
    } else {
      out[key] = '{object}'
    }
  }
  return out
}

export function apply(ctx) {
  const outPath = process.env.E0_PROBE_OUT
  const result = {
    probe: 'e0-s0',
    plugin: name,
    at: new Date().toISOString(),
    pid: process.pid,
    node: process.version,
    platform: process.platform,
  }

  const write = () => {
    if (!outPath) return
    try {
      mkdirSync(dirname(outPath), { recursive: true })
      const tmp = outPath + '.tmp'
      writeFileSync(tmp, JSON.stringify(result, null, 2))
      renameSync(tmp, outPath)
    } catch (error) {
      try { ctx.logger && ctx.logger.warn && ctx.logger.warn('e0-probe: dump write failed: ' + String(error)) } catch {}
    }
  }

  // Synchronous first pass: service surfaces, dumped before anything async so
  // even a hang in schedule.list still leaves the subagents evidence on disk.
  result.subagents = {
    typeof: typeof ctx.subagents,
    members: surfaceOf(ctx.subagents),
  }
  result.scheduleService = {
    typeof: typeof ctx.schedule,
    members: surfaceOf(ctx.schedule),
  }
  write()

  // Temporary tool registration (plan D8 / Q4).
  result.tempTool = { attempted: true, registered: undefined }

  Promise.all([
    (async () => {
      try {
        const list = await withTimeout(ctx.schedule.list({}), 10000, 'schedule.list')
        if (list && list.__timeout) {
          result.scheduleList = { ok: false, error: 'timeout after 10s' }
          return
        }
        const items = Array.isArray(list && list.items) ? list.items : []
        const keys = new Set()
        for (const item of items) for (const key of Object.keys(item)) keys.add(key)
        result.scheduleList = {
          ok: true,
          total: list && list.total,
          shown: list && list.shown,
          limit: list && list.limit,
          offset: list && list.offset,
          itemCount: items.length,
          scheduleItemKeys: [...keys].sort(),
          hasNextFireAt: keys.has('nextFireAt'),
          firstItemScalars: items.length ? sampleScalars(items[0]) : null,
          // Full items kept as evidence; the dump stays inside gitignored .tmp/.
          items: items.map((item) => sampleScalars(item)),
        }
      } catch (error) {
        result.scheduleList = { ok: false, error: String((error && error.stack) || error) }
      }
    })(),
    (async () => {
      try {
        // dsh-tools wants plain JSON-schema records for `parameters` (the same
        // shape DTI's own tools use); schemastery is only for plugin Config.
        const tools = await import('@deepseek-ai/dsh-tools')
        const render = (_args, value) => [{ type: 'text', text: JSON.stringify(value, null, 2) }]
        const tool = tools.defineTool({
          name: 'dti_probe_subagents',
          description: 'E0 S0 temporary probe: dump ctx.subagents surface and ctx.schedule.list item keys (S0-only; removed after E0).',
          parameters: {},
          output: {
            render,
            schema: { type: 'object', additionalProperties: true, properties: {} },
          },
          async execute() {
            return {
              subagents: result.subagents,
              scheduleList: result.scheduleList
                ? {
                    ok: result.scheduleList.ok,
                    total: result.scheduleList.total,
                    itemCount: result.scheduleList.itemCount,
                    scheduleItemKeys: result.scheduleList.scheduleItemKeys,
                    hasNextFireAt: result.scheduleList.hasNextFireAt,
                  }
                : null,
              at: new Date().toISOString(),
            }
          },
        })
        ctx.tools.register(tool)
        result.tempTool.registered = true
      } catch (error) {
        result.tempTool.registered = false
        result.tempTool.error = String((error && error.stack) || error)
      }
    })(),
  ]).then(() => { write() }).catch(() => { write() })
}
