import { notFound } from 'next/navigation';
import { BlogPost } from '@/pages/Blog.jsx';
import { pageMeta, jsonLd, faqPage, articleData } from '@/lib/seo.mjs';
import { POSTS } from '@/lib/blog/posts.mjs';
import { postImage } from '@/lib/blog/live.mjs';
import { liveBlog } from '../../../api/lib/blog.mjs';

// One post. A post that is not out yet answers "not found"; the page is worked out again every ten
// minutes, so it starts answering on its Friday without a build. Staff read a waiting post at
// /admin/blog/<slug> instead.
export const revalidate = 600;
export const dynamicParams = true;
export function generateStaticParams() { return []; }

async function find(params) {
  const { slug } = await params;
  const live = await liveBlog();
  const found = live.find((post) => post.slug === slug);
  // The page is handed this one post's text. The other nineteen are not sent to the browser.
  return found ? { found: { ...found, preview: false, status: 'scheduled' }, body: POSTS[found.slug], live } : null;
}

export async function generateMetadata({ params }) {
  const answer = await find(params);
  if (!answer) return { robots: { index: false } };
  const { found } = answer;
  const post = POSTS[found.slug];
  return {
    ...pageMeta({
      title: post.titleTag, description: post.meta, path: `/blog/${found.slug}`, cardTitle: found.title,
      image: { url: postImage(found.slug), width: 1200, height: 630, type: 'image/jpeg', alt: found.title },
    }),
    // The title tag is written whole in the plan, so the site name is not added to it.
    title: { absolute: post.titleTag },
    openGraph: { type: 'article', siteName: 'vibesettinz', title: found.title, description: post.meta, url: `/blog/${found.slug}`, publishedTime: found.publish_at, modifiedTime: found.updated_at, images: [{ url: postImage(found.slug), width: 1200, height: 630, type: 'image/jpeg', alt: found.title }] },
  };
}

export default async function Page({ params }) {
  const answer = await find(params);
  if (!answer) notFound();
  const post = POSTS[answer.found.slug];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleData(answer.found, postImage(answer.found.slug))) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqPage(post.faq)) }} />
      <BlogPost slug={answer.found.slug} initial={answer} />
    </>
  );
}
