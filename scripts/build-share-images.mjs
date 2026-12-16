// Draws the pictures shown when a link is shared (public/share-*.jpg) from the pages in scripts/share.
// It needs a browser, so it is run by hand when a picture changes, not as part of the build:
//   node scripts/build-share-images.mjs /path/to/playwright/index.mjs [/path/to/chrome]
// Give a picture a new file name when it changes: chat apps keep the old one for a long time otherwise.
import { fileURLToPath } from 'node:url';
const [, , playwrightPath, chromePath] = process.argv;
if (!playwrightPath) { console.error('Usage: node scripts/build-share-images.mjs <playwright index.mjs> [chrome]'); process.exit(1); }
const { chromium } = await import(playwrightPath);
const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const PICTURES = [['share/home.html', '../public/share-home.jpg'], ['share/vibe.html', '../public/share-vibe.jpg']];
const browser = await chromium.launch({ executablePath: chromePath, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const page = await (await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })).newPage();
for (const [from, to] of PICTURES) {
  await page.goto(`file://${here(from)}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: here(to), type: 'jpeg', quality: 92 });
  console.log(`${to.replace('../', '')} written`);
}
await browser.close();
