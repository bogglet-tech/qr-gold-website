/**
 * Gold-rate maths shared by the build (first paint) and the browser (live updates).
 *
 * Karat prices follow the client's own formula:
 *   QAR per gram = ask (USD per troy ounce) / 31.1035 * 3.65 * karat / 24
 * The ask is the dealer's selling price from the live feed; 3.65 is the fixed riyal rate the
 * client prices at (the official peg is 3.64). Change QAR_PER_USD here to move every QAR price.
 */

export const QAR_PER_USD = 3.65;
/** Typical ask - bid gap of the live feed's row 3889 (USD per ounce), used until the feed reports a real one. */
export const DEFAULT_SPREAD = 1.5;
export const TROY_OZ_G = 31.1034768;
export const TOLA_G = 11.6638038;

export type Point = [number, number]; // [unix seconds, USD per troy ounce]
export type UnitId = 'gram' | 'tola' | 'oz' | 'kg';
export type CurrencyId = 'QAR' | 'USD';

export interface GoldHistory {
  updated: string;
  source: string;
  daily: Point[];
  intraday: Point[];
}

export const units: { id: UnitId; grams: number }[] = [
  { id: 'gram', grams: 1 },
  { id: 'tola', grams: TOLA_G },
  { id: 'oz', grams: TROY_OZ_G },
  { id: 'kg', grams: 1000 },
];

/** Price factor of each karat against the 24K price. 22K uses the client's 0.920, not 22/24 (0.9167). */
export const karats = [
  { id: 24, purity: 24 / 24 },
  { id: 22, purity: 0.92 },
  { id: 21, purity: 21 / 24 },
  { id: 18, purity: 18 / 24 },
  { id: 14, purity: 14 / 24 },
] as const;

export const unitGrams = (u: UnitId) => units.find((x) => x.id === u)!.grams;
export const purityOf = (k: number) => karats.find((x) => x.id === k)?.purity ?? k / 24;

/** Price of `unit` of `karat` gold, given the spot price in USD per troy ounce. */
export function priceOf(usdPerOz: number, unit: UnitId = 'gram', karat = 24, cur: CurrencyId = 'QAR'): number {
  const perGramUsd = usdPerOz / TROY_OZ_G;
  return perGramUsd * (cur === 'QAR' ? QAR_PER_USD : 1) * unitGrams(unit) * purityOf(karat);
}

export function fmtNumber(v: number, digits = 2): string {
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
}

/** Sensible decimals: pennies for grams, whole riyals for the big units. */
export const digitsFor = (unit: UnitId) => (unit === 'gram' ? 2 : 0);

export function fmtPct(v: number): string {
  const s = Math.abs(v).toFixed(2) + '%';
  return (v > 0 ? '+' : v < 0 ? '−' : '') + s;
}

const day = (t: number) => Math.floor(t / 86400);

/** Closing price of the last full session before the day of `latestT` — what the daily change is measured from. */
export function referenceClose(daily: Point[], latestT: number): number | null {
  for (let i = daily.length - 1; i >= 0; i--) {
    if (day(daily[i][0]) < day(latestT)) return daily[i][1];
  }
  return null;
}

const HOUR = 3600;
/** Gold's trading day closes at 5 pm New York = 22:00 UTC (in winter). Kitco and CNBC measure the daily change from here. */
export const CLOSE_UTC_HOUR = 22;
/** The calendar-day open at 00:00 UTC, which livepriceofgold.com measures its change from. */
export const OPEN_UTC_HOUR = 0;

/** Last stored price at or before 	, if it is no more than maxGap seconds old (futures pause around the close). */
function priceAtOrBefore(pts: Point[], t: number, maxGap = 3 * HOUR): number | null {
  for (let i = pts.length - 1; i >= 0; i--) {
    if (pts[i][0] <= t) return t - pts[i][0] <= maxGap ? pts[i][1] : null;
  }
  return null;
}

/**
 * The two prices the daily change can be measured from, for a live price stamped latestT:
 *  - close: the price at the most recent 22:00 UTC (5 pm New York) before now - the standard "daily change"
 *  - open:  the price at the start of today's UTC day - "since today's open"
 */
export function sessionRefs(h: GoldHistory, latestT: number): { close: number | null; open: number | null } {
  const dayStart = Math.floor(latestT / 86400) * 86400;
  const closeT = dayStart + CLOSE_UTC_HOUR * HOUR > latestT ? dayStart - 86400 + CLOSE_UTC_HOUR * HOUR : dayStart + CLOSE_UTC_HOUR * HOUR;
  return {
    close: priceAtOrBefore(h.intraday, closeT) ?? referenceClose(h.daily, latestT),
    open: priceAtOrBefore(h.intraday, dayStart + OPEN_UTC_HOUR * HOUR),
  };
}
/** Smooth-enough polyline + closed area path for a tiny inline chart. */
export function sparkPaths(values: number[], w: number, h: number, pad = 3) {
  if (values.length < 2) return { line: '', area: '' };
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => [
    +((i / (values.length - 1)) * w).toFixed(1),
    +(h - pad - ((v - min) / span) * (h - pad * 2)).toFixed(1),
  ]);
  const line = 'M' + pts.map((p) => p.join(' ')).join(' L');
  const area = `${line} L${w} ${h} L0 ${h} Z`;
  return { line, area };
}
