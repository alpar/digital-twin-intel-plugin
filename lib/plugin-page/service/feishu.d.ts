/**
 * Feishu service handlers: status, connect, test and disconnect.
 *
 * The transport lives in `src/feishu/service.ts`; this module only maps HTTP
 * requests onto it. When the host has no credential provider the page plugin
 * still answers status with a "not configured" view, while the three write
 * routes report 503 so the settings card can explain the missing capability.
 */
import type { FeishuStatus } from '../../feishu/service.js';
import type { PageContext, PageHandlers } from './context.js';
/** The status view rendered when no Feishu service is wired. */
export declare function unavailableFeishuStatus(): FeishuStatus;
export declare function createFeishuHandlers(ctx: PageContext): PageHandlers;
