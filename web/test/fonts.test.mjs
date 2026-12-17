// The symbols font is cut down to the symbols the site draws (scripts/build-symbols-font.py).
// A symbol added to the site without rebuilding the font would be drawn by the device's own font,
// in a different shape and size from the others. These checks catch that.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { SIGN_GLYPHS, PLANET_GLYPHS } from '../src/lib/format.js';

const here = (path) => new URL(path, import.meta.url);
const css = readFileSync(here('../src/fonts.css'), 'utf8');
const range = new Set([...css.match(/unicode-range:([^;]+);/)[1].matchAll(/U\+([0-9A-F]{4,5})/g)].map((m) => parseInt(m[1], 16)));
// Drawn by the device font, before and after: the source font has no shape for these three.
const DEVICE = new Set(['☉', '△', '□'].map((c) => c.codePointAt(0)));

test('every sign and planet symbol is in the symbols font', () => {
  const used = [...SIGN_GLYPHS, ...Object.values(PLANET_GLYPHS)].map((g) => g.codePointAt(0));
  assert.equal(used.length, 23);
  for (const code of used) assert.ok(range.has(code) || DEVICE.has(code), `U+${code.toString(16).toUpperCase()} is missing: run scripts/build-symbols-font.py`);
});

test('the aspect symbols in the blog are in the symbols font', () => {
  const assets = readFileSync(here('../src/components/blog/assets.jsx'), 'utf8');
  const symbols = [...assets.matchAll(/[\u2600-\u26FF\u25A0-\u25FF]/g)].map((m) => m[0].codePointAt(0));
  assert.ok(symbols.length >= 5);
  for (const code of symbols) assert.ok(range.has(code) || DEVICE.has(code), `U+${code.toString(16).toUpperCase()} is missing: run scripts/build-symbols-font.py`);
});

test('the symbols font file is the small one', () => {
  const size = statSync(here('../src/fonts/symbols.woff2')).size;
  assert.ok(size > 1000 && size < 8000, `symbols.woff2 is ${size} bytes`);
  assert.ok(!css.includes('@fontsource/noto-sans-symbols'), 'the full symbols font is no longer loaded');
});

test('the header uses the small logo files', () => {
  const shell = readFileSync(here('../src/shell/Shell.jsx'), 'utf8');
  assert.ok(shell.includes('brand/logo-symbol-small.webp') && shell.includes('brand/logo-wordmark-small.webp'));
  assert.ok(!shell.includes('logo-symbol.png'));
  for (const [file, most] of [['logo-symbol-small.webp', 16000], ['logo-wordmark-small.webp', 12000], ['logo-symbol.webp', 50000]]) {
    assert.ok(statSync(here(`../../public/brand/${file}`)).size < most, `${file} is heavier than expected`);
  }
});

test('the blog pages do not bring every post with them', () => {
  for (const file of ['../src/pages/Blog.jsx', '../src/pages/Admin.jsx', '../src/shell/Shell.jsx']) {
    const code = readFileSync(here(file), 'utf8');
    assert.ok(!/^import .*blog\/(posts|live)[^'"]*\.mjs/m.test(code), `${file} imports the posts' text up front`);
  }
});
