/**
 * Portable path resolution for Digital Twin Intel.
 *
 * One source of truth for three questions that used to be answered by literal
 * absolute paths: where is the pipeline, where are DSH profile-local tools,
 * and how do old absolute paths in stored tasks map onto the current machine.
 *
 * No DSH imports here, so this is testable in isolation.
 */
import { existsSync, readdirSync } from 'node:fs'
import type { Dirent } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, normalize, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

export const PIPELINE_DIRNAME = 'digital-twin-intel-pipeline'
export const ROOT_ENV = 'DTI_PIPELINE_ROOT'
export const LEGACY_ROOT_ENV = 'HERMES_HOME'

/** Marker used in shipped docs and templates; never a real filesystem path. */
export const ROOT_PLACEHOLDER = '<PIPELINE_ROOT>'

const HERE = dirname(fileURLToPath(import.meta.url))

export type EnvLike = Record<string, string | undefined>
export type ExistsFn = (path: string) => boolean
/** Structural subset of `Dirent`, so tests can pass plain objects. */
export interface DirEntryLike {
  name: string
  isDirectory(): boolean
  isSymbolicLink(): boolean
}

export interface CommonOptions {
  env?: EnvLike
  home?: string
  exists?: ExistsFn
  listing?: readonly DirEntryLike[]
}

export interface ResolveOptions extends CommonOptions {
  envKey?: string
}

export interface NormalizeOptions {
  env?: EnvLike
  home?: string
}

export interface DiscoverOptions extends CommonOptions {
  cwd?: string
}

interface TestHooks {
  pathTail(value: unknown): string
  firstExisting(candidates: readonly string[], exists: ExistsFn): string
}

export function pluginRoot(): string {
  return resolve(HERE, '..')
}

function defaultHome(home: string | undefined): string {
  return home === undefined ? homedir() : home
}

/** Canonical default: overridable by env, otherwise under the user's home. */
export function defaultPipelineRoot(env: EnvLike = process.env, home?: string): string {
  const resolvedHome = defaultHome(home)
  const explicit = String(env[ROOT_ENV] || '').trim()
  if (explicit.length > 0) return normalize(resolve(expandHome(explicit, resolvedHome)))
  const legacy = String(env[LEGACY_ROOT_ENV] || '').trim()
  if (legacy.length > 0) return normalize(resolve(expandHome(legacy, resolvedHome)))
  return normalize(join(resolvedHome, '.dsh', 'automation', PIPELINE_DIRNAME))
}

export function expandHome(value: unknown, home?: string): string {
  const resolvedHome = defaultHome(home)
  const text = String(value || '')
  if (text === '~') return resolvedHome
  if (text.startsWith('~/') || text.startsWith('~\\')) return join(resolvedHome, text.slice(2))
  return text
}

/** Distinct profile roots: the active one plus every installed profile. */
export function profileDirs(env: EnvLike = process.env, home?: string, listing?: readonly DirEntryLike[]): string[] {
  const resolvedHome = defaultHome(home)
  const active = String(env.DSH_PROFILE_HOME || '').trim()
  const profilesRoot = join(resolvedHome, '.dsh', 'profiles')
  const found: string[] = []
  if (active.length > 0) found.push(normalize(resolve(expandHome(active, resolvedHome))))
  const entries = listing !== undefined
    ? listing
    : (() => {
        try {
          return readdirSync(profilesRoot, { withFileTypes: true }) as Dirent[]
        } catch {
          return [] as Dirent[]
        }
      })()
  for (const entry of entries) {
    if (!entry.isDirectory() && !entry.isSymbolicLink()) continue
    found.push(join(profilesRoot, entry.name))
  }
  // A profile-local path may itself be the home; keep it first when present.
  if (found.length === 0) found.push(profilesRoot)
  return [...new Set(found)]
}

function firstExisting(candidates: readonly string[], exists: ExistsFn): string {
  for (const candidate of candidates) {
    if (candidate && exists(candidate)) return normalize(candidate)
  }
  return ''
}

/** Find a profile-local binary without assuming the profile is named "desktop". */
export function resolveProfileBin(name: string, options: ResolveOptions = {}): string {
  const env = options.env || process.env
  const home = defaultHome(options.home)
  const exists = options.exists || existsSync
  const envKey = options.envKey || ''
  const explicit = envKey ? String(env[envKey] || '').trim() : ''
  if (explicit.length > 0 && exists(explicit)) return normalize(resolve(expandHome(explicit, home)))
  const candidates: string[] = []
  for (const dir of profileDirs(env, home, options.listing)) {
    candidates.push(join(dir, 'node_modules', '.bin', name))
  }
  return firstExisting(candidates, exists)
}

