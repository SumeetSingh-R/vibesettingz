import { notFound } from 'next/navigation';
import Horoscope from '../../../web/src/pages/Horoscope.jsx';
import { todaysHoroscope, signWeek } from '../../../api/lib/pages.mjs';
import { SIGN_NAMES, signSlug } from '../../../web/src/lib/seo.mjs';
import { pageMeta } from '@/lib/seo.mjs';

// One page per sign, each with today's reading and the week ahead for that sign in its HTML.
export const revalidate = 1800;
export const dynamicParams = false;
export function generateStaticParams() { return SIGN_NAMES.map((name) => ({ sign: signSlug(name) })); }

const numberOf = (slug) => SIGN_NAMES.findIndex((name) => signSlug(name) === slug) + 1;

export async function generateMetadata({ params }) {
  const { sign } = await params;
  const n = numberOf(sign);
  if (!n) return {};
  const name = SIGN_NAMES[n - 1];
  return pageMeta({
    title: `${name} horoscope today`,
    description: `Today's free horoscope for ${name}: what the day is good for, and what to go gently with. Worked out from where the Moon and planets are today.`,
    path: `/horoscope/${sign}`,
  });
}

export default async function Page({ params }) {
  const { sign } = await params;
  const n = numberOf(sign);
  if (!n) notFound();
  return <Horoscope initial={await todaysHoroscope()} sign={n} more={await signWeek(n)} />;
}
