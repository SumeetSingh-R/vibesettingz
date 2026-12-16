import SignIn from '@/pages/SignIn.jsx';
import { pageMeta } from '@/lib/seo.mjs';

export const metadata = pageMeta({ title: 'Sign in or create an account', description: 'Sign in to vibesettinz, or create a free account to read your birth chart and meet people who fit it.', path: '/sign-in' });
export default function Page() { return <SignIn />; }
