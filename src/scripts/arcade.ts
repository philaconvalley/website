/**
 * Hears one thing from an arcade game: that it crashed.
 *
 * A game runs in a sandboxed frame with no network access (`connect-src 'none'`
 * for /games/ in vercel.json), so an error inside it reaches nobody. We keep
 * that wall. The game passes a note under the door instead: a small block at
 * the top of every game posts `{ type, line, column }` to this page, and this
 * page, which already reports errors, does the reporting.
 *
 * Games are contributed code, so the note is treated as untrusted:
 *   - It must come from this page's own game frame. A sandboxed frame has no
 *     origin, so the browser gives its messages the origin `null`.
 *   - Only the type and two whole numbers are read. No text crosses, so a game
 *     cannot put a visitor's details, or anything else, into Sentry.
 *   - The game's name comes from our own markup, never from the message.
 *   - One report per page view, so a game that fails on every frame cannot
 *     flood the project.
 *
 * src/scripts/errors.ts turns `pcv-game-crash` into a Sentry report.
 */
const frame = document.querySelector<HTMLIFrameElement>('iframe[data-game-frame]');
let reported = false;

const isPosition = (value: unknown) => Number.isInteger(value) && (value as number) >= 0;

window.addEventListener('message', (e: MessageEvent) => {
  if (!frame || reported || e.source !== frame.contentWindow || e.origin !== 'null') return;
  const { type, line, column } = (e.data ?? {}) as Record<string, unknown>;
  if (type !== 'pcv-game-crash' || !isPosition(line) || !isPosition(column)) return;
  reported = true;
  window.dispatchEvent(
    new CustomEvent('pcv-game-crash', { detail: { slug: frame.dataset.gameFrame, line, column } }),
  );
});

export {};
