// Draws the picture shown when a blog post's link is shared: public/blog/<slug>.jpg, 1200 x 630, with
// the post's title on it and everything that matters inside the middle 630 x 630, because many apps
// crop the picture to a square. One picture per post in the plan.
// It needs a browser, so it is run by hand when a title changes or a post is added, not as part of the build:
//   node scripts/build-blog-images.mjs /path/to/playwright/index.mjs [/path/to/chrome]
import { fileURLToPath } from 'node:url';
import { SCHEDULE } from '../web/src/lib/blog/schedule.mjs';
import { POSTS } from '../web/src/lib/blog/posts.mjs';

const [, , playwrightPath, chromePath] = process.argv;
if (!playwrightPath) { console.error('Usage: node scripts/build-blog-images.mjs <playwright index.mjs> [chrome]'); process.exit(1); }
const { chromium } = await import(playwrightPath);
const here = (path) => fileURLToPath(new URL(path, import.meta.url));

// The small drawing above the title, by the post's motif.
const MOTIFS = {
  rings: '<g fill="none" stroke-width="7"><circle r="78" stroke="#8e6ce6"/><circle r="52" stroke="#e79c7c"/><circle r="26" stroke="#6a48c6"/></g>',
  bars: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<rect x="${-124 + (n - 1) * 32}" y="${78 - n * 19}" width="24" height="${n * 19}" rx="7" fill="${n % 2 ? '#8e6ce6' : '#e79c7c'}"/>`).join(''),
  wheels: `<g fill="none" stroke-width="7"><circle r="78" stroke="#8e6ce6"/><circle r="50" stroke="#e79c7c"/>${Array.from({ length: 12 }, (_, i) => { const a = (i * 30 * Math.PI) / 180; const b = ((i * 30 + 24) * Math.PI) / 180; return `<line x1="${50 * Math.cos(b)}" y1="${-50 * Math.sin(b)}" x2="${78 * Math.cos(a)}" y2="${-78 * Math.sin(a)}" stroke="#6a48c6" stroke-width="3"/>`; }).join('')}</g>`,
  biwheel: '<g fill="none" stroke-width="7"><circle r="78" stroke="#8e6ce6"/><circle r="48" stroke="#e79c7c"/><line x1="-72" y1="-28" x2="42" y2="24" stroke="#2e7d5b"/><line x1="56" y1="-54" x2="-30" y2="38" stroke="#6a48c6"/></g><circle cx="-72" cy="-28" r="10" fill="#fff" stroke="#8e6ce6" stroke-width="4"/><circle cx="42" cy="24" r="10" fill="#fff" stroke="#e79c7c" stroke-width="4"/><circle cx="56" cy="-54" r="10" fill="#fff" stroke="#8e6ce6" stroke-width="4"/><circle cx="-30" cy="38" r="10" fill="#fff" stroke="#e79c7c" stroke-width="4"/>',
  kundli: '<g fill="#fff" stroke="#6a48c6" stroke-width="5" stroke-linejoin="round"><rect x="-78" y="-78" width="156" height="156" rx="4"/><path d="M-78 -78 L78 78 M78 -78 L-78 78 M0 -78 L78 0 L0 78 L-78 0 Z" fill="none"/></g>',
};
const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const page = (title, motif) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="stylesheet" href="file://${here('share/share.css')}">
<style>
  .middle { padding: 0 18px; }
  .art { width: 300px; height: 176px; }
  .title { font-weight: 700; font-size: ${title.length > 52 ? 46 : title.length > 40 ? 52 : 58}px; line-height: 1.14; letter-spacing: -0.01em; margin-top: 22px; text-wrap: balance; }
  .brand { font-weight: 700; font-size: 34px; color: #5a3bb3; margin-top: 30px; }
</style></head><body>
  <div class="middle">
    <svg class="art" viewBox="-150 -88 300 176" aria-hidden="true">${MOTIFS[motif] ?? MOTIFS.rings}</svg>
    <p class="title">${esc(title)}</p>
    <p class="brand">vibesettinz</p>
  </div>
</body></html>`;

const browser = await chromium.launch({ executablePath: chromePath, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const tab = await (await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })).newPage();
for (const post of SCHEDULE) {
  const text = POSTS[post.slug];
  if (!text) continue;
  await tab.goto(`file://${here('share/share.css')}`); // a file page, so the font files beside it may be read
  await tab.setContent(page(post.title, text.motif), { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  const fits = await tab.evaluate(() => { const m = document.querySelector('.middle'); return m.scrollHeight <= 630 && [...m.children].every((el) => { const r = el.getBoundingClientRect(); return r.left >= 285 && r.right <= 915; }); });
  if (!fits) { console.error(`${post.slug}: the title does not fit inside the middle square`); process.exitCode = 1; }
  await tab.screenshot({ path: here(`../public/blog/${post.slug}.jpg`), type: 'jpeg', quality: 90 });
}
await browser.close();
console.log(`${SCHEDULE.filter((p) => POSTS[p.slug]).length} pictures written to public/blog`);
