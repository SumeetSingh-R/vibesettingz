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
      // Storage is reached with the fetch Next.js had before it added its own caching, and each
      // request is told to stay out of that cache (the same two steps Netlify's own Next.js runtime takes).
      const plain = globalThis.fetch?._nextOriginalFetch ?? globalThis.fetch;
      // The storage library quietly waits five seconds and tries again, up to five times, whenever a
      // request fails. That looked like storage "hanging". Say what failed, once, so the logs show why.
      let told = false;
      const tell = (what) => { if (!told) { told = true; console.warn('Translation store request failed:', what); } };
      const watched = async (input, init) => {
        try {
          const res = await plain(input, { ...init, next: { ...init?.next, internal: true } });
          if (res.status >= 500 || res.status === 429 || res.status === 401 || res.status === 403) tell(`${init?.method ?? 'GET'} answered ${res.status}`);
          return res;
        } catch (e) { tell(`${init?.method ?? 'GET'} threw ${e?.name ?? 'Error'}: ${e?.message ?? e}`); throw e; }
      };
      // Read with the store's ordinary (eventual) consistency, as Netlify's runtime does. The worst a
      // slightly late read can do is have a line translated twice; what is saved is merged, never lost.
      const blobs = getStore({ name: 'astro-book', fetch: watched });
      await blobs.get('ping'); // throws at once when not running on Netlify
      return {
        kind: 'blobs',
        async get(key) { return (await within(blobs.get(key, { type: 'json' }), 4000, 'Reading the store')) ?? null; },
        async set(key, value) { await within(blobs.setJSON(key, value), 6000, 'Writing the store'); },
      };
    })(), 4000, 'Opening the store');
  } catch (e) {
    // Without storage, translations still work: they are kept in memory for as long as this server lives.
    if (process.env.NETLIFY || process.env.SITE_ID) console.warn('Translation store: memory only.', e?.message ?? e);
    shared = memoryStore();
  }
  return shared;
}
