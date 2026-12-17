import { SITE_URL } from '../web/src/lib/seo.mjs';

// Public pages may be listed; members' pages and the backend are of no use to a search engine.
// Vibe check links (/m/) and family invite links (/f/) are left out too. They are made to be pasted into
// chats, and the apps there read this file before drawing a card for a link: listed here, those links
// would show as bare addresses. Both pages carry a noindex tag, which is what keeps them out of search.
// Nothing here singles out one crawler: search engines and AI assistants get the same rules, and the
// guide written for assistants (/llms.txt) is open to all of them.
// The staff area is left out of this list on purpose: this file is public, so naming it here would
// advertise its address. Its pages carry a noindex tag instead, and nothing on the site links to it
// for anyone who is not staff.
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/today', '/ask', '/profile', '/discover', '/invite', '/family', '/notifications', '/people/', '/chats', '/me', '/charts', '/match', '/welcome'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
