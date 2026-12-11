/**
 * Gold-rate maths shared by the build (first paint) and the browser (live updates).
 *
 * Everything starts from one number: the gold spot price in US dollars per troy ounce.
 * The Qatari riyal is pegged to the dollar (3.64), so QAR prices need no FX feed.
 */

export const QAR_PER_USD = 3.64;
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

export const karats = [
  { id: 24, purity: 24 / 24 },
  { id: 22, purity: 22 / 24 },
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
