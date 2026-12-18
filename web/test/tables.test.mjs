// Tables on the long pages (guides, sign pairs, blog posts) must be readable on a phone without sliding
// them sideways: text wraps, and a table that still cannot fit is shown row under row (TableWrap.jsx).
// These checks keep a new table from going back to a bare scrolling box.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const SCREENS = ['../src/pages/Guides.jsx', '../src/pages/Compatibility.jsx', '../src/pages/Blog.jsx', '../src/components/blog/assets.jsx'];

test('every table on a long page sits in TableWrap, except the sign-pair grid', () => {
  for (const path of SCREENS) {
    const source = read(path);
    const tables = [...source.matchAll(/<table([^>]*)>/g)];
    const grids = tables.filter((m) => m[1].includes('pair-grid')).length;
    const wrapped = [...source.matchAll(/<TableWrap>\s*<table/g)].length;
    assert.equal(wrapped, tables.length - grids, `${path}: a table is not directly inside <TableWrap>`);
    assert.equal([...source.matchAll(/<TableWrap>/g)].length, [...source.matchAll(/<\/TableWrap>/g)].length, `${path}: TableWrap tags do not pair up`);
    if (wrapped) assert.match(source, /import \{ TableWrap \} from/, `${path}: TableWrap is not imported`);
  }
});

test('the styles let table text wrap and give the stacked form its headings', () => {
  const css = read('../src/styles.css');
  assert.match(css, /\.guide \.table-wrap table:not\(\.pair-grid\) :is\(th, td\) \{[^}]*white-space: normal/);
  assert.match(css, /\.guide \.table-wrap table:not\(\.pair-grid\) \[data-short\] \{ white-space: nowrap; \}/);
  assert.match(css, /\.guide \.table-wrap\.stacked :is\(table, tbody, tr, th, td\) \{ display: block; \}/);
  assert.match(css, /\.table-wrap\.stacked tbody tr > :not\(:first-child\)\[data-label\]::before \{ content: attr\(data-label\)/);
});

test('TableWrap sets what the styles read', () => {
  const source = read('../src/components/TableWrap.jsx');
  for (const piece of ["classList.add('stacked')", 'dataset.label', "toggleAttribute('data-short'", 'ResizeObserver', 'MutationObserver']) {
    assert.ok(source.includes(piece), `TableWrap.jsx no longer has ${piece}`);
  }
});
