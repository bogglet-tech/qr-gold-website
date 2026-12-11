/**
 * Refreshes src/data/gold-history.json — the price history behind the Gold Rate page charts.
 *
 *   node scripts/update-gold-history.mjs
 *
 * Source: Yahoo Finance chart data for COMEX gold futures (GC=F), the only free feed that has long
 * history. Futures trade a little above spot, so every value is scaled by (live spot / latest futures)
 * to line the charts up with the live spot price the site shows. Prices are stored in USD per troy
 * ounce; the pages convert to QAR (see QAR_PER_USD in src/lib/gold.ts) in the browser.
 *
 * A scheduled GitHub Action (.github/workflows/gold-history.yml) runs this daily and commits the file.
 */
import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data/gold-history.json');
const HEADERS = { 'User-Agent': 'Mozilla/5.0 (compatible; qrgold-history/1.0)' };

async function json(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers: HEADERS });
      if (res.ok) return await res.json();
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
  }
  throw new Error(`Could not fetch ${url}`);
}

const chart = async (range, interval) => {
  const data = await json(`https://query1.finance.yahoo.com/v8/finance/chart/GC=F?range=${range}&interval=${interval}`);
  const r = data.chart.result[0];
  const close = r.indicators.quote[0].close;
  const pts = r.timestamp.map((t, i) => [t, close[i]]).filter((p) => p[1] != null && p[1] > 0);
  return { pts, last: r.meta.regularMarketPrice };
};

const [daily, intraday] = await Promise.all([chart('25y', '1d'), chart('5d', '15m')]);

let basis = 1;
try {
  const spot = await json('https://api.gold-api.com/price/XAU');
  const b = spot.price / intraday.last;
  if (b > 0.95 && b < 1.05) basis = b;
} catch {
  console.warn('Spot price unavailable — storing raw futures prices');
}

const scale = (pts) => pts.map(([t, v]) => [t, +(v * basis).toFixed(2)]);

const history = {
  updated: new Date().toISOString(),
  source: 'COMEX gold futures (GC=F) daily closes, scaled to spot',
  basis: +basis.toFixed(5),
  daily: scale(daily.pts),
  intraday: scale(intraday.pts),
};

await mkdir(dirname(out), { recursive: true });
await writeFile(out, JSON.stringify(history));
console.log(`gold-history.json: ${history.daily.length} daily + ${history.intraday.length} intraday points, basis ${history.basis}`);
