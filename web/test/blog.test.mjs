import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SCHEDULE, FIRST_FRIDAY, byNumber, planned } from '../src/lib/blog/schedule.mjs';
import { POSTS, written } from '../src/lib/blog/posts.mjs';
import { blogCards, postText, wordsIn, postImage, planWithRows } from '../src/lib/blog/live.mjs';
import { PUBLIC_PAGES, articleData, faqPage, jsonLd } from '../src/lib/seo.mjs';
import { llmsText } from '../src/lib/llms.mjs';

// The blog plan's rules for every post, as far as a program can check them.
const count = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const assetsFile = fs.readFileSync(new URL('../src/components/blog/assets.jsx', import.meta.url), 'utf8');
const migration = fs.readFileSync(new URL('../../supabase/migrations/20261217020000_blog.sql', import.meta.url), 'utf8');
const rawText = (post) => JSON.stringify([post.answer, post.sections, post.faq]);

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
  assert.equal(SCHEDULE[19].date, '2027-04-23');
  assert.equal(byNumber(7).date, '2027-02-12', 'the Friday before Valentine\'s Day');
  assert.equal(byNumber(2).date, '2026-12-18');
});

test('blog: all twenty posts are written, each has its picture, and the database is seeded with the same plan', () => {
  assert.deepEqual(Object.keys(POSTS).sort(), SCHEDULE.map((p) => p.slug).sort());
  for (const p of SCHEDULE) {
    assert.ok(written(p.slug));
    const file = fs.readFileSync(new URL(`../../public${postImage(p.slug)}`, import.meta.url));
    assert.ok(file[0] === 0xff && file[1] === 0xd8 && file.length > 15000 && file.length < 300 * 1024, `${p.slug}: a JPEG light enough for chat apps`);
    assert.ok(migration.includes(`('${p.slug}', '${p.date} 09:00:00+05:30')`), `${p.slug} is seeded for ${p.date}`);
  }
  assert.equal((migration.match(/^  \('/gm) ?? []).length, 20);
  for (const fn of ['blog_list', 'blog_post', 'blog_click', 'admin_blog', 'admin_blog_set']) assert.ok(migration.includes(`function public.${fn}(`), fn);
  assert.ok(/revoke all on function public\.admin_blog\(\) from public, anon/.test(migration), 'the staff list is not open to visitors');
});

test('blog: only posts whose time has passed are shown, newest first, and the pages built from them agree', () => {
  const rows = [{ slug: 'kundli-matching-36-gunas-explained', publish_at: '2026-12-18T03:30:00Z' }, { slug: 'sun-moon-rising-signs', publish_at: '2026-12-11T03:30:00Z' }, { slug: 'not-a-post', publish_at: '2026-12-01T00:00:00Z' }];
  const cards = blogCards(rows);
  assert.deepEqual(cards.map((c) => c.n), [2, 1], 'newest first, and a row that is not in the plan is left out');
  assert.equal(cards[1].title, 'Sun, Moon and rising: how to read your big three');
  assert.deepEqual(blogCards(null), []);
  assert.equal(planWithRows(rows).filter((p) => p.row).length, 2);

  const article = articleData(cards[1], postImage(cards[1].slug));
  assert.equal(article['@type'], 'Article');
  assert.equal(article.datePublished, '2026-12-11T03:30:00Z');
  assert.equal(article.dateModified, article.datePublished, 'changed only when the text changes');
  assert.equal(article.author.name, 'vibesettinz');
  assert.equal(article.publisher.name, 'vibesettinz');
  assert.equal(article.image[0], 'https://www.vibesettinz.com/blog/sun-moon-rising-signs.jpg');
  assert.equal(JSON.parse(jsonLd(faqPage(POSTS[cards[1].slug].faq))).mainEntity.length, 4);

  const guide = llmsText(cards);
  assert.ok(guide.includes('## Blog'));
  assert.ok(guide.includes('](https://www.vibesettinz.com/blog/sun-moon-rising-signs): '));
  assert.ok(!guide.includes('vedic-vs-western-astrology'), 'a post that is not out is not listed');
  assert.ok(!llmsText().includes('## Blog'));
});

const STOP = new Set(['in', 'a', 'the', 'by', 'of', 'to', 'is', 'vs', 'should', 'does']);
for (const [slug, post] of Object.entries(POSTS)) {
  const plan = planned(slug);
  test(`post ${plan.n} (${slug}): lengths, structure and house rules`, () => {
    assert.ok(post.titleTag.length <= 60, `title tag is ${post.titleTag.length} characters`);
    assert.ok(post.meta.length <= 155, `meta description is ${post.meta.length} characters`);
    const words = wordsIn(post);
    const [low, high] = plan.n === 15 ? [1500, 2000] : plan.n === 8 ? [1200, 2000] : [1200, 1800];
    assert.ok(words >= low && words <= high, `${words} words`);
    const opening = count(post.answer);
    assert.ok(opening >= 40 && opening <= 60, `the opening answer is ${opening} words`);
    assert.ok(post.sections.length >= 6, 'the outline\'s sections');
    assert.ok(post.faq.length >= 4);
    for (const [question, answer] of post.faq) {
      const n = count(answer);
      assert.ok(n >= 40 && n <= 60, `"${question}" is answered in ${n} words`);
      assert.ok(question.endsWith('?'));
    }

    // The primary keyword: in the title tag, the first 100 words, one H2 and the address.
    const key = plan.keyword.split(' ').filter((w) => !STOP.has(w));
    const has = (text) => { const t = text.toLowerCase(); return key.every((w) => t.includes(w)); };
    // The plan gives each title tag word for word; one of them leaves a keyword word out, so one may be missing.
    assert.ok(key.filter((w) => post.titleTag.toLowerCase().includes(w)).length >= key.length - 1, 'keyword in the title tag');
    assert.ok(has(postText(post).split(/\s+/).slice(0, 100).join(' ')), 'keyword in the first 100 words');
    assert.ok(post.sections.some((s) => has(s.h)), 'keyword in one H2');
    assert.ok(key.some((w) => slug.includes(w)), 'keyword in the address');

    // Links: real pages, other posts in the plan, or (post 15 only) the studies it cites.
    const targets = [...rawText(post).matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
    const pages = new Set(PUBLIC_PAGES.map((p) => p.path));
    for (const target of targets) {
      if (target.startsWith('post:')) assert.ok(byNumber(Number(target.slice(5))) && Number(target.slice(5)) !== plan.n, `${target} is another post in the plan`);
      else if (/^https:/.test(target)) assert.equal(plan.n, 15, 'only the post about the research links outside the site');
      else assert.ok(pages.has(target.split('#')[0] || '/'), `${target} is a real public page`);
    }
    assert.ok(targets.some((t) => t.startsWith('post:')), 'links to another post');
    assert.ok(targets.some((t) => ['/kundli-matching', '/birth-chart'].includes(t) || t.startsWith('/horoscope')), 'links to a landing page or a sign page');
    assert.ok(post.cta && post.cta.length < 40);

    // Every drawing a post asks for exists, and a post has more than words.
    const blocks = post.sections.flatMap((s) => s.blocks);
    for (const block of blocks) if (block.asset) assert.ok(new RegExp(`\\b${block.asset}:`).test(assetsFile), `the "${block.asset}" drawing exists`);
    assert.ok(blocks.filter((b) => typeof b !== 'string' && !b.list).length >= 2, 'at least two drawings, tables or cards, besides the hero picture');

    const all = `${post.titleTag} ${post.meta} ${rawText(post)}`;
    assert.ok(!all.includes('\u2014'), 'no em dash');
    assert.ok(!/\p{Extended_Pictographic}/u.test(all), 'no emoji');
    for (const word of ['guarantee you', 'will definitely', 'our users', 'members have', 'studies show', 'scientifically proven that', 'remedy for', 'you should not marry', 'you should marry']) assert.ok(!all.toLowerCase().includes(word), `no "${word}"`);
    if (plan.audience === 'international') assert.ok(!/\b(kundli|shaadi|rishta|pandit)\b/i.test(all), 'an international post has no Hinglish');
    if (plan.audience === 'india') assert.ok(/\bkundli\b/i.test(post.answer + post.sections[0].blocks.join(' ')) && /\b(shaadi|rishta|pandit ji)\b/i.test(all), 'an India post uses kundli and a little Hinglish');
    if (plan.audience === 'both' && plan.n !== 20) assert.ok(all.includes('birth chart (kundli)'), 'a post for both says "birth chart (kundli)"');
  });
}
