/**
 * Open one local file with the operating system's default application.
 *
 * The report detail page lives on the desktop renderer (`dsh-app://app`), where
 * the host denies `window.open` for anything that is not an external http(s)
 * URL — a `blob:` URL is dropped silently and a tokenless http URL would hit the
 * page host's auth gate. The reliable "open in the local browser" path is to let
 * the host hand the rendered `.html` file to the OS, which launches the default
 * browser for that extension.
 *
 * Kept dependency-free and side-effect free until called, so the page host can
 * inject a stub in tests and never launch a real browser.
 */
import { execFile } from 'node:child_process';
/** Launch one path with the platform's default handler, resolving once it starts. */
export function openInDefaultBrowser(filePath) {
    return new Promise((resolve, reject) => {
        if (typeof filePath !== 'string' || filePath.length === 0) {
            reject(new Error('openInDefaultBrowser: a non-empty path is required'));
            return;
        }
        let command;
        let args;
        if (process.platform === 'darwin') {
            command = 'open';
            args = [filePath];
        }
        else if (process.platform === 'win32') {
            // `start` is a cmd builtin; the empty first argument is the window title.
            command = 'cmd';
            args = ['/c', 'start', '', filePath];
        }
        else {
            command = 'xdg-open';
            args = [filePath];
        }
        execFile(command, args, { windowsHide: true }, error => {
            if (error)
                reject(error);
            else
                resolve();
        });
    });
}
