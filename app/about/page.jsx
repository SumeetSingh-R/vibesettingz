import About from '@/pages/About.jsx';
import { pageMeta } from '@/lib/seo.mjs';

export const metadata = pageMeta({ title: 'About vibesettinz', description: 'What vibesettinz is, how charts and scores are calculated, and what it does with your details.', path: '/about' });
export default function Page() { return <About />; }
