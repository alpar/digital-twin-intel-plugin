export type RouteMethod = 'GET' | 'POST';
export interface RouteMatch {
    route: RouteSpec;
    params: Record<string, string>;
}
export interface RouteSpec {
    method: RouteMethod;
    /** Literal path under PAGE_ROUTE, or a pattern for parameterized routes. */
    path: string;
    /** Logical handler name, resolved by the dispatcher. */
    handler: string;
    /** true when the route mutates state; used for method gating. */
    write?: boolean;
    /** Named captures for pattern routes. */
    params?: readonly string[];
}
/** Strip the page prefix, decode nothing, and normalize the trailing slash. */
export declare function splitPagePath(pathname: string): string;
export declare const ROUTE_TABLE: readonly RouteSpec[];
/** Match a normalized sub-path against the table. Longest literal patterns win. */
export declare function matchRoute(method: RouteMethod, sub: string): RouteMatch | undefined;
/** Methods a path supports, for the 405 hint. */
export declare function allowedMethods(sub: string): RouteMethod[];
/** Error body for an unknown route; kept here so the 404 shape is contractual. */
export declare function notFoundBody(pathname: string): {
    error: string;
    path: string;
};
