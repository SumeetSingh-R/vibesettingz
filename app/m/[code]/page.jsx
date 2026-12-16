import { InviteLink } from '@/pages/Invite.jsx';
import { pageMeta } from '@/lib/seo.mjs';
import { createDb } from '../../../api/lib/db.mjs';

// A vibe check link. It is open to everyone: someone with no account gets a first look at the score,
// and a member accepts it. Links are private to the people they were sent to, so they are not listed.

/** The sender's first name, for the card a chat app draws when the link is shared. Never holds the page up. */
async function senderName(code) {
  if (!/^[a-z0-9]{10,16}$/.test(code)) return null;
  try {
    const peek = await Promise.race([createDb(null).peekInvite(code), new Promise((resolve) => setTimeout(() => resolve(null), 1500))]);
    return typeof peek?.name === 'string' ? peek.name.trim().slice(0, 40) || null : null;
  } catch { return null; }
}

export async function generateMetadata({ params }) {
  const { code } = await params;
  const clean = String(code ?? '').toLowerCase();
  const name = await senderName(clean);
  return pageMeta({
    title: name ? `${name} sent you a vibe check` : 'A vibe check for you',
    description: 'Add your birth details to see how your two charts fit. You do not need an account to see your score.',
    path: `/m/${clean}`,
    image: 'vibe',
    index: false,
  });
}

export default function Page() { return <InviteLink />; }
