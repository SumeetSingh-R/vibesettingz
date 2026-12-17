// /llms.txt: a short guide to the site for AI assistants, in the format proposed at llmstxt.org.
// An assistant that is asked about vibesettinz, or sent to the site, reads this one small file to
// learn what the site is and which pages hold what, instead of working it out from the page markup.
//
// The format: one "# name" heading, a "> summary" line, free text, then "## section" headings that
// each hold a list of links written "- [name](address): note". Nothing else may use "#" or "##".
//
// The list of pages comes from PUBLIC_PAGES in seo.mjs, the same list the sitemap is made from.
// The facts are the ones the site's own pages state (the home page, its questions, and About). When
// one of those changes there, change it here too. No numbers of members, no praise, no reviews.
import { SITE_NAME, PUBLIC_PAGES, pageUrl } from './seo.mjs';
import { LANGUAGES } from '../../../config/languages.mjs';

// The parts of the file, in order: [group in PUBLIC_PAGES, heading, a line under the heading or null].
const SECTIONS = [
  ['main', 'Main pages', null],
  ['guides', 'How it works', 'Plain-language pages that explain the methods. The numbers on them are read from the same code that does the scoring.'],
  ['signs', 'Daily horoscope by sign', "One page for each sign. Each carries today's reading and the week ahead in its own text, and changes every day."],
  ['pairs', 'Compatibility by pair of signs', null],
  ['account', 'Using the app', "A person's own chart, readings, profile and chats need a free account. Those pages are private and are not listed here."],
  ['legal', 'Terms and privacy', null],
];

const FACTS = [
  `The name is spelled ${SITE_NAME}, in lower case.`,
  'It is free to use, and it is for adults aged 18 and over.',
  'It reads charts in two systems: Western astrology and Vedic astrology (a Vedic chart is also called a kundli). The site opens in Vedic for visitors in India and in Western everywhere else, and a visitor can switch at any time.',
  'A person enters their date, time and place of birth once. Their chart, their reading for each day and the answers to their questions all come from those details. Someone who does not know their birth time still gets a chart, with the few details that depend on the exact time left out.',
  'Planet positions are calculated with Swiss Ephemeris, using the Lahiri ayanamsa for Vedic charts. An AI model then writes the reading in plain words from those calculated facts. The AI model explains. It does not do the calculating.',
  'Readings describe tendencies, not certainties. Timing is given as ranges of months, never as a date or a promise. For health, legal or money decisions the site tells people to speak to a qualified professional.',
  'The vibe score says how well two charts fit. In Western astrology it is out of 100 and compares the signs of the Sun, Moon, Venus, Mars and rising sign in the two charts. In Vedic astrology it is the traditional 36-point kundli match: eight tests that compare the two Moon positions, plus a Manglik check, with 18 as the traditional pass mark.',
  'Vibe check: a member sends a link to someone they know. That person adds their own birth details and sees the score for the two of them without an account. The reasons behind the score need a free account.',
  'Vibe match: an optional profile for meeting new people, shown best match first. A chat opens only after both people have liked each other. A person checks every photo before others see it.',
  'Family mode: a member can invite a parent to look with them. The member chooses what the parent can do, sees everything they did, and can stop it at any time.',
  'Ask your chart: a member asks a question, such as when a good period for a job change is, and gets an answer drawn from their own chart.',
  "Other people never see a member's date, time or place of birth. A member can delete their account, and everything in it, at any time.",
];

/** The whole of /llms.txt, as text. `posts` are the blog posts that are out (cards from lib/blog/live.mjs), newest first. */
export function llmsText(posts = []) {
  const languages = LANGUAGES.map((l) => l.name);
  const out = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_NAME} is a free astrology and matching website. It draws a person's birth chart, explains it in plain words, gives them a reading for each day, and shows them people whose charts fit theirs. It works in both Western and Vedic astrology.`,
    '',
    ...FACTS.map((fact) => `- ${fact}`),
    `- The site can be read in ${languages.length} languages: ${languages.join(', ')}. The public pages are served in English, and a visitor changes the language on the page.`,
  ];
  for (const [group, heading, line] of SECTIONS) {
    const pages = PUBLIC_PAGES.filter((page) => page.group === group);
    if (!pages.length) continue;
    out.push('', `## ${heading}`, '');
    if (line) out.push(line, '');
    for (const page of pages) out.push(`- [${page.name}](${pageUrl(page.path)}): ${page.note}`);
  }
  if (posts.length) {
    out.push('', '## Blog', '', 'Posts that are out, newest first. A new one goes out every Friday.', '');
    for (const post of posts) out.push(`- [${post.title}](${pageUrl(`/blog/${post.slug}`)}): ${post.meta}`);
  }
  return `${out.join('\n')}\n`;
}
