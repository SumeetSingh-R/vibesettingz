import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { pageMeta, SHARE_IMAGES, SITE_NAME, SITE_URL, TAGLINE, PUBLIC_PAGES, pageUrl, ORGANIZATION, faqPage, jsonLd } from '../src/lib/seo.mjs';
import { faqText, faqList } from '../src/lib/homeFaq.mjs';
import { llmsText } from '../src/lib/llms.mjs';
import sitemap from '../../app/sitemap.js';
import robots from '../../app/robots.js';
import { LANGUAGES } from '../../config/languages.mjs';

// The card a chat app draws when a vibesettinz link is shared.

/** Width and height of a JPEG file, read from its own header. */
function jpegSize(file) {
  const b = fs.readFileSync(file);
  for (let i = 2; i < b.length;) {
    const marker = b[i + 1];
    if (marker >= 0xc0 && marker <= 0xc3) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7), bytes: b.length };
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}

test('share pictures: each one is in the site, the size it says it is, and light enough for chat apps', () => {
  for (const [name, picture] of Object.entries(SHARE_IMAGES)) {
    const size = jpegSize(new URL(`../../public${picture.url}`, import.meta.url));
    assert.ok(size, `${name}: ${picture.url} is a picture in /public`);
    assert.deepEqual([size.width, size.height], [picture.width, picture.height], name);
    assert.ok(size.bytes < 300 * 1024, `${name}: under 300 KB (some chat apps skip heavier pictures)`);
    assert.ok(picture.alt.length > 10, `${name}: says what it shows`);
  }
});

test('a page gives a complete card: its own title and line, its address, and a picture with its size', () => {
  const home = pageMeta({ path: '/' });
  assert.equal(home.title, undefined, 'the home page keeps the site-wide browser title');
  assert.equal(home.openGraph.title, TAGLINE);
  assert.equal(home.openGraph.url, '/');
  assert.deepEqual(home.alternates, { canonical: '/' });
  assert.deepEqual(home.openGraph.images, [SHARE_IMAGES.home]);

  const aries = pageMeta({ title: 'Aries horoscope today', description: 'Today for Aries.', path: '/horoscope/aries' });
  assert.equal(aries.openGraph.title, 'Aries horoscope today');
  assert.equal(aries.openGraph.description, 'Today for Aries.');
  assert.equal(aries.openGraph.siteName, SITE_NAME);
  assert.equal(aries.twitter.card, 'summary_large_image');
  assert.equal(aries.twitter.images[0].url, SHARE_IMAGES.home.url);

  const link = pageMeta({ title: 'Neil sent you a vibe check', description: 'Add your birth details.', path: '/m/abc', image: 'vibe', index: false });
  assert.equal(link.openGraph.images[0].url, '/share-vibe.jpg');
  assert.deepEqual(link.robots, { index: false });
  assert.equal(link.alternates, undefined, 'a private link is not offered to search engines');
});

// ---------- what search engines and AI assistants are told about the site ----------

const APP = new URL('../../app/', import.meta.url);
/** True when a public page's address is a real page file in /app. */
const isPage = (path) => fs.existsSync(new URL(`.${path === '/' ? '' : path}/page.jsx`, APP))
  || (/^\/horoscope\/[a-z]+$/.test(path) && fs.existsSync(new URL('./horoscope/[sign]/page.jsx', APP)))
  || (/^\/compatibility\/[a-z]+-[a-z]+$/.test(path) && fs.existsSync(new URL('./compatibility/[pair]/page.jsx', APP)));
/** The robots.txt rule: is this path closed to crawlers? */
const closed = (path) => robots().rules.some((rule) => [].concat(rule.disallow ?? []).some((prefix) => path.startsWith(prefix)));

test('public pages: each one is listed once, is a real page, and is open to crawlers', () => {
  const paths = PUBLIC_PAGES.map((page) => page.path);
  assert.equal(new Set(paths).size, paths.length, 'no page is listed twice');
  assert.equal(paths.filter((p) => p.startsWith('/horoscope/')).length, 12, 'one page for each sign');
  for (const page of PUBLIC_PAGES) {
    assert.ok(isPage(page.path), `${page.path} is a page in /app`);
    assert.ok(!closed(page.path), `${page.path} is not closed in robots.txt`);
    assert.ok(page.name && page.note && page.group, `${page.path} has a name, a note and a group`);
    assert.ok(page.priority > 0 && page.priority <= 1, `${page.path} has a priority`);
  }
});

