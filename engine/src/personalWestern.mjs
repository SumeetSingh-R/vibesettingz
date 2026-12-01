// A day read against one person's birth chart, the Western way (tropical zodiac).
// Nothing here borrows from the Vedic reading: no nakshatra, no dasha, no Sade Sati.
//   - The house of the birth chart that today's Moon is passing through sets the theme of the day.
//     With a birth time these are the chart's own houses; without one, houses are counted by sign
//     from the Sun sign.
//   - The Moon's phase.
//   - The closest angle today's Moon makes to a planet in the birth chart, if any.
//   - Where the Sun (about a month a house), Jupiter (about a year) and Saturn (two to three years) are.
import { dailyTransits } from './horoscope.mjs';
import { SIGNS, ENGINE_VERSION } from './constants.mjs';
import { norm360 } from './vedic.mjs';
import { HOUSE_THEMES, TONE_LINES, MERCURY_RETROGRADE_LINE } from './horoscopeText.mjs';

export const WESTERN_HOUSE_TOPICS = [
  'you, your body and how you come across',
  'money, belongings and what you value',
  'talking, learning, siblings and short trips',
  'home, family and where you come from',
  'romance, play, creativity and children',
  'daily work, routines and health habits',
  'partners and close one-to-one relationships',
  'shared money, trust and deep change',
  'travel, study and the bigger picture',
  'career, standing and long-term goals',
  'friends, groups and hopes for the future',
  'rest, privacy and time alone',
];

export const MOON_PHASES = [
  { key: 'new', name: 'New Moon', line: 'It is a New Moon, a quiet start: a good day to set one intention instead of forcing results.' },
  { key: 'waxing_crescent', name: 'Waxing crescent', line: 'The Moon is a growing crescent, so small first steps taken now tend to build.' },
  { key: 'first_quarter', name: 'First quarter', line: 'The Moon is at its first quarter, a point of decision: choose, then act.' },
  { key: 'waxing_gibbous', name: 'Waxing gibbous', line: 'The Moon is nearly full, a time to refine and finish what you began.' },
  { key: 'full', name: 'Full Moon', line: 'It is a Full Moon, so feelings are out in the open: good for honest talk, less so for hasty reactions.' },
  { key: 'waning_gibbous', name: 'Waning gibbous', line: 'The Moon has just passed full, a time to share what you have learned and say thank you.' },
  { key: 'last_quarter', name: 'Last quarter', line: 'The Moon is at its last quarter, a good moment to drop what is not working.' },
  { key: 'waning_crescent', name: 'Waning crescent', line: 'The Moon is a thin, fading crescent: rest, tidy up and let things end before the next start.' },
];

// The angles looked for between today's Moon and the birth chart. The Moon moves about half a degree
// an hour, so these orbs keep the angle to roughly the day it is exact.
const DAY_ASPECTS = [
  { type: 'Conjunction', angle: 0, orb: 6 },
  { type: 'Sextile', angle: 60, orb: 4 },
  { type: 'Square', angle: 90, orb: 5 },
  { type: 'Trine', angle: 120, orb: 5 },
  { type: 'Opposition', angle: 180, orb: 6 },
];
const ASPECT_PLANETS = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
export const PLANET_AREAS = {
  Sun: 'your confidence and sense of purpose',
  Moon: 'your feelings and need for comfort',
  Mercury: 'how you think and talk',
  Venus: 'affection and what you enjoy',
  Mars: 'your drive and your temper',
  Jupiter: 'optimism and good fortune',
  Saturn: 'duty and self-discipline',
};
/** Whether an angle is read as easy or tense. A conjunction takes its nature from the planet met. */
export function aspectNature(type, planet) {
  if (type === 'Trine' || type === 'Sextile') return 'easy';
  if (type === 'Square' || type === 'Opposition') return 'tense';
  return planet === 'Mars' || planet === 'Saturn' ? 'tense' : 'easy';
}

