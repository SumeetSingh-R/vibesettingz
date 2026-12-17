import { SITE_URL, SITE_NAME } from '../../../web/src/lib/seo.mjs';
import { liveBlog } from '../../../api/lib/blog.mjs';

// /blog/rss.xml: the posts that are out, for feed readers. Written again at most once an hour.
export const revalidate = 3600;

const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const posts = await liveBlog();
  const items = posts.map((post) => `    <item>
      <title>${esc(post.title)}</title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.publish_at).toUTCString()}</pubDate>
      <description>${esc(post.meta)}</description>
    </item>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`${SITE_NAME} blog`)}</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>Plain-words guides to birth charts, kundli matching, and what a score can and cannot tell you.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } });
}
