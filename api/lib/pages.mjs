// What the public pages need on the server, so their HTML arrives with real content in it.
import { dailyHoroscopesAll, weekSky, weekFor } from '../../engine/src/index.mjs';

/** Today's twelve Western readings in English, for the date in Europe (the default visitor). */
export async function todaysHoroscope(now = Date.now()) {
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date(now));
  const readings = (await dailyHoroscopesAll(date)).filter((r) => r.system === 'western');
  return { system: 'western', date, readings };
}

// The sky for the week is the same for all twelve sign pages, so it is worked out once per day.
const skies = new Map();
function skyFor(date) {
  if (!skies.has(date)) {
    skies.clear(); // yesterday's is never asked for again
    skies.set(date, weekSky(date).catch((error) => { skies.delete(date); throw error; }));
  }
  return skies.get(date);
}

/** The longer text on one sign's page: the week ahead, in both systems, for the same date as todaysHoroscope(). */
export async function signWeek(sign, now = Date.now()) {
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date(now));
  const sky = await skyFor(date);
  return { western: weekFor('western', sign, sky), vedic: weekFor('vedic', sign, sky) };
}
