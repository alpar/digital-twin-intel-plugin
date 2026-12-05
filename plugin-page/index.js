/**
 * Compatibility shim: the host implementation moved to src/plugin-page/index.ts
 * (built to lib/plugin-page/index.js). `cordis.patch.yml` loads this file by
 * relative path, so `name` and `apply` must stay reachable through the star
 * re-export.
 */
export * from '../lib/plugin-page/index.js'
