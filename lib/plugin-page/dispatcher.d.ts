/**
 * The page dispatcher: authorizer, method gate, route-table lookup, lazy body
 * parsing and the one error boundary. Services never write to `res` directly;
 * they receive a PageRequest whose `json`/`html` helpers are bound here.
 */
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { AuthorizeFn, PageHandlers } from './service/context.js';
/** The minimal connection-plane shape the authorizer reads. */
export interface AuthorizeContext {
    get(name: string): unknown;
}
/** Refuse an oversized payload before buffering it, then parse JSON strictly. */
export declare function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>>;
/**
 * Authorizer: absent connection plane means no auth; a throwing or undefined
 * connection means reject. Fail closed — an authorizer that cannot answer must
 * not read as "no auth".
 */
export declare function makeAuthorize(ctx: AuthorizeContext): AuthorizeFn;
export interface DispatcherOptions {
    handlers: PageHandlers;
    authorize?: AuthorizeFn;
}
/** Build the (req,res) handler the web server registers for PAGE_ROUTE. */
export declare function createDispatcher(options: DispatcherOptions): (req: IncomingMessage, res: ServerResponse) => Promise<void>;
