import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { pageMeta, SHARE_IMAGES, SITE_NAME, TAGLINE } from '../src/lib/seo.mjs';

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
