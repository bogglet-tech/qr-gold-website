/**
 * In-place language switch.
 *
 * Every page exists in Arabic and English with identical structure. Instead of loading the other
 * language as a new page (which reloads everything and jumps to the top), this fetches it, swaps
 * the document's content, and puts the visitor back at the same spot: same section, same
 * relative position, same filled-in form fields, same product tab.
 *
 * Anything unexpected falls back to a normal page load, so the link always works.
 * Page scripts re-initialise through ./page (teardownPage / setupPage).
 */
import { setupPage, teardownPage } from './page';

/** Elements used to find "where the visitor is". Same list, same order, in both languages. */
const LANDMARKS = 'main section, footer';

/** Head tags that differ per language and page (styles and scripts are shared, so left alone) */
const HEAD_SWAP = [
  'meta[name="description"]',
  'link[rel="canonical"]',
  'link[rel="alternate"]',
  'meta[property^="og:"]',
  'meta[name^="twitter:"]',
  'script[type="application/ld+json"]',
].join(',');

const FONTS: Record<string, [string, string][]> = {
  en: [
    ['600 1em "Cormorant Garamond"', 'Gold'],
    ['700 1em "Cormorant Garamond"', 'Gold'],
    ['400 1em "Jost"', 'Gold'],
    ['500 1em "Jost"', 'Gold'],
  ],
  ar: [
    ['600 1em "El Messiri"', 'ذهب'],
    ['700 1em "El Messiri"', 'ذهب'],
    ['400 1em "IBM Plex Sans Arabic"', 'ذهب'],
    ['500 1em "IBM Plex Sans Arabic"', 'ذهب'],
  ],
};

const pages = new Map<string, Promise<Document>>();

function load(url: string): Promise<Document> {
  let p = pages.get(url);
  if (!p) {
    p = fetch(url, { credentials: 'same-origin' })
      .then((r) => {
        if (!r.ok || !(r.headers.get('content-type') ?? '').includes('text/html')) throw new Error(`Bad response ${r.status}`);
        return r.text();
      })
      .then((html) => new DOMParser().parseFromString(html, 'text/html'));
    p.catch(() => pages.delete(url));
    pages.set(url, p);
  }
  return p;
}

const landmarks = () => [...document.querySelectorAll<HTMLElement>(LANDMARKS)];

/** Remember which section sits at the top of the viewport, and how far through it we are */
function captureView() {
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  let index = -1;
  let fraction = 0;
  landmarks().forEach((el, i) => {
    const r = el.getBoundingClientRect();
    if (r.height > 0 && r.top <= 1 && r.bottom > 1) {
      index = i;
      fraction = Math.min(Math.max(-r.top / r.height, 0), 1);
    }
  });
  return {
    index,
    fraction,
    ratio: maxScroll > 0 ? scrollY / maxScroll : 0,
    atTop: scrollY < 2,
    revealed: [...document.querySelectorAll('.reveal')].map((el) => el.classList.contains('is-visible')),
    forms: [...document.querySelectorAll<HTMLFormElement>('form[data-enquiry]')].map((form) =>
      [...form.elements]
        .filter((el): el is HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement => 'name' in el && Boolean((el as HTMLInputElement).name))
        .filter((el) => !(el instanceof HTMLInputElement && ['hidden', 'checkbox', 'submit', 'button'].includes(el.type)))
        .map((el) => [el.name, el.value] as const),
    ),
  };
}

type View = ReturnType<typeof captureView>;

function restoreView(view: View): number {
  let top = 0;
  if (!view.atTop) {
    const el = landmarks()[view.index];
    if (el) {
      const r = el.getBoundingClientRect();
      top = window.scrollY + r.top + view.fraction * r.height;
    } else {
      top = view.ratio * (document.documentElement.scrollHeight - window.innerHeight);
    }
  }
  window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
  return window.scrollY;
}

function restoreForms(view: View) {
  document.querySelectorAll<HTMLFormElement>('form[data-enquiry]').forEach((form, i) => {
    for (const [name, value] of view.forms[i] ?? []) {
      const el = form.elements.namedItem(name);
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement)) continue;
      if (el.value === value) continue;
      el.value = value;
      el.dispatchEvent(new Event('change', { bubbles: true })); // refresh themed dropdowns
    }
  });
}

