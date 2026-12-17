// Words the public pages show to search engines and in link previews.
import { PAIRS, pairTitle } from './pairs.mjs';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || 'https://www.vibesettinz.com';
export const SITE_NAME = 'vibesettinz';
export const TAGLINE = 'Read your birth chart. Meet people who fit it.';
export const DESCRIPTION = 'vibesettinz draws your birth chart, explains it in plain words, gives you a reading for each day, and shows you people whose charts fit yours. Western and Vedic astrology. Free to use.';
export const SIGN_NAMES = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
export const signSlug = (name) => name.toLowerCase();

// ---------- the public pages ----------
// Every page a visitor can read without an account, in one list. The sitemap (app/sitemap.js) and the
// guide for AI assistants (/llms.txt, written in llms.mjs) are both made from it, so the two cannot
// drift apart. A new public page is added here once; a test checks that every entry is a real page and
// that robots.txt leaves it open.
//  - name, note: how /llms.txt lists the page
//  - group: which part of /llms.txt it sits in ('main', 'guides', 'signs', 'pairs', 'account' or 'legal')
//  - changes: how often its words change. A 'daily' page carries the day's reading.
//  - priority: the sitemap's hint of how much the page matters, from 0 to 1
export const PUBLIC_PAGES = [
  { path: '/', name: 'Home', note: 'What vibesettinz does, how it works, the day\'s horoscope, and the questions people ask first.', group: 'main', changes: 'daily', priority: 1 },
  { path: '/horoscope', name: "Today's horoscope for every sign", note: 'A free daily reading for all twelve signs, worked out from where the Moon and planets are today. Western and Vedic.', group: 'main', changes: 'daily', priority: 0.9 },
  ...SIGN_NAMES.map((name) => ({ path: `/horoscope/${signSlug(name)}`, name: `${name} horoscope today`, note: `Today's reading for ${name}: what the day is good for, and what to go gently with.`, group: 'signs', changes: 'daily', priority: 0.8 })),
  { path: '/kundli-matching', name: 'Kundli matching: how the 36 points work', note: 'Kundli matching (kundali milan, guna milan) test by test: the eight tests, how the 36 points are given, Nadi, Bhakoot, Gana and Manglik dosha, and when a dosha is cancelled.', group: 'guides', changes: 'monthly', priority: 0.7 },
  { path: '/birth-chart', name: 'Your birth chart: what it shows and how to read it', note: 'What a Western birth chart is, what the Sun, Moon, rising sign and houses mean, and how two charts are compared (synastry).', group: 'guides', changes: 'monthly', priority: 0.7 },
  { path: '/vibe-score', name: 'How the vibe score works', note: 'The full scoring method: the five placements compared, the points for each pairing, a worked example, and the 36-point Vedic match.', group: 'guides', changes: 'monthly', priority: 0.7 },
  { path: '/compatibility', name: 'Compatibility by sign', note: 'The list of sign-pair pages.', group: 'guides', changes: 'monthly', priority: 0.6 },
  ...PAIRS.map((pair) => ({ path: `/compatibility/${pair.slug}`, name: pairTitle(pair), note: 'What astrology says about this pair of signs, the points it earns in the vibe score, and the kundli view when these are the two Moon signs.', group: 'pairs', changes: 'monthly', priority: 0.6 })),
  { path: '/blog', name: 'Blog', note: 'Plain-words posts on birth charts, kundli matching and what a score can and cannot say. A new one every Friday.', group: 'main', changes: 'weekly', priority: 0.7 },
  { path: '/about', name: 'About vibesettinz', note: 'How charts and scores are calculated, what the AI model does and does not do, and what happens to a person\'s details.', group: 'main', changes: 'monthly', priority: 0.5 },
  { path: '/sign-in', name: 'Sign in or create an account', note: 'Where a visitor creates a free account or signs in, with email or Google.', group: 'account', changes: 'yearly', priority: 0.3 },
  { path: '/terms', name: 'Terms of use', note: 'The terms for using vibesettinz.', group: 'legal', changes: 'yearly', priority: 0.2 },
  { path: '/privacy', name: 'Privacy policy', note: 'What is collected, who sees it, and how to have it deleted.', group: 'legal', changes: 'yearly', priority: 0.2 },
  { path: '/cookies', name: 'Cookies', note: 'What the site stores in the browser, and the choices a visitor has.', group: 'legal', changes: 'yearly', priority: 0.2 },
];
/** The full address of a page on the live site. */
export const pageUrl = (path) => `${SITE_URL}${path}`;

// ---------- link previews ----------
// When a link is pasted into a chat or a post, the app there draws a card from these: a title, a line
// of description and a picture. The pictures are drawn by scripts/build-share-images.mjs, 1200 x 630,
// with everything that matters inside the middle square, because many apps crop to a square.
// A picture that changes gets a new file name: apps keep the old one for a long time otherwise.
export const SHARE_LINE = 'Your birth chart in plain words, a reading for each day, and people whose charts fit yours. Western and Vedic astrology. Free to use.';
export const SHARE_IMAGES = {
  home: { url: '/share-home.jpg', width: 1200, height: 630, type: 'image/jpeg', alt: 'vibesettinz. Read your birth chart. Meet people who fit it.' },
  vibe: { url: '/share-vibe.jpg', width: 1200, height: 630, type: 'image/jpeg', alt: 'Check your vibe. See how your two charts fit.' },
};

/**
 * What one page says about itself, to search engines and to the apps that draw a card for its link.
 *  - title: the page's own title (the site name is added to the browser tab, not to the card)
 *  - path: the page's address, for the canonical link and the card's link
 *  - image: which picture the card shows ('home' or 'vibe')
 *  - index: false for a page that should not be listed by search engines
 * A page's card settings replace the site-wide ones whole, so every part is given here each time.
 */
export function pageMeta({ title, description = DESCRIPTION, path, image = 'home', cardTitle = title ?? TAGLINE, cardLine = title ? description : SHARE_LINE, index = true }) {
  // `image` is one of the site's two pictures by name, or a picture of the page's own: { url, width, height, type, alt }.
  const picture = typeof image === 'object' ? image : SHARE_IMAGES[image] ?? SHARE_IMAGES.home;
  return {
    ...(title ? { title } : {}),
    description,
    ...(index ? { alternates: { canonical: path } } : { robots: { index: false } }),
    openGraph: { type: 'website', siteName: SITE_NAME, title: cardTitle, description: cardLine, url: path, images: [picture] },
    twitter: { card: 'summary_large_image', title: cardTitle, description: cardLine, images: [{ url: picture.url, alt: picture.alt }] },
  };
}

// ---------- facts for search engines, in their own format (schema.org JSON-LD) ----------
/** The text of a <script type="application/ld+json"> block. "<" is escaped so no value can end the script early. */
export const jsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

/** Who the site is. On every page. No social accounts are listed because there are none to list yet. */
export const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  description: DESCRIPTION,
};

/** The home page's questions and answers, as a search engine reads them. `faqs` is [[question, answer], …] in English. */
export const faqPage = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
});

/** One blog post, as a search engine reads it: who wrote it, when, and its picture. `card` is from lib/blog/live.mjs. */
export const articleData = (card, image) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: card.title,
  description: card.meta,
  datePublished: card.publish_at,
  dateModified: card.updated_at ?? card.publish_at,
  image: [`${SITE_URL}${image}`],
  mainEntityOfPage: `${SITE_URL}/blog/${card.slug}`,
  author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` } },
});
