/**
 * DTI task service: the orchestration layer between the sidecar model and the
 * host `schedule` service (CapGen `service.js` parity, minus its business DAG).
 *
 * Responsibilities:
 *   - CRUD: create / patch / copy / enable / activate / pause / hibernate / delete
 *   - carrier sync: every model change is reflected into the host schedule entry
 *   - prompt assembly: the stored prompt is always the layered runtime contract
 *   - serialize: all writes run through the store's single chain
 *
 * The host schedule owns the trigger timer and execution; DTI owns the richer
 * task definition. `list()` joins both by carrier id.
 */
import { buildRunPrompt } from './prompt-builder.js'
import { DtiError } from './errors.js'
import {
  CATEGORIES, STATES, LIMIT_DEFAULTS, NOTIFICATION_DEFAULTS,
  defaultCustomConfig, normalizeTrigger, timingOf, validateWire,
  resolveTask, buildStoredPatch, copyAsMine,
} from './task-model.js'

export const TASK_PREFIX = '[DTI] '

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

/** Strip the DTI prefix for display, without mutating the carrier title. */
export function displayTitle(carrier) {
  const raw = String(carrier?.title ?? '')
  return raw.startsWith(TASK_PREFIX) ? raw.slice(TASK_PREFIX.length) : raw
}

