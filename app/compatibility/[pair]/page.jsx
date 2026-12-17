import { notFound } from 'next/navigation';
import Compatibility from '@/pages/Compatibility.jsx';
import { pageMeta } from '@/lib/seo.mjs';
import { PAIRS, pairBySlug, pairTitle } from '@/lib/pairs.mjs';
import { signFacts } from '@/lib/signFacts.mjs';

// One page per pair of signs in lib/pairs.mjs. Any other address is "not found".
export const dynamicParams = false;
export function generateStaticParams() { return PAIRS.map((pair) => ({ pair: pair.slug })); }

export async function generateMetadata({ params }) {
  const pair = pairBySlug((await params).pair);
  if (!pair) return {};
  const [a, b] = [signFacts(pair.a).name, signFacts(pair.b).name];
  return pageMeta({
    title: pairTitle(pair),
    description: `${a} and ${b} together: what astrology says about the pairing, the points it earns in the vibe score, and what kundli matching says when these are the two Moon signs.`,
    path: `/compatibility/${pair.slug}`,
  });
}

export default async function Page({ params }) {
  const pair = pairBySlug((await params).pair);
  if (!pair) notFound();
  return <Compatibility pair={pair} />;
}
