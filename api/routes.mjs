// Every server endpoint, by address. The Next.js route in app/api/[...path]/route.js hands each
// request to this table, and the handlers are the same ones the tests call directly.
import { handleChart, handleMatch, handleHoroscope, handlePlaces, handlePreview, handleReading, handleToday, handleAsk, handleI18n, handlePush, handleVibe } from './lib/handlers.mjs';
import { createPush } from './lib/push.mjs';
import { translator, loadCatalog } from './lib/i18n.mjs';
import { createAi } from './lib/ai.mjs';
import { createDb } from './lib/db.mjs';

let dataset;
const loadPlaces = async () => (dataset ??= (await import('./data/places.generated.mjs')).default);

export const ROUTES = {
  '/api/chart': (req) => handleChart(req, { createDb }),
  '/api/chart/preview': (req) => handlePreview(req),
  '/api/vibe': (req) => handleVibe(req, { createDb }),
  '/api/match': (req) => handleMatch(req, { createDb, translator }),
  '/api/horoscope': (req) => handleHoroscope(req, { translator }),
  '/api/i18n': (req) => handleI18n(req, { translator, loadCatalog }),
  '/api/places': (req) => handlePlaces(req, { loadPlaces }),
  '/api/reading': (req) => handleReading(req, { createDb, ai: createAi(), translator }),
  '/api/today': (req) => handleToday(req, { createDb, ai: createAi(), translator }),
  '/api/ask': (req) => handleAsk(req, { createDb, ai: createAi() }),
  '/api/push': (req) => handlePush(req, { createDb, push: createPush() }),
};

/** Answer a request to /api/…, or say plainly that there is no such endpoint. */
export function dispatch(req) {
  const path = new URL(req.url).pathname.replace(/\/+$/, '');
  const handler = ROUTES[path];
  if (handler) return handler(req);
  return new Response(JSON.stringify({ error: { code: 'not_found', message: 'There is no such endpoint.' } }), { status: 404, headers: { 'content-type': 'application/json; charset=utf-8' } });
}
