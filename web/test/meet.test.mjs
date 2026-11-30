import test from 'node:test';
import assert from 'node:assert/strict';
import { feetInches, HEIGHTS, ageOn, toList, blankProfile, blankPreferences, completeness, labelOf, LOOKING_FOR, FIRST_MESSAGES, limitText, waitingForReply } from '../src/lib/meet.js';

test('heights: shown in feet and inches, one inch apart', () => {
  assert.equal(feetInches(170), '5 ft 7 in');
  assert.equal(feetInches(183), '6 ft 0 in');
  assert.equal(HEIGHTS[0][1], '4 ft 6 in');
  assert.equal(HEIGHTS.at(-1)[1], '6 ft 8 in');
  assert.equal(new Set(HEIGHTS.map(([cm]) => cm)).size, HEIGHTS.length);
});

test('age: counts whole years, so a birthday later this year is not yet counted', () => {
  assert.equal(ageOn('1996-02-19', new Date(2026, 10, 27)), 30);
  assert.equal(ageOn('1996-12-19', new Date(2026, 10, 27)), 29);
  assert.equal(ageOn('2008-11-27', new Date(2026, 10, 27)), 18);
  assert.equal(ageOn('2008-11-28', new Date(2026, 10, 27)), 17);
});

test('lists typed with commas are tidied, de-duplicated and capped', () => {
  assert.deepEqual(toList(' Trekking , indie  music,, trekking,Cricket '), ['Trekking', 'indie music', 'Cricket']);
  assert.equal(toList(Array.from({ length: 20 }, (_, i) => `x${i}`).join(',')).length, 10);
  assert.deepEqual(toList(''), []);
});

test('a new profile starts from the saved birth details and is visible to everyone', () => {
  const p = blankProfile({ name: 'Asha Verma', birth_date: '1994-03-12' });
  assert.equal(p.display_name, 'Asha');
  assert.equal(p.birth_year, 1994);
  assert.equal(p.discoverable, true);
  assert.equal(p.only_liked, false);
  assert.deepEqual([p.show_religion, p.show_community, p.show_income], [true, true, true]);
  assert.deepEqual(blankPreferences().communities, [], 'open to all by default');
  assert.equal(blankPreferences().min_score, 18);
});

test('completeness: reaches 100 only when everything is filled, and names what to add next', () => {
  const empty = blankProfile({ name: 'Asha', birth_date: '1994-03-12' });
  const start = completeness(empty, 0);
  assert.equal(start.percent, 0);
  assert.equal(start.next, 'Add a clear photo of your face');
  const full = { ...empty, gender: 'woman', interested_in: 'men', about: 'I plan the trip and you get the window seat.', height_cm: 163, education: 'M.Des', work: 'UX researcher', city: 'Jaipur',
    marital_status: 'never_married', religion: 'Hindu', mother_tongue: 'Hindi', family_type: 'nuclear', diet: 'vegetarian', drinking: 'never', smoking: 'never', interests: ['a', 'b', 'c'] };
  assert.deepEqual(completeness(full, 3), { percent: 100, next: null });
  assert.equal(completeness(full, 1).percent, 90);
  assert.equal(completeness(full, 1).next, 'Add at least 3 photos');
  assert.equal(labelOf(LOOKING_FOR, 'long_term'), 'Something long-term');
});

test('message limits: the database reason becomes plain words, and other errors are left alone', () => {
  assert.match(limitText({ message: 'limit:minute' }), /Wait a minute/);
  assert.match(limitText({ message: 'limit:day' }), /tomorrow/);
  assert.match(limitText({ message: 'limit:first' }), /\{0\}/, 'names the other person');
  assert.equal(limitText({ message: 'new row violates row-level security policy' }), null);
  assert.equal(limitText(null), null);
});

test('opening messages: five are allowed until the other person replies', () => {
  const mine = (n) => Array.from({ length: n }, (_, i) => ({ id: i, sender: 'me' }));
  assert.equal(FIRST_MESSAGES, 5);
  assert.equal(waitingForReply(null, 'me'), false, 'still loading');
  assert.equal(waitingForReply([], 'me'), false);
  assert.equal(waitingForReply(mine(4), 'me'), false);
  assert.equal(waitingForReply(mine(5), 'me'), true);
  assert.equal(waitingForReply([...mine(8), { id: 'r', sender: 'them' }], 'me'), false, 'a reply lifts the limit');
});

