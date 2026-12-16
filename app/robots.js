import { SITE_URL } from '../web/src/lib/seo.mjs';

// Public pages may be listed; members' pages and the backend are of no use to a search engine.
// The staff area is left out of this list on purpose: this file is public, so naming it here would
// advertise its address. Its pages carry a noindex tag instead, and nothing on the site links to it
// for anyone who is not staff.
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/today', '/ask', '/profile', '/discover', '/invite', '/m/', '/family', '/f/', '/notifications', '/people/', '/chats', '/me', '/charts', '/match', '/welcome'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
