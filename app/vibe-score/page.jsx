import { VibeScore } from '@/pages/Guides.jsx';
import { pageMeta } from '@/lib/seo.mjs';

export const metadata = pageMeta({
  title: 'How the vibe score works',
  description: 'The full method behind the vibesettinz vibe score: the five placements compared, the points for each pairing, a worked example, and the traditional 36-point Vedic match.',
  path: '/vibe-score',
});
export default function Page() { return <VibeScore />; }
