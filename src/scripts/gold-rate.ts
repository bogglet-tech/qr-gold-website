/**
 * Live gold rate: keeps every price on the page ticking, draws the interactive chart and
 * runs the value calculator. The markup is rendered with a stored price at build time; this
 * script swaps in the live spot price (per-second broadcast feed, falling back to api.gold-api.com) and the history file.
 *
 * Hooks (all optional, any page may use any of them):
 *   [data-gold-seed]            data-usd / data-ref / data-ref-open / data-at   build-time snapshot
 *   [data-gold-price]           data-karat, data-unit, data-cur  → formatted price
 *   [data-gold-quote]           "bid" | "ask"                    → XAU/USD per ounce dealer quote
 *   [data-gold-range]           "high" | "low"                   → today's session high / low, USD per ounce
 *   [data-gold-change]          data-mode="pct" | "abs"          → change vs previous close (22:00 UTC);
 *                               data-since="open" → change since today's 00:00 UTC open
 *   [data-gold-change-row]      wrapper that is hidden while its reference price is unknown
 *   [data-gold-trend]           gets .is-up / .is-down
 *   [data-gold-updated]         time of the last quote (Doha time)
 *   [data-gold-status]          data-live / data-closed          → text swap
 *   [data-gold-chart]           interactive chart (see ChartPanel markup in GoldRatePage)
 *   [data-gold-perf]            performance tiles
 *   [data-gold-calc]            value calculator
 */
import { onPage } from './page';
import {
  QAR_PER_USD,
  setQarPerUsd,
  digitsFor,
  fmtNumber,
  fmtPct,
  priceOf,
  sessionRefs,
  unitGrams,
  type CurrencyId,
  type GoldHistory,
  type Point,
  type UnitId,
} from '@/lib/gold';

const FX_URL = 'https://open.er-api.com/v6/latest/USD';
const LIVE_URL = 'https://api.gold-api.com/price/XAU';
// Per-second feed: the VOTS broadcast stream that classicbullion.com uses (CORS-open, ticks about
// every second). It returns tab-separated rows: id, name, bid, ask, high, low. Row 6651 is the
// tight-spread spot XAU/USD quote; if it ever disappears we take the tightest "GOLD Oz" row.
// The free api.gold-api.com feed (changes about every 30 s) is the fallback.
const FAST_URL = 'https://bcast.classicbullion.com:7768/VOTSBroadcastStreaming/Services/xml/GetLiveRateByTemplateID/classic';
const FAST_MS = 1000;
const POLL_MS = 5000;
// Bid/ask spread assumed until the per-second feed has given a real one (row 6651 is usually ~$0.30)
const DEFAULT_SPREAD = 0.3;
const STALE_S = 15 * 60; // a quote older than this means the market is closed (weekend / holiday)

let historyPromise: Promise<GoldHistory | null> | null = null;
const loadHistory = () =>
  (historyPromise ??= fetch('/data/gold-history.json')
    .then((r) => (r.ok ? (r.json() as Promise<GoldHistory>) : null))
    .catch(() => null));

const $ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

