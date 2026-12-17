import { CompatibilityIndex } from '@/pages/Guides.jsx';
import { pageMeta } from '@/lib/seo.mjs';

export const metadata = pageMeta({
  title: 'Compatibility by sign',
  description: 'How pairs of zodiac signs sit with each other: what astrology says about each pairing, and the points it earns in the vibe score.',
  path: '/compatibility',
});
export default function Page() { return <CompatibilityIndex />; }
