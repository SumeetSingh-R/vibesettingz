import { BlogIndex } from '@/pages/Blog.jsx';
import { pageMeta } from '@/lib/seo.mjs';
import { liveBlog, BLOG_REFRESH } from '../../api/lib/blog.mjs';

// The list of posts that are out. Worked out again every ten minutes, so a new post shows on its Friday
// without a build.
export const revalidate = 600; // = BLOG_REFRESH; Next.js needs the number written here
export const metadata = pageMeta({
  title: 'Blog',
  description: 'Plain-words guides to birth charts, kundli matching, and what a score can and cannot tell you. A new post every Friday.',
  path: '/blog',
});
void BLOG_REFRESH;

export default async function Page() {
  return <BlogIndex initial={await liveBlog()} />;
}
