// The long pages in fifteen languages: guides, sign pairs, the blog and its drawings.
// Their translations live in i18n/content/<language>/<unit>.mjs (see web/src/lib/content.jsx and
// scripts/content-units.mjs). These checks hold the files to the English they were made from: if a
// line of English changes, its translation is no longer found and the test names the line.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { contentUnits, LANGUAGES, linesIn } from '../../scripts/content-units.mjs';
import { contentKey } from '../src/lib/contentKey.mjs';

const root = new URL('../../', import.meta.url);
const units = await contentUnits();
const SCRIPT = { hi: /\p{Script=Devanagari}/u, mr: /\p{Script=Devanagari}/u, gu: /\p{Script=Gujarati}/u, bn: /\p{Script=Bengali}/u, ta: /\p{Script=Tamil}/u, te: /\p{Script=Telugu}/u, kn: /\p{Script=Kannada}/u, ml: /\p{Script=Malayalam}/u, pa: /\p{Script=Gurmukhi}/u, ru: /\p{Script=Cyrillic}/u, ja: /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u, ko: /\p{Script=Hangul}/u };
const holders = (s) => (s.match(/\{[A-Za-z0-9_]+\}/g) ?? []).sort().join(',');
const targets = (s) => [...s.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]).sort().join(' ');
const bolds = (s) => (s.match(/\*\*/g) ?? []).length;
const files = {};
for (const language of LANGUAGES) {
  const dir = new URL(`i18n/content/${language}/`, root);
  files[language] = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.mjs')).map((f) => f.slice(0, -4)).sort() : [];
}

test('there are 24 units: the pages, the blog, the drawings, the cards and twenty posts', () => {
  assert.deepEqual(Object.keys(units).sort(), ['blog', 'cards', 'drawings', 'pages', ...Array.from({ length: 20 }, (_, i) => `post-${String(i + 1).padStart(2, '0')}`)].sort());
  assert.ok(units.pages.length > 250 && units.drawings.length > 100 && units.blog.length > 50 && units.cards.length > 80);
  for (const [unit, lines] of Object.entries(units)) assert.ok(lines.every((line) => typeof line === 'string' && /\p{L}/u.test(line)), unit);
});

test('every line a post shows is in its unit or in the cards unit', async () => {
  const { SCHEDULE } = await import('../src/lib/blog/schedule.mjs');
  const { POSTS } = await import('../src/lib/blog/posts.mjs');
  const walk = (x, out = []) => {
    if (typeof x === 'string') out.push(x);
    else if (Array.isArray(x)) x.forEach((y) => walk(y, out));
    else if (x && typeof x === 'object') for (const [key, value] of Object.entries(x)) if (!['asset', 'until', 'motif', 'titleTag', 'meta'].includes(key)) walk(value, out);
    return out;
  };
  const cards = new Set(units.cards);
  for (const plan of SCHEDULE) {
    const own = new Set(units[`post-${String(plan.n).padStart(2, '0')}`]);
    const missed = walk(POSTS[plan.slug]).filter((line) => /\p{L}/u.test(line) && !own.has(line) && !cards.has(line));
    assert.deepEqual(missed, [], `post ${plan.n} shows lines that no unit holds`);
  }
});

test('no two lines of a unit share a key', () => {
  for (const [unit, lines] of Object.entries(units)) assert.equal(new Set(lines.map(contentKey)).size, lines.length, unit);
});

