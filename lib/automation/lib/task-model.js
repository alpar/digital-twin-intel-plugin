/**
 * DTI task model. Pure functions, no DSH imports.
 *
 * Structure follows CapGen's three-layer schema idea (wire / stored / resolved),
 * adapted to DTI's reality: the host `schedule` service owns the trigger and
 * execution carrier, while DTI keeps the richer task metadata in a sidecar.
 *
 * A stored task therefore splits in two:
 *   - carrier  : host schedule entry (id/title/prompt/timing/target/status)
 *   - metadata : DTI sidecar record (origin/state/category/limits/overrides...)
 * `resolveTask` merges them into the single shape the page and prompt builder use.
 */
/** DTI task classes. These select the generic output guidance in prompt-builder. */
export const CATEGORIES = ['daily', 'market', 'weekly', 'monthly', 'research', 'monitor', 'review'];
export const DEFAULT_CATEGORY = 'research';
export const ORIGINS = ['builtin', 'custom'];
export const STATES = ['dormant', 'active', 'paused'];
/** Wire limits bounds (CapGen parity). */
export const LIMIT_BOUNDS = {
    runTimeoutMinutes: [5, 120],
    idleTimeoutMinutes: [1, 30],
    maxSteps: [100, 2000],
    maxToolCalls: [100, 5000],
};
/** Code defaults; a task whose limits equal these does not persist them. */
export const LIMIT_DEFAULTS = {
    runTimeoutMinutes: 60,
    idleTimeoutMinutes: 5,
    maxSteps: 300,
    maxToolCalls: 1200,
};
// `feishu` is a switch, not a target: the webhook comes from plugin config so a
// task record never holds the credential.
export const NOTIFICATION_DEFAULTS = { inApp: true, onFailure: true, onSuccess: false, feishu: false };
export const TITLE_MAX = 120;
export const DESCRIPTION_MAX = 500;
export const INSTRUCTION_MAX = 12000;
function isRecord(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}
function clone(value) {
    return JSON.parse(JSON.stringify(value));
}
export function clamp(value, min, max, fallback) {
    const n = Number(value);
    if (!Number.isFinite(n))
        return fallback;
    return Math.min(max, Math.max(min, Math.trunc(n)));
}
/** Normalize a wire limits block. Null/empty means "inherit" (undefined). */
export function normalizeLimits(input, settings = {}) {
    const base = { ...LIMIT_DEFAULTS };
    // Settings card can shift defaults; a task following the card omits limits.
    for (const key of Object.keys(LIMIT_DEFAULTS)) {
        if (settings[key] !== undefined) {
            const [min, max] = LIMIT_BOUNDS[key];
            base[key] = clamp(settings[key], min, max, LIMIT_DEFAULTS[key]);
        }
    }
    if (input === undefined || input === null)
        return base;
    if (!isRecord(input))
        return base;
    const out = {};
    for (const key of Object.keys(LIMIT_DEFAULTS)) {
        const [min, max] = LIMIT_BOUNDS[key];
        out[key] = clamp(input[key], min, max, base[key]);
    }
    return out;
}
/** True when a limits block equals the inherited defaults -> do not persist. */
export function limitsAreDefault(limits, settings = {}) {
    if (limits === undefined || limits === null)
        return true;
    const effective = normalizeLimits(settings, settings);
    const value = isRecord(limits) ? limits : {};
    return Object.keys(LIMIT_DEFAULTS).every(key => Number(value[key]) === effective[key]);
}
/**
 * Trigger shape accepted by the host schedule. Cadence is the DTI-level class;
 * `timing` is the concrete host rule. We keep both so the model can render the
 * guidance and the carrier can be created without re-deriving the rule.
 */
