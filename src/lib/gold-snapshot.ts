import history from '@/data/gold-history.json';
import { CLOSE_UTC_HOUR, DEFAULT_SPREAD, sessionRefs, type GoldHistory, type Point } from '@/lib/gold';

const h = history as unknown as GoldHistory;

/** What the page shows before the live feed answers: the latest stored price and the previous close. */
const last: Point = h.intraday[h.intraday.length - 1] ?? h.daily[h.daily.length - 1];
const refs = sessionRefs(h, last[0]);
// Today's trading session starts at the last 22:00 UTC (5 pm New York) close
const closeT = Math.floor((last[0] - CLOSE_UTC_HOUR * 3600) / 86400) * 86400 + CLOSE_UTC_HOUR * 3600;
const session = h.intraday.filter((p) => p[0] >= closeT).map((p) => p[1]);
export const snapshot = {
  usd: last[1],
  /** Estimated ask for the first paint: karat prices are priced from the ask */
  ask: last[1] + DEFAULT_SPREAD / 2,
  at: last[0],
  ref: refs.close,
  refOpen: refs.open,
  /** Session high and low from the stored intraday prices (the live feed replaces them) */
  high: session.length ? Math.max(...session) : null,
  low: session.length ? Math.min(...session) : null,
  updated: h.updated,
  /** Last ~30 daily closes for the inline sparkline */
  month: h.daily.slice(-30).map((p) => p[1]),
};
