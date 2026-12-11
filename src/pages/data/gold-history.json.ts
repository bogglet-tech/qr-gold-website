import data from '@/data/gold-history.json';

/** Static copy of the price history, fetched by the Gold Rate page and the home-page teaser. */
export const GET = () =>
  new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
