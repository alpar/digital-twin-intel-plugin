import test from 'node:test'
import assert from 'node:assert/strict'
import {
  defaultPipelineRoot,
  expandHome,
  profileDirs,
  resolveProfileBin,
  resolveProfilePackage,
  normalizePipelinePaths,
  looksLikePipelineRoot,
  discoverPipelineRoot,
  displayPath,
  ROOT_PLACEHOLDER,
} from '../lib/paths.js'

const HOME = '/home/tester'
const FRESH = { DDI_PIPELINE_ROOT: '', HERMES_HOME: '' }

test('default root follows env override, then home, never a literal user', () => {
  assert.equal(defaultPipelineRoot({}, HOME), `${HOME}/.dsh/automation/digital-twin-intel-pipeline`)
  assert.equal(defaultPipelineRoot({ DDI_PIPELINE_ROOT: '/srv/dti' }, HOME), '/srv/dti')
  assert.equal(defaultPipelineRoot({ HERMES_HOME: '/opt/hermes' }, HOME), '/opt/hermes')
  assert.equal(defaultPipelineRoot({ DDI_PIPELINE_ROOT: '~/work/dti' }, HOME), `${HOME}/work/dti`)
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

test('root discovery requires all three feature files', () => {
  const files = new Set([
    '/work/dti/task-prompt.md',
    '/work/dti/RUNBOOK.md',
    '/work/dti/scripts/collect_news.py',
  ])
  const exists = p => files.has(p)
  assert.equal(looksLikePipelineRoot('/work/dti', { exists }), true)
  assert.equal(looksLikePipelineRoot('/work/other', { exists }), false)
  assert.equal(looksLikePipelineRoot('relative', { exists: () => true }), false)
  assert.equal(
    discoverPipelineRoot({ env: { ...FRESH, DDI_PIPELINE_ROOT: '/work/dti' }, home: HOME, cwd: '/tmp', exists, listing: [] }),
    '/work/dti',
  )
  assert.equal(discoverPipelineRoot({ env: FRESH, home: HOME, cwd: '/tmp', exists, listing: [] }), '')
})

test('display path shortens only the home prefix', () => {
  assert.equal(displayPath(`${HOME}/.dsh/automation/x`, HOME), '~/.dsh/automation/x')
  assert.equal(displayPath('/var/log/x', HOME), '/var/log/x')
})
