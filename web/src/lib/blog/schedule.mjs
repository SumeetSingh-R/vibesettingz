// The blog's publishing plan: twenty posts, one every Friday, from the blog plan of 17 December 2026.
//
// Each post's day is kept in the database (table `blog_posts`, seeded from this list by migration
// 20261217020000_blog.sql), so a day can be changed from Admin without touching the code. This file is
// the plan the table was seeded from, and holds what does not change: number, address, audience, title,
// keyword and tool. The clickable prototype's stand-in backend uses this list in place of the table.
//
// A post is shown to visitors once two things are true: its text has been written (posts.mjs) and
// its publish time has passed. Nothing has to be built or deployed on the day.
//
// `n` is the post's number in the plan. The order below is the order they go out.
// Post 7 (zodiac compatibility) was written for the Friday before Valentine's Day, so it keeps
// 12 February 2027 and post 10 (the twelve houses) takes its earlier slot. Everything else runs in
// plan order.

/** The first Friday. Every later post is seven days after the one before. */
export const FIRST_FRIDAY = '2026-12-11';
/** Posts go out at 9 in the morning, India time, which is still early on Friday in Europe. */
export const PUBLISH_TIME = 'T09:00:00+05:30';

const PLAN = [
  [1, 'sun-moon-rising-signs', 'both', 'Sun, Moon and rising: how to read your big three', 'sun moon rising signs', 'draw'],
  [2, 'kundli-matching-36-gunas-explained', 'india', 'Kundli matching: what the 36 gunas actually measure', 'kundli matching', 'match'],
  [3, 'vedic-vs-western-astrology', 'both', 'Vedic vs Western astrology: why your sign changes', 'vedic vs western astrology', 'draw'],
  [4, 'synastry-chart-explained', 'international', 'Synastry: how two birth charts are compared', 'synastry chart', 'check'],
  [5, 'manglik-dosha-meaning-cancellation', 'india', 'Manglik dosha: what it means and when it cancels', 'manglik dosha', 'match'],
  [6, 'birth-chart-without-birth-time', 'both', 'No birth time? What your chart can still tell you', 'birth chart without birth time', 'draw'],
  [10, '12-houses-astrology-explained', 'international', 'The 12 houses of a birth chart, in plain words', 'astrology houses explained', 'draw'],
  [8, 'venus-and-mars-signs', 'international', 'Venus and Mars signs: how you love, what you chase', 'venus sign meaning', 'draw'],
  [9, 'how-many-gunas-should-match', 'india', 'How many gunas should match for marriage?', 'how many gunas should match', 'match'],
  [7, 'zodiac-compatibility-beyond-sun-signs', 'both', 'Zodiac compatibility: what Sun signs miss', 'zodiac compatibility', 'check'],
  [11, 'nakshatra-meaning', 'india', 'Nakshatra: your Moon\'s star and why matching uses it', 'nakshatra meaning', 'draw'],
  [12, 'what-is-a-vibe-score', 'both', 'What is a Vibe score? How two charts are scored', 'astrology compatibility score', 'vibe'],
  [13, 'nadi-dosha-bhakoot-dosha', 'india', 'Nadi dosha and Bhakoot dosha, explained calmly', 'nadi dosha', 'match'],
  [14, 'moon-sign-compatibility', 'international', 'Moon sign compatibility: the emotional match', 'moon sign compatibility', 'check'],
  [15, 'does-astrology-compatibility-work', 'both', 'Does astrology compatibility work? An honest answer', 'does astrology compatibility work', 'check'],
  [16, 'love-or-arranged-marriage-kundli', 'india', 'Love or arranged? What the 5th and 7th house show', 'love marriage in kundli', 'ask'],
  [17, 'saturn-return-meaning', 'international', 'Saturn return: what happens around 29', 'saturn return', 'draw'],
  [18, 'mahadasha-explained', 'india', 'Mahadasha: the Vedic life periods and how to read yours', 'mahadasha', 'ask'],
  [19, 'first-date-ideas-zodiac-sign', 'both', 'First date by zodiac sign: what to talk about', 'first date ideas by zodiac sign', 'vibe'],
  [20, 'kundli-vs-birth-chart-couples', 'both', 'Kundli meets birth chart: one couple, two traditions', 'kundli vs birth chart', 'match'],
];

const addDays = (date, days) => { const [y, m, d] = date.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10); };

/** Every post in the order it goes out, with the Friday it is due. */
export const SCHEDULE = PLAN.map(([n, slug, audience, title, keyword, tool], i) => ({
  n, slug, audience, title, keyword, tool,
  date: addDays(FIRST_FRIDAY, i * 7),
  publishAt: `${addDays(FIRST_FRIDAY, i * 7)}${PUBLISH_TIME}`,
}));

export const AUDIENCES = { both: 'For everyone', india: 'India', international: 'International' };
export const planned = (slug) => SCHEDULE.find((p) => p.slug === slug) ?? null;
export const byNumber = (n) => SCHEDULE.find((p) => p.n === n) ?? null;
