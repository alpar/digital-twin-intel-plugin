/**
 * Host half of the Digital Twin Intel page bundle.
 *
 * The browser half lives in client.js and is declared through this package's
 * `dsh.client` field with `platform: 'web'`. Keeping the two apart matters:
 * the loader imports this entry in the Node process too, so a top-level
 * `window` reference fails the whole row with "window is not defined".
 */
export const name = 'dti-daily-page'

/** Sidebar row id, shared with the browser half. */
export const PANEL_ID = 'dti-daily'

export function apply() {
  // No host-plane behaviour: the page is pure UI. The row still has to mount
  // so the loader can associate client.js with it.
}