const separation = (a, b) => { const d = Math.abs(norm360(a) - norm360(b)); return d > 180 ? 360 - d : d; };
const signOf = (lon) => Math.min(11, Math.floor(norm360(lon) / 30)) + 1;

/** Which house of the birth chart a point in the sky falls in. */
export function houseOf(western, longitude) {
  const lon = norm360(longitude);
  if (western.houses) {
    for (let h = 0; h < 12; h++) {
      const from = norm360(western.houses[h].cusp);
      const width = norm360(western.houses[(h + 1) % 12].cusp - from);
      if (norm360(lon - from) < width) return h + 1;
    }
    return 1;
  }
  const sun = western.planets.find((p) => p.name === 'Sun');
  return ((signOf(lon) - signOf(sun.longitude) + 12) % 12) + 1;
}

/** The Moon's phase from how far it is ahead of the Sun. */
export function moonPhase(sunLongitude, moonLongitude) {
  const ahead = norm360(moonLongitude - sunLongitude);
  return { ...MOON_PHASES[Math.floor(((ahead + 22.5) % 360) / 45)], ahead };
}

/**
 * @param {object} chart  a chart from computeChart()
 * @param {string} date   'YYYY-MM-DD'
 * @param {object} [opts] { timezone = 'Europe/London' }
 */
export async function personalDayWestern(chart, date, opts = {}) {
  // Read at midday where the person is, the middle of their waking day.
  const transits = await dailyTransits(date, { timezone: opts.timezone ?? 'Europe/London', time: '12:00' });
  const w = chart.western;
  const sky = transits.planets;
  const basis = w.houses ? 'houses' : 'sun';
  const place = (name) => ({ sign: SIGNS[signOf(sky[name].tropical) - 1], house: houseOf(w, sky[name].tropical) });

  const moon = place('Moon');
  const phase = moonPhase(sky.Sun.tropical, sky.Moon.tropical);

  let aspect = null;
  for (const planet of ASPECT_PLANETS) {
    const natal = w.planets.find((p) => p.name === planet);
    if (!natal) continue;
    const apart = separation(sky.Moon.tropical, natal.longitude);
    for (const a of DAY_ASPECTS) {
      const orb = Math.abs(apart - a.angle);
      if (orb <= a.orb && (!aspect || orb < aspect.orb)) aspect = { planet, type: a.type, nature: aspectNature(a.type, planet), orb: Math.round(orb * 10) / 10, area: PLANET_AREAS[planet] };
    }
  }

  const score = (transits.tone === 'supportive' ? 1 : transits.tone === 'demanding' ? -1 : 0) + (aspect ? (aspect.nature === 'easy' ? 1 : -1) : 0);
  const tone = score >= 1 ? 'supportive' : score <= -1 ? 'demanding' : 'steady';

  const theme = HOUSE_THEMES[moon.house];
  const n = Math.floor(Date.parse(`${date}T00:00:00Z`) / 86400000);
  const natalSun = w.planets.find((p) => p.name === 'Sun');
  const pick = (list) => list[(n + signOf(natalSun.longitude)) % list.length];
  // Two of the first-house lines say "the Moon is in your sign", which is only true when houses are counted from the Sun sign.
  const bodies = moon.house === 1 && basis === 'houses' ? theme.body.slice(2) : theme.body;
  const aspectLine = aspect
    ? (aspect.nature === 'easy'
      ? `The Moon makes an easy angle to your ${aspect.planet} today, which helps with ${aspect.area}.`
      : `The Moon makes a tense angle to your ${aspect.planet} today, so go a little slower with ${aspect.area}.`)
    : null;
  const parts = [pick(bodies), aspectLine, phase.line, pick(TONE_LINES[tone])].filter(Boolean);
  if (sky.Mercury.retrograde) parts.push(MERCURY_RETROGRADE_LINE);

  return {
    system: 'western',
    date,
    engineVersion: ENGINE_VERSION,
    timeKnown: chart.timeKnown,
    tone,
    moon: { ...moon, basis },
    theme: { house: moon.house, basis, topics: WESTERN_HOUSE_TOPICS[moon.house - 1], title: theme.title, focus: theme.focus },
    moonPhase: { key: phase.key, name: phase.name },
    aspect,
    sun: place('Sun'),
    jupiter: place('Jupiter'),
    saturn: place('Saturn'),
    sky: { tone: transits.tone, highlights: transits.highlights, mercuryRetrograde: sky.Mercury.retrograde },
    // A plain reading built from fixed lines. Used when the AI model is not available.
    ruleReading: { title: theme.title, text: parts.join(' '), goodFor: theme.focus.join(', '), takeCare: null },
  };
}

