import history from '@/data/gold-history.json';
import { referenceClose, type GoldHistory, type Point } from '@/lib/gold';

const h = history as unknown as GoldHistory;

/** What the page shows before the live feed answers: the latest stored price and the previous close. */
const last: Point = h.intraday[h.intraday.length - 1] ?? h.daily[h.daily.length - 1];
export const snapshot = {
  usd: last[1],
  at: last[0],
  ref: referenceClose(h.daily, last[0]),
  updated: h.updated,
  /** Last ~30 daily closes for the inline sparkline */
  month: h.daily.slice(-30).map((p) => p[1]),
};
