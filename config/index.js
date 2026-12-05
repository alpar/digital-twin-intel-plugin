/**
 * Compatibility shim during the TypeScript migration.
 *
 * The config schema now lives in `src/config/index.ts` and is compiled to
 * `lib/config/index.js`. This file stays at its historical path so existing
 * package exports and host patch rows keep resolving while consumers migrate.
 */
export * from '../lib/config/index.js'
