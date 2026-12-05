/**
 * Pure template engine for Digital Twin Intel automation templates.
 * No DSH imports: testable in isolation.
 */
import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { invalidInput } from './errors.js'

/** One parsed role line from a template frontmatter block. */
export interface TemplateRole {
  id: string
  wave: number
  output?: string
  prompt?: string
}

/** A loaded template, as consumed by the automation tools. */
export interface Template {
  id: string
  title: string
  description: string
  cadence: string
  time: string
  timezone: string
  weekdays: number[]
  category: string
  output: string
  roles: TemplateRole[]
  variables: string[]
  body: string
}

export interface TemplateArgs {
  date?: string
  runId?: string
  week?: string
  month?: string
  pipelineRoot?: string
}

export interface TemplateConfig {
  pipelineRoot: string
}

export interface TemplateDefaults {
  date: string
  runId: string
  week: string
  month: string
  pipelineRoot: string
  reportRoot: string
}

export interface NextStart {
  date: string
  time: string
}

interface ParsedFrontmatter {
  meta: Record<string, unknown>
  body: string
}

export function parseScalar(value: string): string | string[] {
  const trimmed = value.trim()
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    const inner = trimmed.slice(1, -1).trim()
    if (inner.length === 0) return []
    return inner.split(',').map(item => item.trim().replace(/^["']|["']$/g, ''))
  }
  return trimmed.replace(/^["']|["']$/g, '')
}

/** Assign one `key: value` pair into a target object (used inside a roles item). */
function assignRoleProp(target: Record<string, string | string[]>, text: string): void {
  const at = text.indexOf(':')
  if (at <= 0) return
  target[text.slice(0, at).trim()] = parseScalar(text.slice(at + 1))
}

/**
 * Parse an indented `roles:` list block: a sequence of `- id: ...` items with
 * further `key: value` lines belonging to the same item. Stops at the next
 * unindented top-level key or the frontmatter end.
 *
 * @returns the parsed items and the index of the first line after the block.
 */
function parseRolesBlock(
  lines: readonly string[],
  start: number,
  end: number,
): { roles: Array<Record<string, string | string[]>>; next: number } {
  const roles: Array<Record<string, string | string[]>> = []
  let current: Record<string, string | string[]> | null = null
  let i = start
  for (; i < end; i++) {
    const raw = lines[i]
    if (raw.trim() === '') continue
    if (!/^\s/.test(raw)) break // next top-level key
    const item = /^\s*-\s+(.*)$/.exec(raw)
    if (item) {
      if (current) roles.push(current)
      current = {}
      assignRoleProp(current, item[1])
      continue
    }
    const prop = /^\s+([A-Za-z0-9_-]+):\s*(.*)$/.exec(raw)
    if (prop && current) current[prop[1]] = parseScalar(prop[2])
  }
  if (current) roles.push(current)
  return { roles, next: i }
}

export function parseFrontmatter(text: string): ParsedFrontmatter {
  const lines = text.split(/\r?\n/)
  if (lines[0] !== '---') return { meta: {}, body: text }
  let end = -1
  for (let i = 1; i < lines.length; i++) {
    if (lines[i] === '---') { end = i; break }
  }
  if (end < 0) return { meta: {}, body: text }
  const meta: Record<string, unknown> = {}
  let i = 1
  while (i < end) {
    const line = lines[i]
    const at = line.indexOf(':')
    if (at <= 0) { i++; continue }
    const key = line.slice(0, at).trim()
    const rest = line.slice(at + 1)
    // A bare `roles:` opens an indented list block; everything else is scalar.
    if (key === 'roles' && rest.trim() === '') {
      const block = parseRolesBlock(lines, i + 1, end)
      meta.roles = block.roles
      i = block.next
      continue
    }
    meta[key] = parseScalar(rest)
    i++
  }
  return { meta, body: lines.slice(end + 1).join('\n').trim() }
}

/** Normalize a raw parsed roles list into `{ id, wave, output?, prompt? }`. */
function normalizeRoles(rawRoles: readonly unknown[], file: string): TemplateRole[] {
  return rawRoles.map((role, index) => {
    const r: Record<string, unknown> = typeof role === 'object' && role !== null ? role as Record<string, unknown> : {}
    const id = String(r.id ?? '').trim()
    if (!id) throw invalidInput('template ' + file + ' roles[' + index + '] is missing id', { file })
    const waveNum = Number(r.wave)
    const wave = Number.isFinite(waveNum) && waveNum >= 1 ? Math.floor(waveNum) : 1
    const out: TemplateRole = { id, wave }
    if (r.output !== undefined && r.output !== null && String(r.output) !== '') out.output = String(r.output)
    if (r.prompt !== undefined && r.prompt !== null && String(r.prompt) !== '') out.prompt = String(r.prompt)
    return out
  })
}

export async function loadTemplates(dir: string): Promise<Template[]> {
  const names = (await readdir(dir)).filter(name => name.endsWith('.md')).sort()
  const templates: Template[] = []
  for (const name of names) {
    const text = await readFile(join(dir, name), 'utf8')
    const parsed = parseFrontmatter(text)
    const meta = parsed.meta
    if (!meta.id || !meta.title || !meta.cadence) {
      throw invalidInput('template ' + name + ' is missing id/title/cadence', { file: name })
    }
    templates.push({
      id: String(meta.id),
      title: String(meta.title),
      description: String(meta.description || ''),
      cadence: String(meta.cadence),
      time: String(meta.time || '08:00'),
      timezone: String(meta.timezone || 'Asia/Shanghai'),
      weekdays: Array.isArray(meta.weekdays) ? meta.weekdays.map(Number) : [],
      // Explicit category selects output guidance. Falls back to cadence so an
      // older template without the field still gets the right class.
      category: String(meta.category || meta.cadence || 'daily'),
      output: String(meta.output || ''),
      // Structured wave plan (S4). Absent -> empty list; a template without an
      // explicit roles block keeps running as a single implicit wave.
      roles: Array.isArray(meta.roles) ? normalizeRoles(meta.roles, name) : [],
      variables: Array.isArray(meta.variables) ? meta.variables.map(String) : [],
      body: parsed.body,
    })
  }
  return templates
}

export function renderTemplate(template: Template, vars: Record<string, string>): string {
  let out = template.body
  for (const key of Object.keys(vars)) {
    out = out.split('{{' + key + '}}').join(vars[key])
  }
  return out
}

export function unresolvedVars(text: string): string[] {
  const found: string[] = []
  const re = /\{\{([a-zA-Z0-9_]+)\}\}/g
  let match: RegExpExecArray | null
  while ((match = re.exec(text)) !== null) {
    if (!found.includes(match[1])) found.push(match[1])
  }
  return found
}

function pad(n: number): string { return String(n).padStart(2, '0') }

export function nextStart(template: Template, now: Date = new Date()): NextStart {
  const parts = String(template.time).split(':')
  const hour = Number(parts[0])
  const minute = Number(parts[1])
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 0, 0)
  if (template.cadence === 'daily') {
    if (date.getTime() <= now.getTime()) date.setDate(date.getDate() + 1)
  } else if (template.cadence === 'weekly') {
    const target = Array.isArray(template.weekdays) && template.weekdays.length > 0 ? Number(template.weekdays[0]) : 1
    while (date.getDay() !== target || date.getTime() <= now.getTime()) date.setDate(date.getDate() + 1)
  } else if (template.cadence === 'monthly') {
    date.setDate(1)
    date.setMonth(date.getMonth() + 1)
  } else {
    throw invalidInput('unsupported cadence: ' + template.cadence, { cadence: template.cadence })
  }
  return { date: date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()), time: pad(hour) + ':' + pad(minute) + ':00' }
}

export function buildRrule(template: Template, now: Date = new Date()): string {
  const start = nextStart(template, now)
  const stamp = start.date.replace(/-/g, '') + 'T' + start.time.replace(/:/g, '')
  const head = 'DTSTART;TZID=' + template.timezone + ':' + stamp
  if (template.cadence === 'daily') return head + '\nRRULE:FREQ=DAILY;INTERVAL=1'
  if (template.cadence === 'weekly') {
    const names = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']
    const weekdays = template.weekdays.length > 0 ? template.weekdays : [1]
    return head + '\nRRULE:FREQ=WEEKLY;BYDAY=' + weekdays.map(d => names[d]).join(',')
  }
  if (template.cadence === 'monthly') return head + '\nRRULE:FREQ=MONTHLY;BYMONTHDAY=1'
  throw invalidInput('unsupported cadence: ' + template.cadence, { cadence: template.cadence })
}

export function defaultVars(template: Template, args: TemplateArgs, config: TemplateConfig): TemplateDefaults {
  const now = new Date()
  const date = args.date || now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate())
  const runId = args.runId || date + '-' + pad(now.getHours()) + pad(now.getMinutes())
  const week = args.week || date.slice(0, 4) + '-W' + String(Math.ceil((now.getDate() + 3) / 7)).padStart(2, '0')
  const month = args.month || date.slice(0, 7)
  return {
    date,
    runId,
    week,
    month,
    pipelineRoot: args.pipelineRoot || config.pipelineRoot,
    reportRoot: config.pipelineRoot + '/reports',
  }
}
