import { BirthChart } from '@/pages/Guides.jsx';
import { pageMeta } from '@/lib/seo.mjs';

export const metadata = pageMeta({
  title: 'Birth chart: what it shows, and how two charts are compared',
  description: 'What a birth chart (natal chart) is, what the Sun, Moon, rising sign and twelve houses mean, and how synastry compares two charts. Draw yours free.',
  path: '/birth-chart',
});
export default function Page() { return <BirthChart />; }