/** Find an installed package directory across profiles. */
export function resolveProfilePackage(packageName: string, options: ResolveOptions = {}): string {
  const env = options.env || process.env
  const home = defaultHome(options.home)
  const exists = options.exists || existsSync
  const explicit = String(env[options.envKey || ''] || '').trim()
  if (explicit.length > 0 && exists(explicit)) return normalize(resolve(expandHome(explicit, home)))
  const candidates: string[] = []
  for (const dir of profileDirs(env, home, options.listing)) {
    candidates.push(join(dir, 'node_modules', packageName))
  }
  return firstExisting(candidates, exists)
}

function pathTail(value: unknown): string {
  const cleaned = normalize(String(value || '')).replace(/\\/g, '/')
  const parts = cleaned.split('/').filter(Boolean)
  const at = parts.lastIndexOf(PIPELINE_DIRNAME)
  return at >= 0 ? parts.slice(at).join('/') : ''
}

export function isPipelinePath(value: unknown): boolean {
  return pathTail(value).length > 0
}

/**
 * Rewrite any machine-specific pipeline root found inside text to `target`.
 *
 * Matches literal absolute roots, `~/.dsh/...` spellings and the shipped
 * `<PIPELINE_ROOT>` placeholder. Relative paths and unrelated absolutes stay
 * byte-identical, so a path such as `/tmp/report.md` is never touched.
 */
export function normalizePipelinePaths(text: unknown, target?: string, options: NormalizeOptions = {}): string {
  const input = String(text ?? '')
  if (input.length === 0) return input
  const env = options.env || process.env
  const home = defaultHome(options.home)
  const destination = String(target || defaultPipelineRoot(env, home))
  const needles = new Set<string>([
    ROOT_PLACEHOLDER,
    defaultPipelineRoot(env, home),
    join(home, '.dsh', 'automation', PIPELINE_DIRNAME),
    join(home, '.hermes'),
  ])
  const legacy = String(env[LEGACY_ROOT_ENV] || '').trim()
  if (legacy.length > 0) needles.add(normalize(resolve(expandHome(legacy, home))))
  // Any absolute path whose tail names the pipeline is a candidate. This is
  // what makes an old exported task portable to a new machine.
  const absolutePattern = /(?:[A-Za-z]:)?[\\/][^\s'"`<>|,;)\]}]*?digital-twin-intel-pipeline/g
  const tildePattern = /~[\\/][^\s'"`<>|,;)\]}]*?digital-twin-intel-pipeline/g
  let output = input
  for (const needle of needles) {
    if (needle.length > 0) output = output.split(needle).join(destination)
  }
  output = output.replace(tildePattern, destination).replace(absolutePattern, destination)
  return output
}

/** Feature-file check used by the skill's root-discovery protocol. */
export function looksLikePipelineRoot(path: unknown, options: CommonOptions = {}): boolean {
  const exists = options.exists || existsSync
  const root = String(path || '')
  if (root.length === 0 || !isAbsolute(root)) return false
  return ['task-prompt.md', 'RUNBOOK.md', join('scripts', 'collect_news.py')]
    .every(relative => exists(join(root, relative)))
}

export function discoverPipelineRoot(options: DiscoverOptions = {}): string {
  const env = options.env || process.env
  const home = defaultHome(options.home)
  const exists = options.exists || existsSync
  const cwd = options.cwd || process.cwd()
  const listing = options.listing
  const candidates: Array<string | undefined> = [
    env[ROOT_ENV],
    cwd,
    join(cwd, PIPELINE_DIRNAME),
    join(cwd, 'work', PIPELINE_DIRNAME),
    defaultPipelineRoot(env, home),
    ...profileDirs(env, home, listing).map(dir => join(dir, PIPELINE_DIRNAME)),
  ]
  for (const candidate of candidates) {
    if (!candidate) continue
    const resolved = normalize(resolve(expandHome(candidate, home)))
    if (looksLikePipelineRoot(resolved, { exists })) return resolved
  }
  return ''
}

export function displayPath(path: unknown, home?: string): string {
  const resolvedHome = defaultHome(home)
  const value = String(path || '')
  if (!isAbsolute(value)) return value
  const prefix = resolvedHome.endsWith(sep) ? resolvedHome : resolvedHome + sep
  return value.startsWith(prefix) ? '~' + value.slice(resolvedHome.length) : value
}

export const __test__: TestHooks = { pathTail, firstExisting }