export function normalizeTrigger(input) {
    const t = isRecord(input) ? input : {};
    const cadenceValue = t.cadence;
    const cadence = typeof cadenceValue === 'string'
        && CATEGORIES.includes(cadenceValue)
        && (cadenceValue === 'daily' || cadenceValue === 'weekly' || cadenceValue === 'monthly')
        ? cadenceValue
        : (cadenceValue === 'weekly' || cadenceValue === 'monthly' ? cadenceValue : 'daily');
    const time = /^([01]\d|2[0-3]):[0-5]\d$/.test(String(t.time || '')) ? String(t.time) : '08:00';
    const timeZone = typeof t.timeZone === 'string' && t.timeZone.length > 0 ? t.timeZone : 'Asia/Shanghai';
    const out = { cadence, time, timeZone };
    if (cadence === 'weekly') {
        const days = Array.isArray(t.weekdays) ? t.weekdays.map(Number).filter(d => d >= 1 && d <= 7) : [];
        out.weekdays = days.length > 0 ? [...new Set(days)].sort((a, b) => a - b) : [1];
    }
    if (cadence === 'monthly') {
        const dom = t.dayOfMonth;
        out.dayOfMonth = dom === 'last' ? 'last'
            : (Number.isFinite(Number(dom)) ? clamp(dom, 1, 31, 1) : 1);
    }
    return out;
}
/** Build the host `timing` union from a DTI trigger (monthly -> cron). */
export function timingOf(trigger) {
    const t = normalizeTrigger(trigger);
    const clock = t.time.length === 5 ? t.time + ':00' : t.time;
    if (t.cadence === 'weekly') {
        return { kind: 'weekly', weekly: { time: clock, time_zone: t.timeZone, weekdays: t.weekdays ?? [1] } };
    }
    if (t.cadence === 'monthly') {
        const [hh, mm] = t.time.split(':');
        const minute = String(Number(mm)); // normalize "00" -> "0" for a canonical cron field
        const hour = String(Number(hh));
        const dom = t.dayOfMonth === 'last' ? '28' : String(t.dayOfMonth);
        return { kind: 'cron', cron: { expression: `${minute} ${hour} ${dom} * *`, time_zone: t.timeZone } };
    }
    return { kind: 'daily', daily: { time: clock, time_zone: t.timeZone } };
}
/** Minimal validation for the wire layer. Returns a field->message map. */
export function validateWire(input) {
    const issues = {};
    const value = isRecord(input) ? input : {};
    const title = String(value.title ?? '').trim();
    if (title.length === 0)
        issues.title = '标题不能为空';
    else if (title.length > TITLE_MAX)
        issues.title = `标题最多 ${TITLE_MAX} 字`;
    const instruction = String(value.instruction ?? '').trim();
    if (instruction.length === 0)
        issues.instruction = '任务指令不能为空';
    else if (instruction.length > INSTRUCTION_MAX)
        issues.instruction = `任务指令最多 ${INSTRUCTION_MAX} 字`;
    const description = String(value.description ?? '');
    if (description.length > DESCRIPTION_MAX)
        issues.description = `任务说明最多 ${DESCRIPTION_MAX} 字`;
    const category = String(value.category ?? '');
    if (!CATEGORIES.includes(category))
        issues.category = '未知任务分类';
    if (value.workspace !== undefined && String(value.workspace).length > 500)
        issues.workspace = '工作区标识过长';
    if (value.workspaceTitle !== undefined && String(value.workspaceTitle).length > 200)
        issues.workspaceTitle = '工作区名称过长';
    if (value.mode !== undefined && String(value.mode).length > 120)
        issues.mode = '模式标识过长';
    const origin = String(value.origin ?? 'custom');
    if (!ORIGINS.includes(origin))
        issues.origin = '未知任务来源';
    return issues;
}
/** Base config for a brand-new custom task. */
export function defaultCustomConfig(settings = {}) {
    return {
        origin: 'custom',
        state: 'active',
        category: DEFAULT_CATEGORY,
        title: '新建任务',
        description: '',
        instruction: '按任务说明完成一次数字孪生情报研究并给出可核查的结论。',
        workspace: '',
        workspaceTitle: '',
        mode: 'digital-twin-intel',
        trigger: normalizeTrigger({ cadence: 'daily', time: '09:00', timeZone: 'Asia/Shanghai' }),
        limits: undefined,
        notifications: clone(NOTIFICATION_DEFAULTS),
    };
}
/**
 * Resolve a stored task into the shape used by the page and prompt builder.
 * Precedence: base (custom config or builtin definition) -> overrides -> runtime.
 */
