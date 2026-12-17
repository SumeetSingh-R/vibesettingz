// Pages about a pair of signs: /compatibility/aries-leo and so on.
// Twelve pairs to begin with, chosen so every sign is in exactly two and the easy and the hard kinds
// of pairing are both there. To add one, add a line to PAIRS: the page, the sitemap entry, the link
// from each sign's horoscope page and the line in /llms.txt all follow from it.
//
// What a page says comes from three places, and nothing else:
//  - the signs' own facts (signFacts.mjs)
//  - how far apart the two signs sit, which is what both astrology and the vibe score go by
//  - the engine: the points the vibe score gives this pairing, and what the 36-point match says
//    when these are the two Moon signs
// The `note` is the one hand-written part: what tradition says tends to work, and what to watch.
import { signFacts } from './signFacts.mjs';
import { SIGN_FIT, SIGN_PAIRINGS, signGap, moonSignPair } from '../../../engine/src/match.mjs';

export const PAIRS = [
  [1, 5, 'Plenty of energy, play and a shared appetite for doing things. Both like to lead, so this pair does best when each has a field of their own to shine in.'],
  [4, 8, 'Both read feeling easily and put loyalty first, so closeness comes fast. The work is to say things out loud instead of expecting to be sensed, and not to let hurt turn into silence.'],
  [2, 6, 'Practical and dependable, each shows care through what they do. Routine can quietly take over, so it helps to plan things that are for pleasure only.'],
  [3, 7, 'Talk comes easily and so does a shared social life. Both can see every side of a question, so decisions drift unless they agree who decides what.'],
  [1, 7, 'Aries acts first and Libra weighs things first. Each has what the other lacks, which is the attraction; the friction is over pace, and over how blunt to be.'],
  [2, 8, 'Deep loyalty and a strong physical pull. Neither gives way easily, so talk about money, trust and what belongs to whom is better had early than late.'],
  [5, 11, 'Leo brings personal warmth and Aquarius brings the wider circle of friends and ideas. Admiration runs both ways; the strain comes when Leo wants attention and Aquarius wants space.'],
  [6, 12, 'Virgo sorts the details and Pisces feels the whole. They steady and soften each other, as long as Virgo holds back the criticism and Pisces does not drift from what was agreed.'],
  [3, 9, 'Both are curious and love to talk, travel and learn. Gemini collects facts and Sagittarius looks for the meaning; follow-through is the part that needs attention.'],
  [4, 10, 'Home on one side and work on the other, with both serious about security and family. Cancer needs warmth to be said; Capricorn tends to show it by providing.'],
  [9, 12, 'Both are idealists, generous, and traditionally ruled by Jupiter. Sagittarius is blunt where Pisces is easily hurt, and shared plans can stay as plans.'],
  [10, 11, 'Both are traditionally ruled by Saturn and share seriousness and staying power. Capricorn keeps to the rules and Aquarius rewrites them, which is the argument to expect.'],
].map(([a, b, note]) => ({ a, b, note, slug: `${signFacts(a).slug}-${signFacts(b).slug}` }));

// What the distance between two signs means, in the words astrology uses for it. `lede` and `earns` are
// whole sentences ({0} and {1} are the two signs, or the share of the points) so that each can be
// translated as a sentence, not pieced together from parts.
export const KINDS = {
  0: { name: 'the same sign', aspect: 'a conjunction', lede: '{0} and {1} are the same sign, which astrology calls a conjunction.', earns: 'The same sign earns {0}.', text: 'Two people of the same sign understand each other quickly, and share the same blind spots.' },
  1: { name: 'neighbouring signs', aspect: null, lede: '{0} and {1} are neighbouring signs.', earns: 'Neighbouring signs earn {0}.', text: 'Neighbouring signs share neither an element nor a quality, so they have little in common to begin with. Tradition reads this as a pair that has to adjust to each other, and that often learns the most from the difference.' },
  2: { name: 'two signs apart', aspect: 'a sextile', lede: '{0} and {1} are two signs apart, which astrology calls a sextile.', earns: 'Signs two apart earn {0}.', text: 'Signs two apart have elements that go well together (fire with air, earth with water). Tradition reads this as an easy, friendly pairing that still has enough difference to stay interesting.' },
  3: { name: 'three signs apart', aspect: 'a square', lede: '{0} and {1} are three signs apart, which astrology calls a square.', earns: 'Signs three apart earn {0}.', text: 'Signs three apart share a quality but have elements that pull against each other. Tradition reads this as friction: the kind that either sharpens two people or wears them down, depending on how they handle it.' },
  4: { name: 'four signs apart', aspect: 'a trine', lede: '{0} and {1} are four signs apart, which astrology calls a trine.', earns: 'Signs four apart earn {0}.', text: 'Signs four apart share an element, so the two tend to want the same things from a day. Tradition reads this as the easiest of the sign relationships. The risk is taking the ease for granted.' },
  5: { name: 'five signs apart', aspect: null, lede: '{0} and {1} are five signs apart.', earns: 'Signs five apart earn {0}.', text: 'Signs five apart share neither an element nor a quality. Tradition reads this as a pair that sees the world differently and has to keep adjusting.' },
  6: { name: 'opposite signs', aspect: 'an opposition', lede: '{0} and {1} are opposite signs, which astrology calls an opposition.', earns: 'Opposite signs earn {0}.', text: 'Opposite signs share a quality and have elements that feed each other (fire with air, earth with water). Tradition reads this as strong attraction with tension built in: each has what the other lacks.' },
};

export const pairBySlug = (slug) => PAIRS.find((p) => p.slug === slug) ?? null;
export const pairsWith = (n) => PAIRS.filter((p) => p.a === n || p.b === n);
export const pairTitle = (pair) => `${signFacts(pair.a).name} and ${signFacts(pair.b).name} compatibility`;

/** Everything one pair page shows. */
export function pairFacts(pair) {
  const a = signFacts(pair.a);
  const b = signFacts(pair.b);
  const gap = signGap(pair.a, pair.b);
  const fit = SIGN_FIT[gap];
  return {
    ...pair, a, b, gap, kind: KINDS[gap], fit,
    // The points each pairing in the vibe score would give if both placements fell in these two signs.
    points: SIGN_PAIRINGS.map(({ name, points }) => ({ name, max: points, score: Math.round(points * fit) })),
    moon: moonSignPair(pair.a, pair.b),
  };
}