test('completeness: a profile with fields missing or empty is counted, not a crash', () => {
  assert.deepEqual(completeness({ display_name: 'Asha', gender: 'woman', interested_in: 'men' }, 0).percent, 10);
  assert.equal(completeness({ about: null, education: null, interests: null }, 1).percent, 20);
});

test('Western first: a score out of 100 from signs alone, with the Vedic score kept beside it', async () => {
  const { matchSigns, SIGN_PAIRINGS } = await import('../../engine/src/match.mjs');
  const { scoreBetween, keysFromChart, fitsPreferences, blankPreferences, whyLines, PAIRING_ABOUT } = await import('../src/lib/meet.js');
  assert.equal(SIGN_PAIRINGS.reduce((sum, p) => sum + p.points, 0), 100, 'the pairings add up to 100');
  for (const p of SIGN_PAIRINGS) assert.ok(PAIRING_ABOUT[p.name], `"${p.name}" is explained`);

  const a = { sun: 5, moon: 1, venus: 6, mars: 9, rising: 3 };
  const twin = matchSigns(a, a);
  assert.equal(twin.total, 78, 'the same signs blend well but are not a perfect score');   // same-sign pairs score 0.9; here Venus and Mars are square
  const b = { sun: 1, moon: 9, venus: 5, mars: 2, rising: 11 };
  const ab = matchSigns(a, b);
  assert.equal(ab.total, matchSigns(b, a).total, 'both people see the same score');
  assert.equal(ab.max, 100);
  assert.ok(ab.total >= 0 && ab.total <= 100);
  assert.deepEqual(ab.kootas.map((k) => k.name), SIGN_PAIRINGS.map((p) => p.name));
  // No birth time: rising signs are left out and the score is still out of 100.
  const noTime = matchSigns(a, { ...b, rising: null });
  assert.equal(noTime.kootas.some((k) => k.name === 'Rising with Rising'), false);
  assert.equal(noTime.notes.length, 1);
  assert.ok(noTime.total <= 100);

  // Between two people: the chosen system leads, the other is kept as `other`.
  const vedicKeys = { moon_pada: 10, mars_rashi: 3, mars_house: 5, lagna_rashi: 2, time_known: true };
  const p = { user_id: 'a', gender: 'woman', keys: { ...vedicKeys, sun_sign: 5, moon_sign: 1, venus_sign: 6, mars_sign: 9, rising_sign: 3 } };
  const q = { user_id: 'b', gender: 'man', keys: { ...vedicKeys, moon_pada: 60, sun_sign: 1, moon_sign: 9, venus_sign: 5, mars_sign: 2, rising_sign: 11 } };
  const w = scoreBetween(p, q, 'western');
  assert.equal(w.system, 'western'); assert.equal(w.max, 100); assert.equal(w.other.system, 'vedic'); assert.equal(w.other.max, 36);
  const v = scoreBetween(p, q, 'vedic');
  assert.equal(v.system, 'vedic'); assert.equal(v.total, w.other.total); assert.equal(v.other.total, w.total);
  assert.equal(scoreBetween(p, q).system, 'vedic', 'Vedic unless asked otherwise');
  // Someone whose signs are not saved yet is still scored, the Vedic way.
  const old = { user_id: 'c', gender: 'man', keys: vedicKeys };
  const fallback = scoreBetween(p, old, 'western');
  assert.equal(fallback.system, 'vedic'); assert.equal(fallback.other, null);
  // The lowest score to show is kept per system, and the "why" lines work for both.
  const person = { age: 30 };
  assert.equal(fitsPreferences(person, { ...blankPreferences(), min_score_western: w.total + 1 }, w).fits, false);
  assert.equal(fitsPreferences(person, { ...blankPreferences(), min_score_western: w.total, min_score: 36 }, w).fits, true, 'the Vedic floor does not apply to a Western score');
  assert.ok(Array.isArray(whyLines(w).good));
  // Keys from a chart carry signs only.
  const chart = { timeKnown: false, vedic: { planets: [{ name: 'Moon', longitude: 40, rashiIndex: 2 }, { name: 'Mars', rashiIndex: 3, house: null }], lagna: null },
    western: { planets: [{ name: 'Sun', signIndex: 5 }, { name: 'Moon', signIndex: 3 }, { name: 'Venus', signIndex: 6 }, { name: 'Mars', signIndex: 4 }], ascendant: { signIndex: 9 } } };
  const keys = keysFromChart(chart);
  assert.deepEqual([keys.sun_sign, keys.moon_sign, keys.venus_sign, keys.mars_sign, keys.rising_sign], [5, 3, 6, 4, null], 'no rising sign without a birth time');
});
