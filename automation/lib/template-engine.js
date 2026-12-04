/**
 * Pure template engine for Digital Twin Intel automation templates.
 * No DSH imports: testable in isolation.
 */
import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { invalidInput } from './errors.js'

export function parseScalar(value) {
  const trimmed = value.trim()
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    const inner = trimmed.slice(1, -1).trim()
    if (inner.length === 0) return []
    return inner.split(',').map(item => item.trim().replace(/^["']|["']$/g, ''))
  }
  return trimmed.replace(/^["']|["']$/g, '')
}

export function parseFrontmatter(text) {
  const lines = text.split(/\r?\n/)
  if (lines[0] !== '---') return { meta: {}, body: text }
  let end = -1
  for (let i = 1; i < lines.length; i++) {
    if (lines[i] === '---') { end = i; break }
  }
  if (end < 0) return { meta: {}, body: text }
  const meta = {}
  for (const line of lines.slice(1, end)) {
    const at = line.indexOf(':')
    if (at <= 0) continue
    const key = line.slice(0, at).trim()
    meta[key] = parseScalar(line.slice(at + 1))
  }
  return { meta, body: lines.slice(end + 1).join('\n').trim() }
}

export async function loadTemplates(dir) {
  const names = (await readdir(dir)).filter(name => name.endsWith('.md')).sort()
  const templates = []
  for (const name of names) {
    const text = await readFile(join(dir, name), 'utf8')
    const parsed = parseFrontmatter(text)
    const meta = parsed.meta
    if (!meta.id || !meta.title || !meta.cadence || !meta.agentPreset) {
      throw invalidInput('template ' + name + ' is missing id/title/cadence/agentPreset', { file: name })
    }
    templates.push({
      id: String(meta.id),
      title: String(meta.title),
      description: String(meta.description || ''),
      cadence: String(meta.cadence),
      time: String(meta.time || '08:00'),
      timezone: String(meta.timezone || 'Asia/Shanghai'),
      weekdays: Array.isArray(meta.weekdays) ? meta.weekdays.map(Number) : [],
      agentPreset: String(meta.agentPreset),
      // Explicit category selects output guidance. Falls back to cadence so an
      // older template without the field still gets the right class.
      category: String(meta.category || meta.cadence || 'daily'),
      output: String(meta.output || ''),
      variables: Array.isArray(meta.variables) ? meta.variables.map(String) : [],
      body: parsed.body,
    })
  }
  return templates
}

export function renderTemplate(template, vars) {
  let out = template.body
  for (const key of Object.keys(vars)) {
    out = out.split('{{' + key + '}}').join(vars[key])
  }
  return out
}

export function unresolvedVars(text) {
  const found = []
  const re = /\{\{([a-zA-Z0-9_]+)\}\}/g
  let match
  while ((match = re.exec(text)) !== null) {
    if (!found.includes(match[1])) found.push(match[1])
  }
  return found
}

function pad(n) { return String(n).padStart(2, '0') }

export function nextStart(template, now = new Date()) {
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

export function buildRrule(template, now = new Date()) {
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

export function defaultVars(template, args, config) {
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
