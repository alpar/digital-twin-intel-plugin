/**
 * System service: health, dedup stats, workspaces, modes and the operation log.
 * These are the small read-only surfaces around the core board domain.
 */
import { stats as dedupStats } from '../../automation/lib/dedup.js'
import { getRuntimeConfig } from '../../config/index.js'
import { listLogFiles, listReports, readOperationLog } from '../server/index.js'
import type { PageContext, PageHandlers, PageRequest } from './context.js'

export function createSystemService(ctx: PageContext): PageHandlers {
  return {
    'health'(request: PageRequest): void {
      request.json(200, { ok: true, workspaceRoot: ctx.workspaceRoot, reportCount: listReports(ctx.reportRoot).length })
    },

    'system.dedup'(request: PageRequest): void {
      // The store is the record; the page only reports its size so the user can
      // see cross-run dedup is actually accumulating.
      request.json(200, dedupStats(ctx.workspaceRoot))
    },

    'system.workspaces'(request: PageRequest): void {
      request.json(200, {
        workspaces: ctx.listWorkspaces(),
        defaultWorkspace: getRuntimeConfig().defaultWorkspace || '',
      })
    },

    async 'system.modes'(request: PageRequest): Promise<void> {
      request.json(200, { modes: await ctx.listModes() })
    },

    'system.logs'(request: PageRequest): void {
      const log = readOperationLog(ctx.logRoot)
      request.json(200, { entries: log.entries, files: listLogFiles(ctx.logRoot), bytes: log.bytes })
    },
  }
}
