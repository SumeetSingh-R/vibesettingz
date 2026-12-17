// The twelve signs as the public pages describe them: plain facts every astrology book agrees on.
// Dates are for the Western (tropical) zodiac and move by a day from year to year, so pages say "about".
// The Vedic name and lord of each sign come from the engine's own tables.
import { SIGNS, RASHIS } from '../../../engine/src/constants.mjs';
import { RASHI_LORD } from '../../../engine/src/matchTables.mjs';

const ELEMENTS = ['Fire', 'Earth', 'Air', 'Water'];
const QUALITIES = ['Cardinal', 'Fixed', 'Mutable'];
const RULERS = ['Mars', 'Venus', 'Mercury', 'the Moon', 'the Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];
const MODERN = { 8: 'Pluto', 11: 'Uranus', 12: 'Neptune' };
const DATES = [
  '21 March to 19 April', '20 April to 20 May', '21 May to 20 June', '21 June to 22 July', '23 July to 22 August', '23 August to 22 September',
  '23 September to 22 October', '23 October to 21 November', '22 November to 21 December', '22 December to 19 January', '20 January to 18 February', '19 February to 20 March',
];
const NATURE = [
  'direct, quick to start, and happiest with a challenge in front of them',
  'steady, fond of comfort, and slow to change course once set',
  'curious, talkative, and in need of variety',
  'protective, moved by feeling, and attached to home and family',
  'warm, proud, and generous with attention as well as fond of receiving it',
  'careful, practical, and inclined to show care by being useful',
  'fair-minded, sociable, and in search of balance over conflict',
  'intense, private, and all in or not in at all',
  'frank, restless, and in want of room to roam and to learn',
  'disciplined, patient, and inclined to take the long view',
  'independent, led by ideas, and friendly but hard to pin down',
  'gentle, imaginative, and quick to pick up other people\'s moods',
];
const QUALITY_MEANS = { Cardinal: 'starts things', Fixed: 'holds things steady', Mutable: 'adapts' };
// The same, as a table cell and as a sentence, so each can be translated whole.
const QUALITY_NOTE = { Cardinal: 'Cardinal (starts things)', Fixed: 'Fixed (holds things steady)', Mutable: 'Mutable (adapts)' };
const QUALITY_LINE = { Cardinal: 'It is a Cardinal sign: one that starts things.', Fixed: 'It is a Fixed sign: one that holds things steady.', Mutable: 'It is a Mutable sign: one that adapts.' };

/** Everything the pages say about one sign. `n` is 1 (Aries) to 12 (Pisces). */
export function signFacts(n) {
  const i = n - 1;
  const quality = QUALITIES[i % 3];
  return {
    n, name: SIGNS[i], slug: SIGNS[i].toLowerCase(), rashi: RASHIS[i], lord: RASHI_LORD[i],
    element: ELEMENTS[i % 4], quality, qualityMeans: QUALITY_MEANS[quality], qualityNote: QUALITY_NOTE[quality], qualityLine: QUALITY_LINE[quality],
    ruler: RULERS[i], modernRuler: MODERN[n] ?? null, dates: DATES[i], nature: NATURE[i],
  };
}
export const ALL_SIGNS = SIGNS.map((_, i) => signFacts(i + 1));
