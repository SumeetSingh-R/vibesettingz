import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SCHEDULE, FIRST_FRIDAY, byNumber, planned } from '../src/lib/blog/schedule.mjs';
import { POSTS, written } from '../src/lib/blog/posts.mjs';
import { PUBLIC_PAGES } from '../src/lib/seo.mjs';

// The blog plan's rules for every post, as far as a program can check them.
const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
const count = (text) => plain(text).split(/\s+/).filter(Boolean).length;
const textOf = (post) => [post.answer, ...post.sections.flatMap((s) => [s.h, ...s.blocks.flatMap((b) => (typeof b === 'string' ? [b] : b.list ?? []))]), ...post.faq.flat()].join(' ');
const assetsFile = fs.readFileSync(new URL('../src/components/blog/assets.jsx', import.meta.url), 'utf8');

test('blog schedule: twenty posts, one every Friday from 11 December 2026, post 7 on the Friday before Valentine\'s Day', () => {
  assert.equal(SCHEDULE.length, 20);
  assert.equal(FIRST_FRIDAY, '2026-12-11');
  assert.deepEqual(SCHEDULE.map((p) => p.n).sort((a, b) => a - b), Array.from({ length: 20 }, (_, i) => i + 1));
  assert.equal(new Set(SCHEDULE.map((p) => p.slug)).size, 20);
  SCHEDULE.forEach((p, i) => {
    const day = new Date(`${p.date}T00:00:00Z`);
    assert.equal(day.getUTCDay(), 5, `${p.date} is a Friday`);
    if (i) assert.equal((day - new Date(`${SCHEDULE[i - 1].date}T00:00:00Z`)) / 86400000, 7, 'a week after the one before');
    assert.equal(new Date(p.publishAt).toISOString(), new Date(`${p.date}T03:30:00Z`).toISOString(), '9:00 in the morning, India time');
    assert.match(p.slug, /^[a-z0-9-]+$/);
    assert.ok(['both', 'india', 'international'].includes(p.audience));
  });
  assert.equal(SCHEDULE[0].date, '2026-12-11');
  assert.equal(SCHEDULE[19].date, '2027-04-23');
  assert.equal(byNumber(7).date, '2027-02-12', 'the Friday before Valentine\'s Day');
  assert.equal(byNumber(2).date, '2026-12-18');
  assert.deepEqual(SCHEDULE.slice(0, 5).map((p) => p.n), [1, 2, 3, 4, 5], 'the first five go out in plan order');
});

test('blog posts: the first five are written, and only posts in the plan have text', () => {
  for (const slug of Object.keys(POSTS)) assert.ok(planned(slug), `${slug} is in the plan`);
  assert.deepEqual(SCHEDULE.filter((p) => written(p.slug)).map((p) => p.n), [1, 2, 3, 4, 5]);
});

for (const [slug, post] of Object.entries(POSTS)) {
  const plan = planned(slug);
  test(`post ${plan.n} (${slug}): lengths, structure and house rules`, () => {
    assert.ok(post.titleTag.length <= 60, `title tag is ${post.titleTag.length} characters`);
    assert.ok(post.meta.length <= 155, `meta description is ${post.meta.length} characters`);
    const words = count(textOf(post));
    assert.ok(words >= 1200 && words <= 1800, `${words} words`);
    const opening = count(post.answer);
    assert.ok(opening >= 40 && opening <= 60, `the opening answer is ${opening} words`);
    assert.ok(post.sections.length >= 6, 'the outline\'s sections');
    for (const [question, answer] of post.faq) {
      const n = count(answer);
      assert.ok(n >= 40 && n <= 60, `"${question}" is answered in ${n} words`);
      assert.ok(question.endsWith('?'));
    }
    assert.ok(post.faq.length >= 4);

    // The primary keyword: in the title tag, the first 100 words and one H2 (word for word or with its words in order).
    const key = plan.keyword.split(' ');
    const has = (text) => { const t = plain(text).toLowerCase().replace(/[^a-z0-9 ]+/g, ' '); let at = 0; return key.every((w) => { const i = t.indexOf(w, at); if (i < 0) return false; at = i + w.length; return true; }); };
    assert.ok(has(post.titleTag), 'keyword in the title tag');
    assert.ok(has(plain(textOf(post)).split(/\s+/).slice(0, 100).join(' ')), 'keyword in the first 100 words');
    assert.ok(post.sections.some((s) => has(s.h)), 'keyword in one H2');
    assert.ok(slug.includes(key[0]), 'keyword in the address');

    // Links: the tool is in the call-to-action block; the text itself links to a landing or sign page and to other posts.
    const targets = [...textOf(post).matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
    const pages = new Set(PUBLIC_PAGES.map((p) => p.path));
    for (const target of targets) {
      if (target.startsWith('post:')) assert.ok(byNumber(Number(target.slice(5))), `${target} is a post in the plan`);
      else assert.ok(pages.has(target.split('#')[0] || '/'), `${target} is a real public page`);
    }
    assert.ok(targets.some((t) => t.startsWith('post:')), 'links to another post');
    assert.ok(targets.some((t) => ['/kundli-matching', '/birth-chart'].includes(t) || t.startsWith('/horoscope')), 'links to a landing page or a sign page');
    assert.ok(post.cta && post.cta.length < 40);

    // Every diagram a post asks for exists.
    for (const block of post.sections.flatMap((s) => s.blocks)) if (block.asset) assert.ok(new RegExp(`\\b${block.asset}:`).test(assetsFile), `the "${block.asset}" drawing exists`);
    assert.ok(post.sections.flatMap((s) => s.blocks).filter((b) => b.asset).length >= 2, 'at least two drawings or tables, besides the hero picture');

    const all = `${post.titleTag} ${post.meta} ${textOf(post)}`;
    assert.ok(!all.includes('\u2014'), 'no em dash');
    assert.ok(!/\p{Extended_Pictographic}/u.test(all), 'no emoji');
    for (const word of ['guarantee you', 'will definitely', 'our users', 'members have', 'studies show', 'scientifically proven that', 'remedy for']) assert.ok(!all.toLowerCase().includes(word), `no "${word}"`);
    if (plan.audience === 'international') assert.ok(!/\b(kundli|shaadi|rishta|pandit)\b/i.test(all), 'an international post has no Hinglish');
    if (plan.audience === 'india') assert.ok(/\bkundli\b/i.test(post.answer) && /\b(shaadi|rishta|pandit ji)\b/i.test(all), 'an India post uses kundli and a little Hinglish');
    if (plan.audience === 'both') assert.ok(post.answer.includes('birth chart (kundli)'), 'a post for both says "birth chart (kundli)" on first mention');
  });
}