test('sitemap: every public page with its full address, and a date only where one is true', async () => {
  // Blog posts that are out follow the public pages; they come from the database, which a test run may not reach.
  const entries = await sitemap();
  assert.deepEqual(entries.slice(0, PUBLIC_PAGES.length).map((e) => e.url), PUBLIC_PAGES.map((page) => pageUrl(page.path)));
  for (const extra of entries.slice(PUBLIC_PAGES.length)) assert.match(extra.url, /^https:\/\/www\.vibesettinz\.com\/blog\/[a-z0-9-]+$/);
  assert.equal(SITE_URL, 'https://www.vibesettinz.com', 'the address used when no build setting gives one');
  for (const entry of entries) {
    assert.ok(entry.url.startsWith('https://www.vibesettinz.com/'), entry.url);
    if (entry.lastModified) assert.match(entry.lastModified, /^\d{4}-\d{2}-\d{2}$/, entry.url);
  }
  const of = (path) => entries.find((e) => e.url === pageUrl(path));
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());
  assert.equal(of('/').lastModified, today, "the home page carries today's reading");
  assert.equal(of('/horoscope/leo').lastModified, today);
  assert.equal(of('/about').lastModified, undefined, 'no guessed date');
  assert.match(of('/privacy').lastModified, /^20\d\d-/);
});

test('robots.txt: private pages are closed, shared links and the public files are open, the staff area is not named', () => {
  const file = robots();
  assert.equal(file.sitemap, 'https://www.vibesettinz.com/sitemap.xml');
  for (const path of ['/api/vibe', '/today', '/discover', '/chats/abc', '/me', '/charts/1', '/family/x/discover', '/notifications']) assert.ok(closed(path), `${path} is closed`);
  for (const path of ['/llms.txt', '/sitemap.xml', '/robots.txt', '/share-home.jpg', '/m/abcdefghij', '/f/abcdefghij', '/blog', '/blog/sun-moon-rising-signs', '/blog/rss.xml', '/blog/sun-moon-rising-signs.jpg']) assert.ok(!closed(path), `${path} is open`);
  assert.ok(!JSON.stringify(file).includes('admin'), 'the staff area is not advertised');
});

test('llms.txt: the llmstxt.org shape, every public page linked once, nothing private, nothing invented', () => {
  const text = llmsText();
  const lines = text.split('\n');
  assert.equal(lines[0], `# ${SITE_NAME}`, 'starts with the one name heading');
  assert.equal(lines[1], '');
  assert.ok(lines[2].startsWith('> '), 'then the summary');
  assert.equal(lines.filter((l) => /^# /.test(l)).length, 1, 'only one top heading');
  assert.equal(lines.filter((l) => /^#{3,} /.test(l)).length, 0);
  assert.ok(lines.filter((l) => l.startsWith('## ')).length >= 3, 'sections of links');
  assert.ok(lines.findIndex((l) => l.startsWith('## ')) > lines.findIndex((l) => l.startsWith('- ')), 'the facts come before the sections');

  const links = [...text.matchAll(/^- \[([^\]]+)\]\(([^)]+)\): (.+)$/gm)].map((m) => m[2]);
  assert.deepEqual([...links].sort(), PUBLIC_PAGES.map((page) => pageUrl(page.path)).sort(), 'the same pages as the sitemap');
  assert.equal([...text.matchAll(/\]\(/g)].length, links.length, 'every link is a well-formed list line');

  for (const word of ['netlify', 'admin', 'github', '@', '+91', '\u2014']) assert.ok(!text.toLowerCase().includes(word), `no "${word}"`);
  for (const language of LANGUAGES) assert.ok(text.includes(language.name), `names ${language.name}`);
  assert.ok(text.includes(`${LANGUAGES.length} languages`));
  assert.ok(text.endsWith('\n') && !text.endsWith('\n\n'));
  assert.ok(text.length < 12000, 'short enough to read in one go');
});

test('search markup: who the site is, and the home page questions exactly as the page words them', () => {
  assert.equal(ORGANIZATION['@type'], 'Organization');
  assert.equal(ORGANIZATION.name, SITE_NAME);
  assert.equal(ORGANIZATION.url, 'https://www.vibesettinz.com');
  assert.ok(fs.existsSync(new URL(`../../public${new URL(ORGANIZATION.logo).pathname}`, import.meta.url)), 'the logo is a file on the site');
  assert.equal(ORGANIZATION.sameAs, undefined, 'no social accounts are claimed');

  const western = faqText(true);
  const page = faqPage(western);
  assert.equal(page['@type'], 'FAQPage');
  assert.equal(page.mainEntity.length, faqList(true).length);
  assert.deepEqual(page.mainEntity.map((q) => q.name), western.map(([q]) => q));
  for (const q of page.mainEntity) assert.ok(q.acceptedAnswer.text.length > 20, q.name);
  assert.ok(!western.some(([q]) => q === 'Can my parents use it for me?'), 'the page sent to search engines does not show the family question');
  assert.ok(western.find(([q]) => q === 'How is the vibe score worked out?')[1].includes('Sun, Moon, Venus, Mars'), 'the Western answer');
  assert.ok(faqText(false).find(([q]) => q === 'How is the vibe score worked out?')[1].includes('36-point'), 'the Vedic answer');

  assert.ok(!jsonLd({ text: '</script><script>alert(1)</script>' }).includes('</script>'), 'a value cannot end the block early');
  assert.equal(JSON.parse(jsonLd(page)).mainEntity.length, page.mainEntity.length);
});
