import { PUBLIC_PAGES, pageUrl } from '../web/src/lib/seo.mjs';
import { LEGAL } from '../config/legal.mjs';

// /sitemap.xml: every public page, from the one list in seo.mjs.
// A date is given only where it is true. The pages that carry the day's reading changed today (the
// reading's day turns over on London time, as in api/lib/pages.mjs), and the legal pages changed on the
// day their current version took effect. The other pages give no date: a guessed one teaches a search
// engine to stop trusting the dates in this file.
// Written again at most once an hour, so "today" stays today between builds.
export const revalidate = 3600;

const LEGAL_PAGES = new Set(['/terms', '/privacy', '/cookies']);

export default function sitemap() {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());
  return PUBLIC_PAGES.map((page) => {
    const lastModified = page.changes === 'daily' ? today : LEGAL_PAGES.has(page.path) ? LEGAL.version : null;
    return { url: pageUrl(page.path), ...(lastModified ? { lastModified } : {}), changeFrequency: page.changes, priority: page.priority };
  });
}
