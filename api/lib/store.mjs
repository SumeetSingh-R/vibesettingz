// A small key-value store for things worked out once and reused by everyone, such as translations.
// On Netlify it is Netlify Blobs (kept with the site, written only by these functions, no extra
// account or key). Anywhere else (local preview, tests) it is plain memory.
const memory = new Map();

export const memoryStore = (map = memory) => ({
  kind: 'memory',
  async get(key) { return map.has(key) ? structuredClone(map.get(key)) : null; },
  async set(key, value) { map.set(key, structuredClone(value)); },
});

/** A promise that gives up: nothing here may keep a visitor waiting on storage. */
const within = (promise, ms, what) => Promise.race([
  promise,
  new Promise((_, refuse) => setTimeout(() => refuse(new Error(`${what} took longer than ${ms} ms`)), ms)),
]);

let shared;
export async function createStore() {
  if (shared) return shared;
  try {
    shared = await within((async () => {
      const { getStore } = await import('@netlify/blobs');
      // Next.js replaces the global fetch with its own, which keeps and re-uses answers. Storage must
      // be reached with the plain one: through Next's, the first read never came back on Netlify and
      // every request for translations ran until the server gave up (502 after 36 seconds).
      const plain = globalThis.fetch?._nextOriginalFetch ?? globalThis.fetch;
      const blobs = getStore({ name: 'astro-book', consistency: 'strong', fetch: plain });
      await blobs.get('ping'); // throws at once when not running on Netlify
      return {
        kind: 'blobs',
        async get(key) { return (await within(blobs.get(key, { type: 'json' }), 4000, 'Reading the store')) ?? null; },
        async set(key, value) { await within(blobs.setJSON(key, value), 6000, 'Writing the store'); },
      };
    })(), 3000, 'Opening the store');
  } catch (e) {
    // Without storage, translations still work: they are kept in memory for as long as this server lives.
    if (process.env.NETLIFY || process.env.SITE_ID) console.warn('Translation store: memory only.', e?.message ?? e);
    shared = memoryStore();
  }
  return shared;
}
