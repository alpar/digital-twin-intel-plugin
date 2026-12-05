// Compatibility shim: the implementation moved to src/plugin-page/server/*.ts.
// This file stays so existing `./data.js` imports keep resolving after build.
export * from '../lib/plugin-page/server/index.js'
