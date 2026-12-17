// Every English line of the long pages, grouped by the file its translation lives in ("unit").
// Used by scripts/build-content.mjs (which writes i18n/content/<language>/<unit>.mjs) and by the tests.
//
//   post-01 … post-20   one blog post each: its text, headings, tables and questions
//   cards               the items of the checklist cards inside posts (a heading and a line each)
//   blog                the blog's own words, and every post's title and one-line summary (for the cards)
//   drawings            the words inside the blog's diagrams and tables (components/blog/assets.jsx)
//   pages               the guide pages, the sign-pair pages and the longer text on each sign's page
//
// Data files are read by importing them. Screens are read for c('…') and cm('…') calls, the same way
// scripts/extract-strings.mjs reads t('…') for the interface.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { needsWords } from '../web/src/lib/contentKey.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const literal = String.raw`('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|\`(?:[^\`\\$]|\\.)*\`)`;
/** The lines some source files pass to the given functions (c and cm unless told otherwise), in the order they are written. */
export function linesIn(files, names = ['c', 'cm']) {
  const call = new RegExp(String.raw`(?<![\w.])(?:${names.join('|')})\(\s*` + literal, 'g');
  const found = [];
  for (const file of files) {
    for (const m of readFileSync(`${root}${file}`, 'utf8').matchAll(call)) found.push(new Function(`return ${m[1]};`)()); // a string literal from our own source
  }
  return found;
}

/** The lines of one blog post, in reading order. */
export function postLines(post) {
  const out = [post.answer];
  for (const section of post.sections) {
    out.push(section.h);
    for (const block of section.blocks) {
      if (typeof block === 'string') out.push(block);
      else if (block.list) out.push(...block.list);
      else if (block.table) out.push(block.table.caption, ...block.table.head, ...block.table.rows.flat());
      else if (block.card) out.push(block.card.title, block.card.note); // the card's items are in the "cards" unit
      else if (block.cards) out.push(...block.cards.flat());
      else if (block.callout) out.push(block.callout.title, block.callout.text);
    }
  }
  for (const [q, a] of post.faq) out.push(q, a);
  out.push(post.cta);
  return out;
}

/** The items of a post's checklist cards: [heading, text] pairs, flattened. They have a unit of their own, "cards". */
export function cardLines(post) {
  return post.sections.flatMap((section) => section.blocks.flatMap((block) => (block.card ? block.card.items.flat() : [])));
}

const unique = (lines) => [...new Set(lines.filter(needsWords))];
export const postUnit = (n) => `post-${String(n).padStart(2, '0')}`;

/** The first sentence of a paragraph, cut the way the engine cuts a reading's opening line (engine/src/horoscope.mjs). */
const firstSentence = (text) => text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;

/** { unit: [English lines] } for every long page. */
export async function contentUnits() {
  const { SCHEDULE, AUDIENCES } = await import('../web/src/lib/blog/schedule.mjs');
  await import('../web/src/lib/blog/live.mjs'); // brings every post's text together
  const { POSTS } = await import('../web/src/lib/blog/posts.mjs');
  const { PAIRS, KINDS } = await import('../web/src/lib/pairs.mjs');
  const { ALL_SIGNS } = await import('../web/src/lib/signFacts.mjs');
  const { HOUSE_THEMES } = await import('../engine/src/horoscopeText.mjs');
  const match = await import('../engine/src/match.mjs');
  const constants = await import('../engine/src/constants.mjs');
  const tables = await import('../engine/src/matchTables.mjs');
  // Lines the interface's own dictionary already has (sign and planet names, button labels) are not
  // translated a second time: a page falls back to that dictionary for them.
  const interfaceLines = new Set((await import('../i18n/catalog.mjs')).default);
  const own = (lines) => unique(lines).filter((line) => !interfaceLines.has(line));

  // Names the engine gives its results, which pages show through c(name).
  const engineWords = [
    ...match.VEDIC_BANDS.map(([, words]) => words), ...match.WESTERN_BANDS.map(([, words]) => words),
    ...match.SIGN_PAIRINGS.map((p) => p.name), ...match.ashtakoot(10, 200).kootas.map((k) => k.name),
    ...constants.SIGNS, ...constants.RASHIS, ...constants.NAKSHATRAS, ...constants.DASHA_ORDER,
    ...tables.GANA, ...tables.NADI, 'Conjunction', 'Sextile', 'Square', 'Trine', 'Opposition',
    'Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Rahu', 'Ketu', 'Fire', 'Earth', 'Air', 'Water',
  ];

  const units = {};
  for (const plan of SCHEDULE) if (POSTS[plan.slug]) units[postUnit(plan.n)] = unique(postLines(POSTS[plan.slug]));
  units.cards = unique(SCHEDULE.filter((plan) => POSTS[plan.slug]).flatMap((plan) => cardLines(POSTS[plan.slug])));
  units.blog = own([
    ...linesIn(['web/src/pages/Blog.jsx'], ['b', 'cm']), ...Object.values(AUDIENCES),
    ...SCHEDULE.filter((plan) => POSTS[plan.slug]).flatMap((plan) => [plan.title, POSTS[plan.slug].meta]),
  ]);
  units.drawings = own([...linesIn(['web/src/components/blog/assets.jsx']), ...engineWords]);
  units.pages = own([
    ...linesIn(['web/src/pages/Guides.jsx', 'web/src/pages/Compatibility.jsx', 'web/src/pages/Horoscope.jsx']),
    ...Object.values(KINDS).flatMap((kind) => [kind.lede, kind.earns, kind.text]),
    ...PAIRS.map((pair) => pair.note),
    ...ALL_SIGNS.flatMap((sign) => [sign.dates, sign.nature, sign.qualityNote, sign.qualityLine, sign.ruler, sign.modernRuler, sign.element, sign.lord]),
    ...Object.values(HOUSE_THEMES).flatMap((theme) => [theme.title, ...theme.focus, ...theme.body.map(firstSentence)]),
    'Mercury retrograde', ...engineWords,
  ]);
  return units;
}

export const LANGUAGES = ['es', 'pt', 'fr', 'ru', 'ja', 'ko', 'hi', 'gu', 'mr', 'bn', 'ta', 'te', 'kn', 'ml', 'pa'];
