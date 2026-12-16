import { Privacy } from '@/pages/Legal.jsx';
import { pageMeta } from '@/lib/seo.mjs';

export const metadata = pageMeta({ title: 'Privacy policy', description: 'What vibesettinz holds about you, who can see it, and your rights.', path: '/privacy' });
export default function Page() { return <Privacy />; }
