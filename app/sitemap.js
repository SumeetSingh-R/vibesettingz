import { PUBLIC_PAGES, pageUrl } from '../web/src/lib/seo.mjs';
import { LEGAL } from '../config/legal.mjs';
import { liveBlog } from '../api/lib/blog.mjs';

// /sitemap.xml: every public page from the one list in seo.mjs, then every blog post that is out.
// A date is given only where it is true. The pages that carry the day's reading changed today (the
// reading's day turns over on London time, as in api/lib/pages.mjs), the legal pages changed on the
// day their current version took effect, and a blog post changed on the day it went out. The other
// pages give no date: a guessed one teaches a search engine to stop trusting the dates in this file.
// Written again at most once an hour, so "today" stays today and a new post is added on its Friday.
export const revalidate = 3600;

const LEGAL_PAGES = new Set(['/terms', '/privacy', '/cookies']);

export default async function sitemap() {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());
  const pages = PUBLIC_PAGES.map((page) => {
    const lastModified = page.changes === 'daily' ? today : LEGAL_PAGES.has(page.path) ? LEGAL.version : null;
    return { url: pageUrl(page.path), ...(lastModified ? { lastModified } : {}), changeFrequency: page.changes, priority: page.priority };
  });
  const posts = (await liveBlog()).map((post) => ({ url: pageUrl(`/blog/${post.slug}`), lastModified: String(post.updated_at).slice(0, 10), changeFrequency: 'monthly', priority: 0.6 }));
  return [...pages, ...posts];
}
