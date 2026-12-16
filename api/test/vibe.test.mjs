import test from 'node:test';
import assert from 'node:assert/strict';
import { handleVibe, handlePush } from '../lib/handlers.mjs';
import { pushText, CITY_KIND } from '../lib/push.mjs';
import { ApiError } from '../lib/http.mjs';
import { computeChart } from '../../engine/src/index.mjs';
import { keysFromChart, scoreBetween, whyLines } from '../../web/src/lib/meet.js';

// The first look someone with no account gets from a vibe check link, and the alert when a city opens.

const VISITOR = { date: '1996-07-14', time: '09:30', timezone: 'Asia/Kolkata', latitude: 21.17, longitude: 72.83 };
const SENDER = { date: '1994-03-12', time: '08:20', timezone: 'Asia/Kolkata', latitude: 26.91, longitude: 75.79 };
const CODE = 'neil4vibe8check';
const post = (path, body, token = null) => new Request(`https://example.test${path}`, { method: 'POST', headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) });
const senderKeys = async () => keysFromChart(await computeChart(SENDER));

async function fakes({ sender, fail = null } = {}) {
  const seen = { tokens: [], codes: [] };
  const person = sender === undefined ? { name: 'Neil', gender: 'man', keys: await senderKeys() } : sender;
  const createDb = (token) => { seen.tokens.push(token); return { async inviteTeaser(code) { seen.codes.push(code); if (fail) throw fail; return person; } }; };
  return { seen, deps: { createDb } };
}

test('vibe: a visitor with no account gets the real score and nothing behind it', async () => {
  const { seen, deps } = await fakes();
  const res = await handleVibe(post('/api/vibe', { code: CODE, ...VISITOR }), deps);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('cache-control'), 'no-store');
  const body = await res.json();
  // The headline only: no reasons, no test-by-test scores, none of the sender's chart facts.
  assert.deepEqual(Object.keys(body).sort(), ['band', 'care', 'max', 'name', 'strengths', 'system', 'tests', 'total']);
  assert.deepEqual(seen.tokens, [null], 'asked as a visitor, with no sign-in');
  assert.deepEqual(seen.codes, [CODE]);

  // It is the same score the two of them see once the visitor has an account, whatever id that account gets.
  const mine = keysFromChart(await computeChart(VISITOR));
  const theirs = await senderKeys();
  for (const id of ['00000000-0000-4000-8000-000000000000', 'ffffffff-ffff-4fff-8fff-ffffffffffff']) {
    const later = scoreBetween({ user_id: id, gender: null, keys: mine }, { user_id: '88888888-8888-4888-8888-888888888888', gender: 'man', keys: theirs });
    assert.equal(body.total, later.total);
    assert.equal(body.max, 36);
    assert.equal(body.band, later.band);
    assert.equal(body.strengths, whyLines(later).good.length);
    assert.equal(body.tests, 8);
  }
  assert.equal(body.name, 'Neil');
});

test('vibe: the Western score on request, a capital-letter code, and no birth time', async () => {
  const { seen, deps } = await fakes();
  const body = await (await handleVibe(post('/api/vibe', { code: ` ${CODE.toUpperCase()} `, system: 'western', ...VISITOR, time: '' }), deps)).json();
  assert.equal(body.system, 'western');
  assert.equal(body.max, 100);
  assert.deepEqual(seen.codes, [CODE]);
});

test('vibe: a link that has ended, a link that is not one, and details that cannot be a birth', async () => {
  const gone = await fakes({ sender: null });
  assert.equal((await handleVibe(post('/api/vibe', { code: CODE, ...VISITOR }), gone.deps)).status, 404);

  const never = await fakes();
  assert.equal((await handleVibe(post('/api/vibe', { code: 'not a code', ...VISITOR }), never.deps)).status, 404);
  assert.equal((await handleVibe(post('/api/vibe', { ...VISITOR }), never.deps)).status, 404);
  assert.deepEqual(never.seen.codes, [], 'the database is not asked about something that cannot be a link');

  const bad = await fakes();
  assert.equal((await handleVibe(post('/api/vibe', { code: CODE, ...VISITOR, date: '14-07-1996' }), bad.deps)).status, 400);
  assert.equal((await handleVibe(post('/api/vibe', { code: CODE, ...VISITOR, latitude: 126 }), bad.deps)).status, 400);
  assert.deepEqual(bad.seen.codes, [], 'a link is not counted as opened until the details make a chart');
  assert.equal((await handleVibe(new Request('https://example.test/api/vibe'), bad.deps)).status, 405);

  const noChart = await fakes({ sender: { name: 'Neil', gender: null, keys: null } });
  assert.equal((await handleVibe(post('/api/vibe', { code: CODE, ...VISITOR }), noChart.deps)).status, 409);

  const tooMany = await fakes({ fail: new ApiError(429, 'limit_reached', 'This link has been opened too many times. Ask for a new one.') });
  assert.equal((await handleVibe(post('/api/vibe', { code: CODE, ...VISITOR }), tooMany.deps)).status, 429);
});

