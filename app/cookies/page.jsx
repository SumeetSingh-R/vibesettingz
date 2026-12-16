import { Cookies } from '@/pages/Legal.jsx';
import { pageMeta } from '@/lib/seo.mjs';

export const metadata = pageMeta({ title: 'Cookies and what is kept on your device', description: 'What vibesettinz keeps on your device, and how to clear it.', path: '/cookies' });
export default function Page() { return <Cookies />; }
