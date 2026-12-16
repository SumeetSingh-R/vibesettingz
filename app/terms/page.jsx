import { Terms } from '@/pages/Legal.jsx';
import { pageMeta } from '@/lib/seo.mjs';

export const metadata = pageMeta({ title: 'Terms of use', description: 'The terms for using vibesettinz.', path: '/terms' });
export default function Page() { return <Terms />; }
