import test from 'node:test'
import assert from 'node:assert/strict'
import {
  explicitPipelineRoot,
  legacyPipelineRoot,
  migrationRoot,
  expandHome,
  profileDirs,
  resolveProfileBin,
  resolveProfilePackage,
  normalizePipelinePaths,
  displayPath,
  ROOT_PLACEHOLDER,
} from '../lib/paths.js'

const HOME = '/home/tester'
const FRESH = { DTI_PIPELINE_ROOT: '', HERMES_HOME: '' }

test('no root is assumed unless the deployment names one', () => {
  // A run's files belong to its workspace. Inventing a deployment-wide root is
  // what put every run outside its own sandbox boundary.
  assert.equal(explicitPipelineRoot(FRESH, HOME), '', 'no env means no configured root')
  assert.equal(explicitPipelineRoot({ DTI_PIPELINE_ROOT: '/srv/dti' }, HOME), '/srv/dti')
  assert.equal(explicitPipelineRoot({ HERMES_HOME: '/opt/hermes' }, HOME), '/opt/hermes')
  assert.equal(explicitPipelineRoot({ DTI_PIPELINE_ROOT: '~/work/dti' }, HOME), `${HOME}/work/dti`)
})

test('the fixed legacy root stays available for migration only', () => {
  assert.equal(legacyPipelineRoot(FRESH, HOME), `${HOME}/.dsh/automation/digital-twin-intel-pipeline`)
  // Migration reads whatever the install already had; nothing is written there.
  assert.equal(migrationRoot({ DTI_PIPELINE_ROOT: '/srv/dti' }, HOME), '/srv/dti')
})

test('expand home only for tilde prefixes', () => {
  assert.equal(expandHome('~', HOME), HOME)
  assert.equal(expandHome('~/a/b', HOME), `${HOME}/a/b`)
  assert.equal(expandHome('/abs/path', HOME), '/abs/path')
})

test('profile discovery is not tied to the name desktop', () => {
  const listing = [
    { name: 'desktop', isDirectory: () => true, isSymbolicLink: () => false },
    { name: 'laptop', isDirectory: () => true, isSymbolicLink: () => false },
    { name: 'notes.txt', isDirectory: () => false, isSymbolicLink: () => false },
  ]
  const dirs = profileDirs({ DSH_PROFILE_HOME: '' }, HOME, listing)
  assert.deepEqual(dirs, [
    `${HOME}/.dsh/profiles/desktop`,
    `${HOME}/.dsh/profiles/laptop`,
  ])
})

test('profile bin and package resolve from any profile', () => {
  const env = { MCP_FREE_SEARCH_BIN: '', DSH_PROFILE_HOME: '' }
  const has = new Set([
    `${HOME}/.dsh/profiles/laptop/node_modules/.bin/dsh-free-search-mcp`,
    `${HOME}/.dsh/profiles/desktop/node_modules/dsh-plugin-feishu-im`,
  ])
  const exists = p => has.has(p)
  const listing = [
    { name: 'desktop', isDirectory: () => true, isSymbolicLink: () => false },
    { name: 'laptop', isDirectory: () => true, isSymbolicLink: () => false },
  ]
  assert.equal(
    resolveProfileBin('dsh-free-search-mcp', { env, home: HOME, exists, listing }),
    `${HOME}/.dsh/profiles/laptop/node_modules/.bin/dsh-free-search-mcp`,
  )
  assert.equal(
    resolveProfilePackage('dsh-plugin-feishu-im', { env, home: HOME, exists, listing }),
    `${HOME}/.dsh/profiles/desktop/node_modules/dsh-plugin-feishu-im`,
  )
  assert.equal(resolveProfileBin('missing', { env, home: HOME, exists: () => false }), '')
})

test('normalize rewrites old absolute roots and placeholders only', () => {
  const target = '/new/root'
  const oldHome = '/Users/' + 'alpar' + '.wen'
  const text = [
    `cd ${oldHome}/.dsh/automation/digital-twin-intel-pipeline`,
    'read ~/.dsh/automation/digital-twin-intel-pipeline/RUNBOOK.md',
    `cat ${ROOT_PLACEHOLDER}/task-definition.json`,
    'log /tmp/daily_report.md',
  ].join('\n')
  const out = normalizePipelinePaths(text, target, { env: FRESH, home: HOME })
  assert.equal(out, [
    `cd ${target}`,
    `read ${target}/RUNBOOK.md`,
    `cat ${target}/task-definition.json`,
    'log /tmp/daily_report.md',
  ].join('\n'))
})

test('a stale root is rewritten only onto a named workspace', () => {
  const stale = 'cd ' + legacyPipelineRoot(FRESH, HOME) + ' && ls'
  // Without a destination the text is left byte-identical: there is no default
  // root to rewrite onto any more, and guessing one is how paths went wrong.
  assert.equal(normalizePipelinePaths(stale, '', { home: HOME, env: FRESH }), stale)
  const rewritten = normalizePipelinePaths(stale, '/work/ws', { home: HOME, env: FRESH })
  assert.equal(rewritten, 'cd /work/ws && ls')
  // The shipped placeholder is rewritten the same way.
  assert.equal(normalizePipelinePaths('root=' + ROOT_PLACEHOLDER, '/work/ws', { home: HOME, env: FRESH }), 'root=/work/ws')
})

test('display path shortens only the home prefix', () => {
  assert.equal(displayPath(`${HOME}/.dsh/automation/x`, HOME), '~/.dsh/automation/x')
  assert.equal(displayPath('/var/log/x', HOME), '/var/log/x')
})