test('a pair that is not a man and a woman gets one score, the same from either side and under any ids', async () => {
  const a = keysFromChart(await computeChart(VISITOR));
  const b = await senderKeys();
  const totals = new Set();
  for (const [idA, idB] of [['a', 'b'], ['b', 'a'], ['visitor', 'sender'], ['zzz', '111']]) {
    totals.add(scoreBetween({ user_id: idA, gender: null, keys: a }, { user_id: idB, gender: 'woman', keys: b }).total);
    totals.add(scoreBetween({ user_id: idB, gender: 'woman', keys: b }, { user_id: idA, gender: null, keys: a }).total);
  }
  assert.equal(totals.size, 1);
});

// ---------- the alert when a city opens ----------

const SUBS = [{ endpoint: 'https://push.example.test/a', p256dh: 'k1', auth: 'a1', language: 'en' }, { endpoint: 'https://push.example.test/b', p256dh: 'k2', auth: 'a2', language: 'hi' }];
function pushFakes({ target = { city: 'Surat', subs: SUBS }, configured = true } = {}) {
  const seen = { cities: [], sent: [], people: [] };
  const createDb = (token) => ({
    async getUserId() { if (token !== 'good') throw new ApiError(401, 'not_signed_in', 'Your session has expired. Sign in again.'); return 'me'; },
    async pushTargetsCity(city) { seen.cities.push(city); return target; },
    async pushTargets(to, kind) { seen.people.push([to, kind]); return null; },
    async pushGone() {},
  });
  const push = { configured, publicKey: configured ? 'PUBLIC' : null, async send(sub, payload) { seen.sent.push([sub.endpoint, payload]); } };
  return { seen, deps: { createDb, push } };
}

test('push: when a city opens, every member there with alerts on is told, in their own language', async () => {
  const { seen, deps } = pushFakes();
  const res = await handlePush(post('/api/push', { kind: CITY_KIND, city: 'Surat, India' }, 'good'), deps);
  assert.deepEqual(await res.json(), { configured: true, sent: 2 });
  assert.deepEqual(seen.cities, ['Surat, India']);
  assert.deepEqual(seen.people, [], 'it is asked for by city, never person by person');
  assert.equal(seen.sent[0][1].body, 'Vibe match is now open in Surat');
  assert.equal(seen.sent[0][1].url, '/discover');
  assert.match(seen.sent[1][1].body, /\p{Script=Devanagari}/u);
  assert.match(seen.sent[1][1].body, /Surat/);
  assert.equal(pushText(CITY_KIND, { name: 'Berlin' }).tag, 'city_open:');
});

test('push: a city that has not just opened sends nothing, and the request needs a city and a sign-in', async () => {
  const quiet = pushFakes({ target: null });
  assert.deepEqual(await (await handlePush(post('/api/push', { kind: CITY_KIND, city: 'Surat' }, 'good'), quiet.deps)).json(), { configured: true, sent: 0 });
  assert.deepEqual(quiet.seen.sent, []);
  const { deps } = pushFakes();
  assert.equal((await handlePush(post('/api/push', { kind: CITY_KIND }, 'good'), deps)).status, 400);
  assert.equal((await handlePush(post('/api/push', { kind: CITY_KIND, city: 'Surat' }, 'stale'), deps)).status, 401);
  const off = pushFakes({ configured: false });
  assert.deepEqual(await (await handlePush(post('/api/push', { kind: CITY_KIND, city: 'Surat' }, 'good'), off.deps)).json(), { configured: false, sent: 0 });
  assert.deepEqual(off.seen.cities, [], 'with alerts not set up, the opening is not used up');
});