test('the screens pass their text through c() or cm(), so it is found', () => {
  assert.ok(linesIn(['web/src/pages/Guides.jsx']).length > 100);
  assert.ok(linesIn(['web/src/pages/Compatibility.jsx']).length > 20);
  assert.ok(linesIn(['web/src/components/blog/assets.jsx']).length > 120);
  assert.ok(linesIn(['web/src/pages/Blog.jsx'], ['b', 'cm']).length > 20);
  // A paragraph or heading written straight into the page would be missed: none is left.
  for (const file of ['web/src/pages/Guides.jsx', 'web/src/pages/Compatibility.jsx', 'web/src/components/blog/assets.jsx']) {
    const bare = [...readFileSync(new URL(file, root), 'utf8').matchAll(/<(p|h1|h2|h3|li|caption|figcaption|th|td)(?: [^>]*)?>\s*([A-Z][a-z]+ [a-z]+[^<{]*)/g)].map((m) => m[2].slice(0, 60));
    assert.deepEqual(bare, [], `${file} has text outside c()`);
  }
});

// A page with no file in a language reads in English there, with a notice. What is still missing is
// written down in i18n/content/pending.json (by scripts/build-content.mjs), so a gap is never silent:
// this fails if a file disappears, or if one arrives and the list was not rebuilt.
test('the units still to be translated are exactly the ones written down', () => {
  const all = Object.keys(units).sort();
  const missing = Object.fromEntries(LANGUAGES.map((language) => [language, all.filter((unit) => !files[language].includes(unit))]).filter(([, list]) => list.length));
  assert.deepEqual(missing, JSON.parse(readFileSync(new URL('i18n/content/pending.json', root), 'utf8')));
});

test('the list of files the site loads matches what is on disk', () => {
  const list = readFileSync(new URL('web/src/lib/contentFiles.js', root), 'utf8');
  const listed = [...list.matchAll(/i18n\/content\/([a-z]+)\/([a-z0-9-]+)\.mjs/g)].map((m) => `${m[1]}/${m[2]}`).sort();
  const onDisk = LANGUAGES.flatMap((language) => files[language].map((unit) => `${language}/${unit}`)).sort();
  assert.deepEqual(listed, onDisk);
});

test('the short note the pages carry agrees with the files', async () => {
  const { LANGUAGES_WITH_CONTENT, LACKING } = await import('../src/lib/contentHave.js');
  const all = Object.keys(units).sort();
  assert.deepEqual([...LANGUAGES_WITH_CONTENT].sort(), LANGUAGES.filter((language) => files[language].length).sort());
  for (const language of LANGUAGES_WITH_CONTENT) assert.deepEqual(LACKING[language] ?? [], all.filter((unit) => !files[language].includes(unit)), language);
  // The pages must not bring the long list with them: it is fetched when a translation is wanted.
  assert.ok(!/^import .*contentFiles/m.test(readFileSync(new URL('web/src/lib/content.jsx', root), 'utf8')));
});

for (const language of LANGUAGES) {
  test(`${language}: every line is translated, with its links, bold and placeholders intact`, async () => {
    for (const unit of files[language]) {
      const lines = (await import(new URL(`i18n/content/${language}/${unit}.mjs`, root))).default;
      const english = units[unit];
      const keys = new Set(english.map(contentKey));
      assert.deepEqual(Object.keys(lines).filter((key) => !keys.has(key)), [], `${language}/${unit} has lines the English no longer has`);
      let inScript = 0; let wordy = 0;
      for (const line of english) {
        const own = lines[contentKey(line)];
        assert.ok(typeof own === 'string' && own.trim(), `${language}/${unit} has no translation for: ${line.slice(0, 80)}`);
        assert.equal(holders(own), holders(line), `${language}/${unit} placeholders: ${line.slice(0, 80)}`);
        assert.equal(targets(own), targets(line), `${language}/${unit} links: ${line.slice(0, 80)}`);
        assert.equal(bolds(own), bolds(line), `${language}/${unit} bold: ${line.slice(0, 80)}`);
        assert.ok(!own.includes('\u2014'), `${language}/${unit} has an em dash: ${line.slice(0, 80)}`);
        if (line.split(/\s+/).length > 3) { wordy += 1; if (SCRIPT[language] ? SCRIPT[language].test(own) : own !== line) inScript += 1; }
      }
      assert.ok(inScript >= wordy * 0.98, `${language}/${unit}: ${wordy - inScript} of ${wordy} sentences are not in the language`);
    }
  });
}