onPage((signal) => {
  const seed = $('[data-gold-seed]');
  if (!seed) return;

  const lang: 'ar' | 'en' = document.documentElement.lang === 'en' ? 'en' : 'ar';
  const locale = lang === 'ar' ? 'ar-QA-u-nu-latn' : 'en-GB';
  const tz = 'Asia/Qatar';

  // ---------- shared state ----------
  let usd = parseFloat(seed.dataset.usd || '0');
  let at = parseFloat(seed.dataset.at || '0');
  let ref: number | null = seed.dataset.ref ? parseFloat(seed.dataset.ref) : null; // price at the last 22:00 UTC close
  let refOpen: number | null = seed.dataset.refOpen ? parseFloat(seed.dataset.refOpen) : null; // price at today's 00:00 UTC open
  let spread = DEFAULT_SPREAD; // last ask - bid from the per-second feed; the fallback feed only has a mid price
  // Session high / low: from the per-second feed; seeded from the build snapshot, widened by live prices
  let high: number | null = seed.dataset.high ? parseFloat(seed.dataset.high) : null;
  let low: number | null = seed.dataset.low ? parseFloat(seed.dataset.low) : null;
  let history: GoldHistory | null = null;
  let heard = false; // has the live feed answered yet
  const listeners: (() => void)[] = [];

  const setRefs = (h: GoldHistory, t: number) => {
    const r = sessionRefs(h, t);
    ref = r.close ?? ref;
    refOpen = r.open;
  };

  // ---------- price bindings ----------
  const fmtTime = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: tz });

  const flash = (el: HTMLElement, dir: 1 | -1) => {
    el.classList.remove('flash-up', 'flash-down');
    void el.offsetWidth;
    el.classList.add(dir > 0 ? 'flash-up' : 'flash-down');
  };

  const setText = (el: HTMLElement, next: number, text: string) => {
    if (el.textContent === text) return;
    const prev = parseFloat((el.textContent || '').replace(/,/g, ''));
    el.textContent = text;
    if (heard && Number.isFinite(prev)) flash(el, next > prev ? 1 : -1);
  };

  const render = () => {
    if (!usd) return;
    for (const el of $$('[data-gold-quote]')) {
      const next = usd + (el.dataset.goldQuote === 'ask' ? spread : -spread) / 2;
      setText(el, next, fmtNumber(next, 2));
    }
    for (const el of $$('[data-gold-range]')) {
      const v = el.dataset.goldRange === 'high' ? high : low;
      if (v != null) setText(el, v, fmtNumber(v, 2));
    }
    for (const el of $$('[data-gold-price]')) {
      const unit = (el.dataset.unit as UnitId) || 'gram';
      const next = priceOf(usd, unit, parseInt(el.dataset.karat || '24', 10), (el.dataset.cur as CurrencyId) || 'QAR');
      setText(el, next, fmtNumber(next, parseInt(el.dataset.digits || String(digitsFor(unit)), 10)));
    }

    const change = ref ? usd / ref - 1 : null;
    const dir = change == null ? 0 : change > 0.00005 ? 1 : change < -0.00005 ? -1 : 0;
    for (const el of $$('[data-gold-change]')) {
      // default: since the previous close (22:00 UTC); data-since="open": since today's 00:00 UTC open
      const base = el.dataset.since === 'open' ? refOpen : ref;
      const row = el.closest<HTMLElement>('[data-gold-change-row]');
      if (!base) {
        if (row) row.hidden = true;
        continue;
      }
      if (row) row.hidden = false;
      const d = usd / base - 1 > 0.00005 ? 1 : usd / base - 1 < -0.00005 ? -1 : 0;
      if (el.dataset.mode === 'abs') {
        const delta = priceOf(usd, 'gram', 24, 'QAR') - priceOf(base, 'gram', 24, 'QAR');
        el.textContent = (delta > 0 ? '+' : delta < 0 ? '−' : '') + fmtNumber(Math.abs(delta), 2);
      } else {
        el.textContent = fmtPct((usd / base - 1) * 100);
      }
      el.classList.toggle('is-up', d > 0);
      el.classList.toggle('is-down', d < 0);
    }
    for (const el of $$('[data-gold-trend]')) {
      el.classList.toggle('is-up', dir > 0);
      el.classList.toggle('is-down', dir < 0);
    }

    const stale = Date.now() / 1000 - at > STALE_S;
    for (const el of $$('[data-gold-updated]')) el.textContent = at ? fmtTime.format(at * 1000) : '';
    for (const el of $$('[data-gold-status]')) {
      if (!heard) continue;
      el.textContent = (stale ? el.dataset.closed : el.dataset.live) || '';
      el.classList.toggle('is-live', !stale);
    }
    for (const fn of listeners) fn();
  };

  // ---------- live feed ----------
  type Quote = { price?: number; spread?: number; high?: number; low?: number; updatedAt?: string };
  const getQuote = async (url: string): Promise<Quote | null> => {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      return res.ok ? ((await res.json()) as Quote) : null;
    } catch {
      return null;
    }
  };

  const getFastQuote = async (): Promise<Quote | null> => {
    try {
      const res = await fetch(`${FAST_URL}?_=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return null;
      let best: { mid: number; spread: number; id: string; high?: number; low?: number } | null = null;
      for (const line of (await res.text()).split('\n')) {
        const c = line.trim().split(/\t+/);
        if (c.length < 4 || !/^GOLD Oz$/i.test(c[1])) continue;
        const bid = parseFloat(c[2]);
        const ask = parseFloat(c[3]);
        // sanity: a real XAU/USD quote, bid below ask, never a stray row
        if (!(bid > 500 && bid < 20000 && ask >= bid && ask - bid < 5)) continue;
        const hi = parseFloat(c[4]);
        const lo = parseFloat(c[5]);
        const range = hi >= lo && lo > 500 && hi < 20000 && hi - lo < 1000; // ignore a missing or garbled high/low
        const row = { mid: (bid + ask) / 2, spread: ask - bid, id: c[0], high: range ? hi : undefined, low: range ? lo : undefined };
        if (!best || row.id === '6651' || (best.id !== '6651' && row.spread < best.spread)) best = row;
      }
      return best ? { price: Math.round(best.mid * 1000) / 1000, spread: best.spread, high: best.high, low: best.low, updatedAt: new Date().toISOString() } : null;
    } catch {
      return null;
    }
  };

  let fastOk = true; // the per-second feed answered last time
  let fastRetryAt = 0; // after a failure, fall back to the free feed and retry the fast one later
  let timer = 0;
  let busy = false;
  const poll = async () => {
    if (document.hidden || busy) return;
    busy = true;
    if (!fastOk && Date.now() > fastRetryAt) fastOk = true;
    let q = fastOk ? await getFastQuote() : null;
    if (!q || !(typeof q.price === 'number' && q.price > 0)) {
      if (fastOk) fastRetryAt = Date.now() + 30_000;
      fastOk = false;
      q = await getQuote(LIVE_URL);
    } else {
      fastOk = true;
    }
    busy = false;
    if (signal.aborted) return;
    if (q && typeof q.price === 'number' && q.price > 0) {
      usd = q.price;
      if (typeof q.spread === 'number') spread = q.spread;
      if (typeof q.high === 'number' && typeof q.low === 'number') {
        high = q.high;
        low = q.low;
      } else {
        // fallback feed has no range: keep the last one and widen it with the live price
        high = high == null ? usd : Math.max(high, usd);
        low = low == null ? usd : Math.min(low, usd);
      }
      at = q.updatedAt ? Date.parse(q.updatedAt) / 1000 : Date.now() / 1000;
      if (history) setRefs(history, at);
      heard = true;
      render();
    }
  };
  const loop = async () => {
    await poll();
    if (!signal.aborted) timer = window.setTimeout(loop, fastOk ? FAST_MS : POLL_MS);
  };
  loop();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) poll(); }, { signal });
  signal.addEventListener('abort', () => clearTimeout(timer));

  // ---------- live USD→QAR rate ----------
  // Read the USD→QAR rate from a real FX API (updates daily, CORS-open) so the maths follows it;
  // setQarPerUsd() applies QAR_RATE_MARGIN. Cached for an hour; the built-in rate is the fallback.
  const loadFx = async () => {
    try {
      const cached = JSON.parse(sessionStorage.getItem('qrg-fx') || 'null') as { v: number; t: number } | null;
      let v = cached && Date.now() - cached.t < 3_600_000 ? cached.v : 0;
      if (!v) {
        const res = await fetch(FX_URL);
        const j = (await res.json()) as { rates?: { QAR?: number } };
        v = j.rates?.QAR ?? 0;
        if (v) sessionStorage.setItem('qrg-fx', JSON.stringify({ v, t: Date.now() }));
      }
      if (!signal.aborted && setQarPerUsd(v)) render();
    } catch {
      /* keep the built-in rate */
    }
  };
  loadFx();

  // ---------- history-driven parts ----------
  loadHistory().then((h) => {
    if (signal.aborted) return;
    history = h;
    if (h) setRefs(h, at || Date.now() / 1000);
    render();
    initChart();
    initPerf();
  });

  // ---------- performance tiles ----------
  function initPerf() {
    const root = $('[data-gold-perf]');
    if (!root || !history) return;
    const daily = history.daily;
    const nowT = at || Date.now() / 1000;
    const startOfYear = Date.UTC(new Date().getUTCFullYear(), 0, 1) / 1000;
    const closeAt = (t: number) => {
      // first close on or after t
      for (const p of daily) if (p[0] >= t) return p[1];
      return daily[0][1];
    };
    const spans: Record<string, number> = {
      '1M': nowT - 30 * 86400,
      '6M': nowT - 182 * 86400,
      YTD: startOfYear,
      '1Y': nowT - 365 * 86400,
      '5Y': nowT - 5 * 365 * 86400,
      '10Y': nowT - 10 * 365 * 86400,
    };
    const paint = () => {
      for (const tile of $$('[data-perf]', root)) {
        const from = spans[tile.dataset.perf!];
        if (from == null || !usd) continue;
        const pct = (usd / closeAt(from) - 1) * 100;
        const val = $('[data-perf-val]', tile)!;
        val.textContent = fmtPct(pct);
        tile.classList.toggle('is-up', pct > 0);
        tile.classList.toggle('is-down', pct < 0);
      }
    };
    paint();
    root.classList.add('is-ready');
  }

  // ---------- calculator ----------
  const calc = $('[data-gold-calc]');
  if (calc) {
    const weight = $<HTMLInputElement>('[data-calc-weight]', calc)!;
    const out = $('[data-calc-out]', calc)!;
    const outUsd = $('[data-calc-usd]', calc);
    let unit: UnitId = 'gram';
    let karat = 24;
    const update = () => {
      const w = parseFloat(weight.value.replace(/,/g, '')) || 0;
      const perGramQar = priceOf(usd, 'gram', karat, 'QAR');
      const total = w * unitGrams(unit) * (perGramQar);
      out.textContent = fmtNumber(total, total < 100 ? 2 : 0);
      if (outUsd) outUsd.textContent = fmtNumber(total / QAR_PER_USD, total < 100 ? 2 : 0);
    };
    const pick = (attr: string, set: (v: string) => void) => {
      const btns = $$<HTMLButtonElement>(`[${attr}]`, calc);
      for (const b of btns) {
        b.addEventListener(
          'click',
          () => {
            set(b.getAttribute(attr)!);
            btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
            update();
          },
          { signal },
        );
      }
    };
    pick('data-calc-unit', (v) => (unit = v as UnitId));
    pick('data-calc-karat', (v) => (karat = parseInt(v, 10)));
    weight.addEventListener('input', update, { signal });
    listeners.push(update);
    update();
  }

  // ---------- interactive chart ----------
  function initChart() {
    const root = $('[data-gold-chart]');
    if (!root || !history) return;
    const hist = history;
    const canvas = $('[data-gc-canvas]', root)!;
    const tip = $('[data-gc-tip]', root)!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const state = { range: '1Y', unit: 'gram' as UnitId, karat: 24, cur: 'QAR' as CurrencyId };

    type Range = { src: 'i' | 'd'; days?: number; last?: number; ytd?: boolean; all?: boolean };
    const RANGES: Record<string, Range> = {
      '1D': { src: 'i', last: 96 },
      '5D': { src: 'i', all: true }, // the stored intraday file already covers the last five sessions
      '1M': { src: 'd', days: 31 },
      '6M': { src: 'd', days: 183 },
      YTD: { src: 'd', ytd: true },
      '1Y': { src: 'd', days: 366 },
      '5Y': { src: 'd', days: 5 * 365 + 1 },
      '10Y': { src: 'd', days: 10 * 365 + 2 },
      MAX: { src: 'd', all: true },
    };

    const series = (): Point[] => {
      const r = RANGES[state.range];
      const nowT = Math.max(at, Date.now() / 1000);
      let pts: Point[] = r.src === 'i' ? hist.intraday : hist.daily;
      if (r.last) pts = pts.slice(-r.last);
      else if (!r.all) {
        const from = r.ytd ? Date.UTC(new Date().getUTCFullYear(), 0, 1) / 1000 : nowT - (r.days || 0) * 86400;
        pts = pts.filter((p) => p[0] >= from);
      }
      if (pts.length > 480) {
        const step = Math.ceil(pts.length / 480);
        pts = pts.filter((_, i) => i % step === 0 || i === pts.length - 1);
      }
      pts = pts.slice();
      if (usd) {
        const lastT = pts.length ? pts[pts.length - 1][0] : 0;
        pts.push([Math.max(at, lastT + 1), usd]);
      }
      return pts;
    };

    const conv = (v: number) => priceOf(v, state.unit, state.karat, state.cur);
    const digits = () => (state.unit === 'gram' ? 2 : 0);

    const dFmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { timeZone: tz, ...opts });
    const f = {
      time: dFmt({ hour: '2-digit', minute: '2-digit' }),
      dayTime: dFmt({ weekday: 'short', hour: '2-digit', minute: '2-digit' }),
      day: dFmt({ day: 'numeric', month: 'short' }),
      month: dFmt({ month: 'short', year: '2-digit' }),
      year: dFmt({ year: 'numeric' }),
      full: dFmt({ weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }),
      fullTime: dFmt({ weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
    };
    const tickFmt = () => {
      const r = state.range;
      if (r === '1D') return f.time;
      if (r === '5D') return f.dayTime;
      if (r === '1M' || r === '6M' || r === 'YTD') return f.day;
      if (r === '1Y') return f.month;
      return f.year;
    };

    let pts: Point[] = [];
    let xs: number[] = [];
    let ys: number[] = [];
    let W = 0;
    let H = 0;
    let hover = false;

    const draw = (animate: boolean) => {
      pts = series();
      if (pts.length < 2) return;
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      if (!W || !H) return;
      const axisH = 26;
      const plotH = H - axisH;
      const vals = pts.map((p) => conv(p[1]));
      const lo = Math.min(...vals);
      const hi = Math.max(...vals);
      const padV = (hi - lo || hi * 0.01) * 0.12;
      const yMin = lo - padV;
      const yMax = hi + padV;
      xs = vals.map((_, i) => +((i / (vals.length - 1)) * W).toFixed(1));
      ys = vals.map((v) => +(plotH - ((v - yMin) / (yMax - yMin)) * plotH).toFixed(1));

      const line = 'M' + xs.map((x, i) => `${x} ${ys[i]}`).join(' L');
      const area = `${line} L${W} ${plotH} L0 ${plotH} Z`;
      const up = vals[vals.length - 1] >= vals[0];

      // grid + y labels (sit above their line so the curve can use the full width)
      const grid: string[] = [];
      for (let i = 0; i < 5; i++) {
        const v = yMin + ((yMax - yMin) * i) / 4;
        const y = +(plotH - (i / 4) * plotH).toFixed(1);
        grid.push(`<line x1="0" x2="${W}" y1="${y}" y2="${y}" class="gc-grid"/>`);
        if (i > 0) grid.push(`<text x="0" y="${y - 6}" class="gc-ylab">${fmtNumber(v, digits())}</text>`);
      }
      // x labels
      const fmt = tickFmt();
      const n = W < 520 ? 4 : 6;
      const xlabs: string[] = [];
      for (let i = 0; i < n; i++) {
        const idx = Math.round((i / (n - 1)) * (pts.length - 1));
        const anchor = i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle';
        const x = i === 0 ? 0 : i === n - 1 ? W : xs[idx];
        xlabs.push(`<text x="${x}" y="${H - 7}" text-anchor="${anchor}" class="gc-xlab">${fmt.format(pts[idx][0] * 1000)}</text>`);
      }
      // high / low markers
      const iHi = vals.indexOf(Math.max(...vals));
      const iLo = vals.indexOf(Math.min(...vals));
      const mark = (i: number, cls: string) => {
        const x = Math.min(Math.max(xs[i], 36), W - 36);
        const y = cls === 'hi' ? Math.max(ys[i] - 10, 12) : Math.min(ys[i] + 18, plotH - 4);
        return `<circle cx="${xs[i]}" cy="${ys[i]}" r="3" class="gc-mark gc-mark--${cls}"/><text x="${x}" y="${y}" text-anchor="middle" class="gc-mlab gc-mlab--${cls}">${fmtNumber(vals[i], digits())}</text>`;
      };

      const lx = xs[xs.length - 1];
      const ly = ys[ys.length - 1];
      canvas.innerHTML = `
        <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" class="${animate && !reduce ? 'is-drawing' : ''} ${up ? 'is-up' : 'is-down'}" role="img" aria-label="${root.getAttribute('aria-label') || ''}">
          <defs>
            <linearGradient id="gc-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color="#d9aa4a" stop-opacity=".42"/>
              <stop offset=".6" stop-color="#e4c47f" stop-opacity=".12"/>
              <stop offset="1" stop-color="#fffdf9" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="gc-stroke" gradientUnits="userSpaceOnUse" x1="0" x2="${W}" y1="0" y2="0">
              <stop offset="0" stop-color="#946826"/>
              <stop offset=".55" stop-color="#d9aa4a"/>
              <stop offset="1" stop-color="#b38236"/>
            </linearGradient>
          </defs>
          ${grid.join('')}
          <path d="${area}" class="gc-area" fill="url(#gc-fill)"/>
          <path d="${line}" class="gc-line" pathLength="1" fill="none" stroke="url(#gc-stroke)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
          ${mark(iHi, 'hi')}${mark(iLo, 'lo')}
          ${xlabs.join('')}
          <g class="gc-now"><circle cx="${lx}" cy="${ly}" r="9" class="gc-pulse"/><circle cx="${lx}" cy="${ly}" r="4.5" class="gc-dot"/></g>
          <g class="gc-cross" style="display:none"><line y1="0" y2="${plotH}" class="gc-cline"/><circle r="5.5" class="gc-chover"/></g>
        </svg>`;

      // numbers under the chart
      const first = vals[0];
      const last = vals[vals.length - 1];
      const set = (k: string, text: string, cls?: 'up' | 'down') => {
        const el = $(`[data-gc-stat="${k}"]`, root);
        if (!el) return;
        el.textContent = text;
        el.classList.toggle('is-up', cls === 'up');
        el.classList.toggle('is-down', cls === 'down');
      };
      const pct = (last / first - 1) * 100;
      set('change', fmtPct(pct), pct > 0 ? 'up' : pct < 0 ? 'down' : undefined);
      set('high', fmtNumber(Math.max(...vals), digits()));
      set('low', fmtNumber(Math.min(...vals), digits()));
      set('open', fmtNumber(first, digits()));
      root.classList.toggle('is-up', up);
      root.classList.toggle('is-down', !up);
    };

    // hover / touch scrubbing
    const move = (clientX: number) => {
      const svg = canvas.querySelector('svg');
      if (!svg || !xs.length) return;
      const rect = canvas.getBoundingClientRect();
      const x = Math.min(Math.max(clientX - rect.left, 0), W);
      let lo = 0;
      let hi = xs.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (xs[mid] < x) lo = mid;
        else hi = mid;
      }
      const i = Math.abs(xs[lo] - x) < Math.abs(xs[hi] - x) ? lo : hi;
      const cross = svg.querySelector<SVGGElement>('.gc-cross')!;
      cross.style.display = '';
      const line = cross.querySelector('line')!;
      line.setAttribute('x1', String(xs[i]));
      line.setAttribute('x2', String(xs[i]));
      const dot = cross.querySelector('circle')!;
      dot.setAttribute('cx', String(xs[i]));
      dot.setAttribute('cy', String(ys[i]));
      const v = conv(pts[i][1]);
      const first = conv(pts[0][1]);
      const d = (v / first - 1) * 100;
      const intraday = RANGES[state.range].src === 'i';
      const when = (intraday || i === pts.length - 1 ? f.fullTime : f.full).format(pts[i][0] * 1000);
      tip.innerHTML = `<span class="gc-tip-date">${when}</span><strong>${fmtNumber(v, digits())}</strong><span class="gc-tip-chg ${d >= 0 ? 'is-up' : 'is-down'}">${fmtPct(d)}</span>`;
      tip.hidden = false;
      const tw = tip.offsetWidth;
      const left = Math.min(Math.max(xs[i] - tw / 2, 0), W - tw);
      tip.style.transform = `translate(${left}px, ${Math.max(ys[i] - tip.offsetHeight - 16, 0)}px)`;
      hover = true;
    };
    const leave = () => {
      hover = false;
      tip.hidden = true;
      const cross = canvas.querySelector<SVGGElement>('.gc-cross');
      if (cross) cross.style.display = 'none';
    };
    canvas.addEventListener('pointermove', (e) => move(e.clientX), { signal });
    canvas.addEventListener('pointerdown', (e) => move(e.clientX), { signal });
    canvas.addEventListener('pointerleave', leave, { signal });
    canvas.addEventListener('pointercancel', leave, { signal });

    // controls
    const wire = (attr: string, key: keyof typeof state, parse: (v: string) => unknown = (v) => v) => {
      const btns = $$<HTMLButtonElement>(`[${attr}]`, root);
      for (const b of btns) {
        b.addEventListener(
          'click',
          () => {
            (state[key] as unknown) = parse(b.getAttribute(attr)!);
            btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
            leave();
            draw(true);
          },
          { signal },
        );
      }
    };
    wire('data-gc-range', 'range');
    wire('data-gc-unit', 'unit');
    wire('data-gc-karat', 'karat', (v) => parseInt(v, 10));
    wire('data-gc-cur', 'cur');

    // live tick: refresh the last point without replaying the draw-in
    listeners.push(() => {
      if (!hover) draw(false);
    });
    new ResizeObserver(() => {
      if (!hover) draw(false);
    }).observe(canvas);
    signal.addEventListener('abort', () => leave());

    // draw when scrolled into view, so the line sketches itself in front of the visitor
    root.classList.add('is-ready');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            draw(true);
            io.disconnect();
          }
        },
        { threshold: 0.25 },
      );
      io.observe(canvas);
      signal.addEventListener('abort', () => io.disconnect());
    } else {
      draw(true);
    }
  }

  render();
});
