// What the public pages need on the server, so their HTML arrives with real content in it.
import { dailyHoroscopesAll } from '../../engine/src/index.mjs';

/** Today's twelve Western readings in English, for the date in Europe (the default visitor). */
export async function todaysHoroscope(now = Date.now()) {
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date(now));
  const readings = (await dailyHoroscopesAll(date)).filter((r) => r.system === 'western');
  return { system: 'western', date, readings };
}
