import { InviteLink } from '@/pages/Invite.jsx';

// A vibe check link. It is open to everyone: someone with no account gets a first look at the score,
// and a member accepts it. Links are private to the people they were sent to, so they are not listed.
export const metadata = {
  title: 'A vibe check for you',
  description: 'Add your birth details to see how your two charts fit. You do not need an account to see your score.',
  robots: { index: false },
};
export default function Page() { return <InviteLink />; }