export function createTaskService(options) {
  const store = options?.store
  const schedule = options?.schedule
  const definitions = options?.definitions instanceof Map ? options.definitions : new Map()
  const now = typeof options?.now === 'function' ? options.now : () => Date.now()
  const settings = isRecord(options?.settings) ? options.settings : {}
  const profileName = String(options?.profileName ?? 'desktop')
  const errors = options?.errors ?? {}

  function fail(code, message) {
    throw new DtiError(code, message)
  }

  function definitionFor(id) {
    return definitions.get(String(id))
  }

  /** Compose the layered prompt from a resolved task; one builder, every surface. */
  function promptFor(resolved, runId) {
    return buildRunPrompt({
      id: resolved.id,
      title: TASK_PREFIX + resolved.title,
      description: resolved.description,
      instruction: resolved.instruction,
      category: resolved.category,
      runId: runId || resolved.id,
      occurrence: runId || resolved.id,
      trigger: 'scheduled',
      profileName,
      now: now(),
      timeZone: resolved.trigger.timeZone,
      timeoutMinutes: (resolved.effectiveLimits ?? LIMIT_DEFAULTS).runTimeoutMinutes,
      idleMinutes: (resolved.effectiveLimits ?? LIMIT_DEFAULTS).idleTimeoutMinutes,
    })
  }

  /** List the host carriers that belong to DTI. */
  async function carriers() {
    if (!schedule || typeof schedule.list !== 'function') return []
    const page = await schedule.list({})
    return (Array.isArray(page?.items) ? page.items : []).filter(item =>
      String(item?.title ?? '').startsWith(TASK_PREFIX))
  }

  /** Join each carrier with its sidecar row into a resolved task. */
  async function list() {
    const [rows, hosts] = await Promise.all([store.list(), carriers()])
    const byCarrier = new Map()
    for (const row of rows) if (row.carrierId) byCarrier.set(String(row.carrierId), row)
    const out = []
    for (const carrier of hosts) {
      const row = byCarrier.get(String(carrier.id))
      if (row === undefined) continue // legacy/unmanaged carrier, hidden from DTI model
      const resolved = store.resolvedFor(row, definitionFor(row.sourceBuiltinId), settings)
      out.push({
        ...resolved,
        carrierId: String(carrier.id),
        carrierStatus: String(carrier.status ?? 'paused'),
        carrier: {
          id: String(carrier.id),
          trigger: carrier.trigger,
          time: carrier.time,
          timeZone: carrier.timeZone,
          weekdays: carrier.weekdays,
          nextRunAt: carrier.nextRunAt,
          lastDelivery: carrier.lastDelivery,
          updatedAt: carrier.updatedAt,
        },
      })
    }
    return out
  }

  async function get(id) {
    const rows = await list()
    return rows.find(t => t.id === String(id) || t.carrierId === String(id))
  }

  /** Create a task + its host carrier. `wire` is the user-editable wire shape. */
  async function create(wire) {
    const issues = validateWire(wire)
    if (Object.keys(issues).length > 0) fail('INVALID_INPUT', JSON.stringify(issues))
    const cfg = {
      ...defaultCustomConfig(settings),
      ...clone(wire),
      origin: 'custom',
      state: 'active',
    }
    cfg.trigger = normalizeTrigger(cfg.trigger)
    const id = `dti_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
    const resolved = resolveTask({ id, origin: 'custom', state: 'active', custom: cfg }, null, settings)
    const carrier = await createCarrier(resolved, id)
    const stored = await store.put({
      id, origin: 'custom', state: 'active', category: cfg.category,
      custom: cfg, carrierId: String(carrier.id),
    })
    return store.resolvedFor(stored, null, settings)
  }

  async function createCarrier(resolved, id) {
    if (!schedule || typeof schedule.create !== 'function') fail('UPSTREAM', 'schedule service unavailable')
    return schedule.create({
      title: TASK_PREFIX + resolved.title,
      prompt: promptFor(resolved, id),
      timing: timingOf(resolved.trigger),
      target: { kind: 'new', create: { cwd: options.defaultCwd ?? process.cwd(), agentPreset: 'digital-twin-intel' } },
    })
  }

  /** Enable a builtin template: dormant -> active, no new custom record. */
  async function enableTemplate(builtinId) {
    const definition = definitionFor(builtinId)
    if (definition === undefined) fail('NOT_FOUND', 'template not found: ' + builtinId)
    const existing = (await store.list()).find(row => row.sourceBuiltinId === builtinId && row.origin === 'builtin')
    if (existing !== undefined) {
      await setCarrierStatus(existing, 'active')
      return store.resolvedFor(await store.patch(existing.id, row => ({ ...row, state: 'active' })), definition, settings)
    }
    const id = `dti_builtin_${builtinId}`
    const resolved = resolveTask({
      id, origin: 'builtin', sourceBuiltinId: builtinId, state: 'active',
    }, definition, settings)
    const carrier = await createCarrier(resolved, id)
    const stored = await store.put({
      id, origin: 'builtin', sourceBuiltinId: builtinId, state: 'active',
      category: resolved.category, overrides: {}, carrierId: String(carrier.id),
    })
    return store.resolvedFor(stored, definition, settings)
  }

  /** Copy a builtin into an editable custom task (paused, suffixed title). */
  async function copy(id) {
    const row = await store.get(String(id))
    if (row === undefined) fail('NOT_FOUND', 'task not found: ' + id)
    const resolved = store.resolvedFor(row, definitionFor(row.sourceBuiltinId), settings)
    if (resolved.origin !== 'builtin') fail('INVALID_ORIGIN', 'only builtin tasks can be copied')
    const newId = `dti_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
    const copyModel = copyAsMine(resolved, newId)
    const carrier = await createCarrier(resolveTask(copyModel, null, settings), newId)
    copyModel.carrierId = String(carrier.id)
    copyModel.category = resolved.category
    const stored = await store.put(copyModel)
    return store.resolvedFor(stored, null, settings)
  }

  /** Patch a task: validate wire, write sidecar patch, rebuild carrier prompt. */
  async function patch(id, wire) {
    const row = await store.get(String(id))
    if (row === undefined) fail('NOT_FOUND', 'task not found: ' + id)
    const resolved = store.resolvedFor(row, definitionFor(row.sourceBuiltinId), settings)
    const merged = { ...resolved, ...wire }
    const issues = validateWire(merged)
    if (Object.keys(issues).length > 0) fail('INVALID_INPUT', JSON.stringify(issues))
    const patchBlock = buildStoredPatch(wire, resolved.origin, settings)
    const nextRow = await store.patch(String(id), current => {
      const out = { ...current }
      if (patchBlock.overrides) out.overrides = { ...(current.overrides ?? {}), ...patchBlock.overrides }
      if (patchBlock.custom) out.custom = { ...(current.custom ?? {}), ...patchBlock.custom }
      if (wire.category !== undefined) out.category = wire.category
      return out
    })
    const nextResolved = store.resolvedFor(nextRow, definitionFor(nextRow.sourceBuiltinId), settings)
    if (row.carrierId) {
      await updateCarrier(String(row.carrierId), {
        title: TASK_PREFIX + nextResolved.title,
        prompt: promptFor(nextResolved, nextResolved.id),
        timing: timingOf(nextResolved.trigger),
      })
    }
    return nextResolved
  }

  async function setCarrierStatus(row, status) {
    if (!row?.carrierId || !schedule || typeof schedule.edit !== 'function') return
    await schedule.edit({ id: String(row.carrierId), action: 'update', patch: { active: status === 'active' } })
  }

  async function updateCarrier(carrierId, patch) {
    if (!schedule || typeof schedule.edit !== 'function') return
    await schedule.edit({ id: String(carrierId), action: 'update', patch })
  }

  async function setState(id, state) {
    if (!STATES.includes(state)) fail('INVALID_INPUT', 'unknown state: ' + state)
    const row = await store.get(String(id))
    if (row === undefined) fail('NOT_FOUND', 'task not found: ' + id)
    await setCarrierStatus(row, state === 'active' ? 'active' : 'paused')
    const next = await store.patch(String(id), current => ({ ...current, state }))
    return store.resolvedFor(next, definitionFor(next.sourceBuiltinId), settings)
  }

  async function hibernate(id) {
    const row = await store.get(String(id))
    if (row === undefined) fail('NOT_FOUND', 'task not found: ' + id)
    const resolved = store.resolvedFor(row, definitionFor(row.sourceBuiltinId), settings)
    if (resolved.origin !== 'builtin') fail('INVALID_ORIGIN', 'only builtin tasks can hibernate')
    await setCarrierStatus(row, 'paused')
    const next = await store.patch(String(id), current => ({ ...current, state: 'dormant', overrides: {} }))
    return store.resolvedFor(next, definitionFor(next.sourceBuiltinId), settings)
  }

  async function remove(id) {
    const row = await store.get(String(id))
    if (row === undefined) fail('NOT_FOUND', 'task not found: ' + id)
    const resolved = store.resolvedFor(row, definitionFor(row.sourceBuiltinId), settings)
    if (resolved.origin === 'builtin') fail('INVALID_ORIGIN', 'builtin tasks cannot be deleted; hibernate instead')
    if (row.carrierId && schedule && typeof schedule.edit === 'function') {
      await schedule.edit({ id: String(row.carrierId), action: 'delete' })
    }
    await store.remove(String(id))
    return true
  }

  async function run(id) {
    const task = await get(id)
    if (task === undefined) fail('NOT_FOUND', 'task not found: ' + id)
    if (!schedule || typeof schedule.run !== 'function') fail('UPSTREAM', 'schedule run unavailable')
    return schedule.run({ id: task.carrierId })
  }

  return {
    list, get, create, enableTemplate, copy, patch, setState, hibernate, remove, run,
    promptFor, carrierPrefix: TASK_PREFIX,
  }
}