const ordinal = (n) => `${n}${['th', 'st', 'nd', 'rd'][n % 10 < 4 && Math.floor(n / 10) !== 1 ? n % 10 : 0]}`;

/** The day's facts as compact text for an AI prompt. */
export function westernDayToText(d) {
  const weekday = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date(`${d.date}T12:00:00Z`).getUTCDay()];
  const how = d.moon.basis === 'houses' ? 'of the birth chart' : 'counted from the Sun sign, because the birth time is unknown';
  const lines = [
    `Date: ${d.date} (${weekday}).`,
    `Today's Moon: in ${d.moon.sign}, passing through the ${ordinal(d.moon.house)} house ${how}: the house of ${d.theme.topics}. This sets the theme of the day.`,
    `Moon phase: ${d.moonPhase.name}.`,
  ];
  const link = { Conjunction: 'joins', Sextile: 'makes a sextile to', Square: 'makes a square to', Trine: 'makes a trine to', Opposition: 'stands opposite' };
  if (d.aspect) lines.push(`Closest angle today: the Moon ${link[d.aspect.type]} the birth ${d.aspect.planet} (${d.aspect.nature === 'easy' ? 'an easy' : 'a tense'} angle), which stands for ${d.aspect.area}.`);
  else lines.push('The Moon makes no close angle to the birth planets today.');
  lines.push(`Overall tone of the day by these tests: ${d.tone}.`);
  lines.push(`The Sun is in ${d.sun.sign}, in the ${ordinal(d.sun.house)} house (${WESTERN_HOUSE_TOPICS[d.sun.house - 1]}): the focus of this month.`);
  lines.push(`Jupiter is in ${d.jupiter.sign}, in the ${ordinal(d.jupiter.house)} house (${WESTERN_HOUSE_TOPICS[d.jupiter.house - 1]}): about a year of growth there.`);
  lines.push(`Saturn is in ${d.saturn.sign}, in the ${ordinal(d.saturn.house)} house (${WESTERN_HOUSE_TOPICS[d.saturn.house - 1]}): two to three years of steady effort there.`);
  if (d.sky.highlights.length) lines.push(`In the sky today: ${d.sky.highlights.join('; ')}.`);
  return lines.join('\n');
}

/** The birth chart's Western facts as compact text for an AI prompt. */
export function westernFactsToText(chart) {
  const w = chart.western;
  const lines = ['Western birth chart, tropical zodiac.'];
  if (w.ascendant) lines.push(`Rising sign (ascendant): ${w.ascendant.name ?? w.ascendant.sign}. Houses: ${w.houseSystem === 'P' || !w.houseSystem ? 'Placidus' : w.houseSystem}.`);
  else lines.push('Birth time unknown: there is no rising sign and no houses.');
  for (const p of w.planets) lines.push(`${p.name}: ${p.sign}${p.house ? `, ${ordinal(p.house)} house` : ''}${p.retrograde ? ', retrograde' : ''}.`);
  const tight = [...w.aspects].sort((a, b) => a.orb - b.orb).slice(0, 6);
  if (tight.length) lines.push(`Closest angles in the birth chart: ${tight.map((a) => `${a.a} ${a.type.toLowerCase()} ${a.b}`).join('; ')}.`);
  return lines.join('\n');
}
