// Builds the numbers the clickable prototype needs, with the real engine, so the vibe scores and
// horoscopes in it are genuine results for made-up people. Run by `npm run build:demo`.
// Everyone here is fictional: first names, cities and birth details were invented for the prototype.
import { readFileSync, writeFileSync } from 'node:fs';
import { computeChart, dailyHoroscopesAll, personalDayWestern, weekSky, weekFor } from '../engine/src/index.mjs';
import { keysFromChart } from '../web/src/lib/meet.js';

const at = (date, time, latitude, longitude, timezone = 'Asia/Kolkata') => computeChart({ date, time, timezone, latitude, longitude });
const PEOPLE = [
  ['p1', 'Dev', '1995-05-03', '11:30', 21.17, 72.83],
  ['p2', 'Arjun', '1992-09-21', '06:45', 23.03, 72.58],
  ['p3', 'Ishaan', '1994-01-15', '22:10', 22.72, 75.86],
  ['p4', 'Kunal', '1997-07-08', '14:05', 18.52, 73.86],
  ['p5', 'Neil', '1996-11-27', '03:40', 12.97, 77.59],
  ['p6', 'Harman', '1997-03-30', '09:15', 30.73, 76.78],
  ['p7', 'Kabir', '1993-12-02', '17:50', 19.08, 72.88],
  ['p8', 'Mehul', '1996-08-19', '05:25', 26.91, 75.79],
  ['p9', 'Lukas', '1995-04-12', '08:20', 52.52, 13.405, 'Europe/Berlin'],
  ['p10', 'Mateo', '1993-10-05', '19:40', 40.4168, -3.7038, 'Europe/Madrid'],
  ['p11', 'Tom', '1996-06-23', '02:15', 53.3498, -6.2603, 'Europe/Dublin'],
];
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
const keys = {};
for (const [id, , date, time, lat, lng, zone] of PEOPLE) keys[id] = keysFromChart(await at(date, time, lat, lng, zone));
const all = await dailyHoroscopesAll(today);
// Today's vibe the Western way, for the sample member's own chart: the engine's facts and its fixed-line reading.
const sample = JSON.parse(readFileSync(new URL('../web/src/demo/fixtures.json', import.meta.url), 'utf8')).chart.chart;
const { ruleReading, ...westernDay } = await personalDayWestern(sample, today, { timezone: 'Europe/London' });
// The week ahead for each sign's own page, in both systems, as the live site works it out.
const sky = await weekSky(today);
const week = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [i + 1, { western: weekFor('western', i + 1, sky), vedic: weekFor('vedic', i + 1, sky) }]));
const out = { builtOn: today, keys, week, horoscope: { vedic: all.filter((r) => r.system === 'vedic'), western: all.filter((r) => r.system === 'western') }, todayWestern: { day: westernDay, reading: { ...ruleReading, source: 'rules' } } };
writeFileSync(new URL('../web/src/demo/generated.json', import.meta.url), JSON.stringify(out));
console.log(`demo data: ${PEOPLE.length} people, horoscope for ${today}`);
process.exit(0);