export function resolveTask(stored, definition, settings = {}) {
    const s = isRecord(stored) ? stored : {};
    const origin = ORIGINS.includes(String(s.origin)) && s.origin === 'builtin' ? 'builtin' : 'custom';
    const base = origin === 'builtin' && isRecord(definition)
        ? definition
        : (isRecord(s.custom) ? s.custom : s);
    const overrides = isRecord(s.overrides) ? s.overrides : {};
    const pick = (key) => (overrides[key] !== undefined ? overrides[key] : base[key]);
    const state = s.state === 'dormant' || s.state === 'active' || s.state === 'paused' ? s.state : 'active';
    const limits = normalizeLimits(pick('limits'), settings);
    // A task equal to the inherited defaults does not pin a limits block.
    const pinnedLimits = limitsAreDefault(overrides.limits !== undefined ? overrides.limits : base.limits, settings)
        ? undefined
        : limits;
    const rawNotifications = pick('notifications');
    const notifications = {
        ...NOTIFICATION_DEFAULTS,
        ...(isRecord(rawNotifications) ? rawNotifications : {}),
    };
    const rawCategory = pick('category');
    return {
        id: String(s.id ?? ''),
        origin,
        sourceBuiltinId: s.sourceBuiltinId === undefined ? undefined : String(s.sourceBuiltinId),
        state,
        category: typeof rawCategory === 'string' && CATEGORIES.includes(rawCategory) ? rawCategory : DEFAULT_CATEGORY,
        title: String(pick('title') ?? ''),
        description: String(pick('description') ?? ''),
        workspace: String(pick('workspace') ?? ''),
        workspaceTitle: String(pick('workspaceTitle') ?? ''),
        mode: String(pick('mode') ?? 'digital-twin-intel'),
        trigger: normalizeTrigger(pick('trigger')),
        instruction: String(pick('instruction') ?? ''),
        limits: pinnedLimits,
        effectiveLimits: limits,
        notifications,
        carrierId: String(s.carrierId ?? ''),
        createdAt: String(s.createdAt ?? ''),
        updatedAt: String(s.updatedAt ?? ''),
    };
}
/**
 * Build a sidecar patch from a wire edit. For builtin tasks only changed fields
 * go into overrides; custom tasks merge into `custom`. Limits equal to defaults
 * are dropped so the task keeps following the settings card.
 */
export function buildStoredPatch(wire, origin, settings = {}) {
    const w = isRecord(wire) ? wire : {};
    const fields = ['category', 'title', 'description', 'instruction', 'workspace', 'workspaceTitle', 'mode', 'trigger', 'notifications'];
    const patch = {};
    for (const key of fields) {
        if (w[key] !== undefined)
            patch[key] = key === 'trigger' ? normalizeTrigger(w[key]) : clone(w[key]);
    }
    if (w.limits !== undefined) {
        const limits = normalizeLimits(w.limits, settings);
        patch.limits = limitsAreDefault(w.limits, settings) ? null : limits;
    }
    return origin === 'builtin' ? { overrides: patch } : { custom: patch };
}
/** Copy a builtin into an editable custom task (CapGen copy-as-mine parity). */
export function copyAsMine(resolved, id) {
    return {
        id: String(id ?? ''),
        origin: 'custom',
        sourceBuiltinId: String(resolved.sourceBuiltinId || resolved.id || ''),
        state: 'paused',
        custom: {
            category: resolved.category,
            title: String(resolved.title ?? '').slice(0, TITLE_MAX) + '（副本）',
            description: resolved.description,
            instruction: resolved.instruction,
            workspace: resolved.workspace || '',
            workspaceTitle: resolved.workspaceTitle || '',
            mode: resolved.mode || 'digital-twin-intel',
            trigger: clone(resolved.trigger),
            limits: resolved.limits,
            notifications: clone(resolved.notifications),
        },
        carrierId: '',
    };
}
