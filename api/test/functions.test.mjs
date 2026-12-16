import test from 'node:test';
import assert from 'node:assert/strict';
import { ROUTES, dispatch } from '../routes.mjs';

// Every endpoint is one entry in api/routes.mjs. A mistake there (a missing import, a wrong name)
// would otherwise only show once the site is live, so load the table and try each address.
test('server endpoints: all eleven are in the table and each answers a request', async () => {
  assert.deepEqual(Object.keys(ROUTES).sort(), ['/api/ask', '/api/chart', '/api/chart/preview', '/api/horoscope', '/api/i18n', '/api/match', '/api/places', '/api/push', '/api/reading', '/api/today', '/api/vibe']);
  for (const path of Object.keys(ROUTES)) {
    // The wrong method is refused by the handler itself, which shows the request reached it.
    const res = await dispatch(new Request(`http://localhost${path}`, { method: 'DELETE' }));
    assert.ok(res instanceof Response, path);
    assert.ok([400, 401, 404, 405].includes(res.status), `${path} answered ${res.status}`);
  }
  const missing = await dispatch(new Request('http://localhost/api/nothing-here'));
  assert.equal(missing.status, 404);
  assert.equal((await missing.json()).error.code, 'not_found');
  const sky = await dispatch(new Request('http://localhost/api/horoscope?system=western&date=2026-12-01'));
  assert.equal(sky.status, 200);
  assert.equal((await sky.json()).readings.length, 12);
});
