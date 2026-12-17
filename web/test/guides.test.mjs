import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ashtakoot, matchSigns, moonSignPair, SIGN_PAIRINGS, SIGN_FIT, WESTERN_BANDS, VEDIC_BANDS, signGap } from '../../engine/src/match.mjs';
import { PAIRS, pairFacts, pairsWith, pairBySlug, pairTitle } from '../src/lib/pairs.mjs';
import { ALL_SIGNS, signFacts } from '../src/lib/signFacts.mjs';
import { openingLanguage, isIndiaTimeZone } from '../../config/languages.mjs';

// The pages that explain the methods must say what the engine does. Where a page types a fact instead
// of reading it from the engine, the fact is checked here.
const page = (name) => fs.readFileSync(new URL(`../src/pages/${name}.jsx`, import.meta.url), 'utf8');

test('kundli matching page: the eight tests and their points are the engine\'s', () => {
  const guide = page('Guides');
  const result = ashtakoot(10, 200);
  assert.equal(result.kootas.length, 8);
  assert.equal(result.kootas.reduce((sum, k) => sum + k.max, 0), 36);
  for (const koota of result.kootas) assert.ok(guide.includes(`['${koota.name}', ${koota.max},`), `${koota.name} is listed with ${koota.max} points`);
  assert.deepEqual(VEDIC_BANDS.map(([from]) => from), [33, 25, 18, 0]);
  for (const total of [0, 17.5, 18, 24.5, 25, 32, 33, 36]) assert.ok(VEDIC_BANDS.find(([from]) => total >= from), `a band for ${total}`);
  for (const word of ['Nadi dosha', 'Bhakoot dosha', 'Gana dosha', 'Manglik', 'kundali milan', 'guna milan', 'parihara']) assert.ok(guide.includes(word), word);
});

test('vibe score page: the points add up to 100 and the bands cover every total', () => {
  assert.equal(SIGN_PAIRINGS.reduce((sum, p) => sum + p.points, 0), 100);
  assert.equal(SIGN_FIT.length, 7);
  assert.equal(Math.max(...SIGN_FIT), SIGN_FIT[4], 'signs four apart earn the most');
  assert.equal(Math.min(...SIGN_FIT), SIGN_FIT[3], 'signs three apart earn the least');
  assert.deepEqual(WESTERN_BANDS.map(([from]) => from), [78, 66, 52, 0]);
  // The page's worked example is scored by matchSigns itself; here is the same call.
  const example = matchSigns({ sun: 1, moon: 4, venus: 2, mars: 3, rising: 5 }, { sun: 5, moon: 12, venus: 3, mars: 1, rising: 11 });
  assert.equal(example.kootas.length, 7);
  assert.equal(example.max, 100);
  assert.equal(example.total, Math.round(example.kootas.reduce((sum, r) => sum + r.score, 0)));
  // Without a rising sign the pairing is left out and the rest is shown out of 100.
  const noTime = matchSigns({ sun: 1, moon: 4, venus: 2, mars: 3, rising: null }, { sun: 5, moon: 12, venus: 3, mars: 1, rising: 11 });
  assert.equal(noTime.kootas.length, 6);
  assert.equal(noTime.max, 100);
});

test('sign pairs: twelve pages, every sign in two, each page\'s numbers from the engine', () => {
  assert.equal(PAIRS.length, 12);
  assert.equal(new Set(PAIRS.map((p) => p.slug)).size, 12);
  for (const sign of ALL_SIGNS) assert.equal(pairsWith(sign.n).length, 2, `${sign.name} is in two pairs`);
  assert.equal(pairBySlug('aries-leo').note.length > 40, true);
  assert.equal(pairBySlug('leo-aries'), null, 'one address per pair');
  assert.equal(pairTitle(pairBySlug('cancer-scorpio')), 'Cancer and Scorpio compatibility');
  for (const pair of PAIRS) {
    const f = pairFacts(pair);
    assert.equal(f.gap, signGap(pair.a, pair.b));
    assert.equal(f.points.find((r) => r.name === 'Sun with Sun').score, matchSigns({ sun: pair.a }, { sun: pair.b }).kootas[0].score, pair.slug);
    assert.deepEqual(f.moon, moonSignPair(pair.a, pair.b));
    assert.ok(f.kind.text.length > 40 && pair.note.length > 40, pair.slug);
    assert.ok(!/\u2014/.test(pair.note + f.kind.text), 'no em dash');
  }
  // A pair of Moon signs five and nine apart is a Bhakoot dosha; friends as lords cancel it.
  const ariesLeo = moonSignPair(1, 5);
  assert.equal(ariesLeo.bhakoot.score, 0);
  assert.equal(ariesLeo.bhakootDosha.cancelled, true);
  assert.equal(moonSignPair(1, 7).bhakootDosha, null);
  assert.deepEqual(moonSignPair(3, 9), moonSignPair(3, 9));
});

test('sign facts: elements, qualities and rulers as every textbook gives them', () => {
  assert.deepEqual(ALL_SIGNS.filter((s) => s.element === 'Fire').map((s) => s.name), ['Aries', 'Leo', 'Sagittarius']);
  assert.deepEqual(ALL_SIGNS.filter((s) => s.element === 'Water').map((s) => s.name), ['Cancer', 'Scorpio', 'Pisces']);
  assert.deepEqual(ALL_SIGNS.filter((s) => s.quality === 'Fixed').map((s) => s.name), ['Taurus', 'Leo', 'Scorpio', 'Aquarius']);
  assert.equal(signFacts(4).ruler, 'the Moon');
  assert.equal(signFacts(8).modernRuler, 'Pluto');
  assert.equal(signFacts(1).rashi, 'Mesha');
  assert.equal(signFacts(10).lord, 'Saturn');
  for (const s of ALL_SIGNS) assert.match(s.dates, /^\d+ \w+ to \d+ \w+$/);
});

test('guide pages: plain English, no invented claims, and no em dash', () => {
  for (const name of ['Guides', 'Compatibility']) {
    const text = page(name);
    assert.ok(!text.includes('\u2014'), `${name}: no em dash`);
    for (const claim of ['accurate', 'guarantee', 'members have', 'users have', '%  of', 'trusted by', 'rated']) assert.ok(!text.toLowerCase().includes(claim), `${name}: no "${claim}"`);
  }
});

test('opening language: Hinglish for English readers in India, the browser\'s own language otherwise', () => {
  assert.equal(isIndiaTimeZone('Asia/Kolkata'), true);
  assert.equal(isIndiaTimeZone('Asia/Calcutta'), true);
  assert.equal(isIndiaTimeZone('Europe/London'), false);
  assert.equal(isIndiaTimeZone(undefined), false);
  assert.equal(openingLanguage(['en-IN', 'en'], true), 'hg');
  assert.equal(openingLanguage(['en-GB'], false), 'en');
  assert.equal(openingLanguage(['hi-IN', 'en'], true), 'hi', 'a browser set to Hindi reads in Hindi');
  assert.equal(openingLanguage(['ta'], true), 'ta');
  assert.equal(openingLanguage(['de-DE'], true), 'hg', 'a language the site is not written in falls to the India voice');
  assert.equal(openingLanguage(['de-DE'], false), 'en');
  assert.equal(openingLanguage(['es-ES'], false), 'es');
  assert.equal(openingLanguage([], true), 'hg');
});