function swapDocument(next: Document) {
  const root = document.documentElement;
  root.lang = next.documentElement.lang;
  root.dir = next.documentElement.dir;
  root.style.overflow = ''; // an open mobile menu locks page scroll; the new page starts closed
  document.title = next.title;

  document.head.querySelectorAll(HEAD_SWAP).forEach((n) => n.remove());
  next.head.querySelectorAll(HEAD_SWAP).forEach((n) => document.head.append(document.importNode(n, true)));

  next.body.querySelectorAll('script').forEach((s) => s.remove());
  for (const { name } of [...document.body.attributes]) document.body.removeAttribute(name);
  for (const { name, value } of [...next.body.attributes]) document.body.setAttribute(name, value);
  const frag = document.createDocumentFragment();
  next.body.childNodes.forEach((n) => frag.append(document.importNode(n, true)));
  document.body.replaceChildren(frag);
}

let current = location.pathname;
let busy = false;

async function go(target: string, { push }: { push: boolean }) {
  if (busy) return;
  busy = true;
  document.documentElement.style.cursor = 'progress';
  try {
    const url = new URL(target, location.href);
    const lang = /^\/en(\/|$)/.test(url.pathname) ? 'en' : 'ar';
    const [next] = await Promise.all([
      load(url.pathname + url.search),
      // Have the other language's fonts ready so text doesn't visibly change typeface after the swap
      Promise.race([
        Promise.all(FONTS[lang].map(([font, text]) => document.fonts.load(font, text))).catch(() => {}),
        new Promise((r) => setTimeout(r, 900)),
      ]),
    ]);
    pages.clear();

    const view = captureView();
    let settled = 0;

    const apply = () => {
      teardownPage();
      swapDocument(next);
      if (push) history.pushState({}, '', url);
      document.querySelectorAll('.reveal').forEach((el, i) => el.classList.toggle('is-visible', Boolean(view.revealed[i])));
      setupPage();
      restoreForms(view);
      settled = restoreView(view);
    };

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('startViewTransition' in document && !reduce) await (document as any).startViewTransition(apply).updateCallbackDone;
    else apply();

    current = location.pathname;
    // Late-loading fonts/images can shift layout; if the visitor hasn't scrolled, settle back onto the same spot
    document.fonts.ready.then(() => {
      if (Math.abs(window.scrollY - settled) < 2) restoreView(view);
    });
  } catch (err) {
    console.error('[lang-switch] falling back to a full page load', err);
    location.assign(target);
  } finally {
    busy = false;
    document.documentElement.style.cursor = '';
  }
}

const switchLink = (e: Event) => {
  const t = e.target;
  return t instanceof Element ? (t.closest('a[data-lang-switch]') as HTMLAnchorElement | null) : null;
};
const eligible = () => document.body.dataset.route !== '/404/';
const targetOf = (a: HTMLAnchorElement) => {
  const url = new URL(a.href);
  // Keep the product tab (#hash) and any ?product= preselection
  url.search = location.search;
  url.hash = location.hash;
  return url.href;
};

// Warm the other language up as soon as the visitor shows interest, so the swap is instant
for (const type of ['pointerover', 'focusin', 'touchstart'] as const) {
  document.addEventListener(
    type,
    (e) => {
      const a = switchLink(e);
      if (a && eligible()) load(new URL(targetOf(a)).pathname + location.search).catch(() => {});
    },
    { passive: true },
  );
}

document.addEventListener('click', (e) => {
  const a = switchLink(e);
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !eligible()) return;
  e.preventDefault();
  try {
    localStorage.setItem('qr-lang', a.dataset.langSwitch || '');
  } catch {}
  go(targetOf(a), { push: true });
});

// Back / Forward between languages. (Hash-only changes keep the same path and are left to the page.)
addEventListener('popstate', () => {
  if (location.pathname !== current) go(location.href, { push: false });
});
