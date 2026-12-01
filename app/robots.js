import { SITE_URL } from '../web/src/lib/seo.mjs';

// Public pages may be listed; members' pages and the backend are of no use to a search engine.
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/today', '/ask', '/profile', '/discover', '/invite', '/m/', '/family', '/f/', '/notifications', '/people/', '/chats', '/admin', '/me', '/charts', '/match', '/welcome'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
