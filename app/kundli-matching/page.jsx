import { KundliMatching } from '@/pages/Guides.jsx';
import { pageMeta } from '@/lib/seo.mjs';

export const metadata = pageMeta({
  title: 'Kundli matching (kundali milan): how the 36 points work',
  description: 'Kundli matching explained test by test: the eight tests of guna milan, how the 36 points are given, Nadi, Bhakoot, Gana and Manglik dosha, and when a dosha is cancelled.',
  path: '/kundli-matching',
});
export default function Page() { return <KundliMatching />; }
