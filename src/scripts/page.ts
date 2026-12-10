/**
 * Page lifecycle for scripts that bind to the DOM.
 *
 * The site switches language in place (see lang-switch.ts): the new page's markup replaces the
 * old one without a reload, so scripts can't just run once at load. Register setup code with
 * `onPage`; it runs now and again after every in-place swap. Pass the given `signal` to
 * `addEventListener(..., { signal })` for window/document listeners, and use
 * `signal.addEventListener('abort', …)` to disconnect observers or free resources.
 */

type Init = (signal: AbortSignal) => void;

const inits: Init[] = [];
let controller = new AbortController();

export function onPage(init: Init) {
  inits.push(init);
  init(controller.signal);
}

/** Undo everything the current page's scripts set up */
export function teardownPage() {
  controller.abort();
}

/** Run every registered script against the (new) DOM */
export function setupPage() {
  controller = new AbortController();
  for (const init of inits) init(controller.signal);
}
