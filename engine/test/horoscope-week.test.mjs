import test from 'node:test';
import assert from 'node:assert/strict';
import { weekSky, weekFor, dailyHoroscope } from '../src/index.mjs';

test('the week ahead: seven days, each line agreeing with that day\'s own reading', async () => {
  const sky = await weekSky('2026-12-17');
  assert.equal(sky.days.length, 7);
  assert.equal(sky.days[0].date, '2026-12-17');
  assert.equal(sky.before.date, '2026-12-16');
  assert.equal(sky.days[6].date, '2026-12-23');
  for (const system of ['western', 'vedic']) {
    for (const sign of [1, 6, 12]) {
      const week = weekFor(system, sign, sky);
      assert.equal(week.days.length, 7);
      for (const day of [week.days[0], week.days[4]]) {
        const reading = await dailyHoroscope(day.date, system, sign);
        assert.equal(day.title, reading.content.title);
        assert.equal(day.house, reading.content.moon.houseFromSign);
        assert.equal(day.moonSign, reading.content.moon.sign);
        assert.ok(reading.content.text.startsWith(day.line), 'the line is how that reading opens');
        assert.ok(day.line.length > 20 && /[.!?]$/.test(day.line));
      }
    }
  }
});

test('the week ahead: sign changes are real ones, and the house is counted from the reader\'s sign', async () => {
  const sky = await weekSky('2026-12-17');
  const aries = weekFor('western', 1, sky);
  // The Sun enters Capricorn at the December solstice (21 December 2026, evening UTC).
  const solstice = aries.changes.find((c) => c.planet === 'Sun' && c.kind === 'sign');
  assert.equal(solstice.sign, 'Capricorn');
  assert.equal(solstice.date, '2026-12-22');
  assert.equal(solstice.house, 10, 'Capricorn is the tenth sign from Aries');
  assert.equal(weekFor('western', 10, sky).changes.find((c) => c.planet === 'Sun').house, 1);
  for (const c of aries.changes) assert.ok(['sign', 'retrograde', 'direct'].includes(c.kind));
  assert.throws(() => weekFor('chinese', 1, sky));
});
