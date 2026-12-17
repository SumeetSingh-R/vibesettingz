// First thing the prototype runs: from here on, every request the app makes is answered by the
// stand-in backend in this page. Nothing leaves the browser.
import { answer } from './backend.js';

// A fresh sample world also forgets the language picked in an earlier version of the prototype, so it opens in English.
try {
  if (localStorage.getItem('astrobook.prototype.world') !== '4') {
    for (const key of Object.keys(localStorage)) if (key === 'reading.language' || key.startsWith('ab.i18n.')) localStorage.removeItem(key);
    localStorage.setItem('astrobook.prototype.world', '4');
  }
} catch { /* storage unavailable: nothing was remembered anyway */ }

// (Only in a browser: under Next.js this file is also read once on the server, where there is nothing to stand in for.)
if (typeof window !== 'undefined') {
  const real = window.fetch.bind(window);
  window.fetch = async (input, init) => (await answer(input, init)) ?? real(input, init);
}

// What the app should say and do where it would normally use its own web address.
// `region` stands in for where the visitor is ('europe' or 'india'): the prototype's strip can switch it.
let region = 'europe';
try { region = localStorage.getItem('astrobook.prototype.region') === 'india' ? 'india' : 'europe'; } catch { /* Europe */ }
// `blog` switches on the Blog link in the header and footer. The live site has no blog pages yet, so it stays off there.
globalThis.ASTRO_BOOK_SITE = { origin: 'https://www.vibesettinz.com', reloadAt: null, region, blog: true };
