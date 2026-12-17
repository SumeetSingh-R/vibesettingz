// What the blog pages need worked out from the publishing rows: which posts to show, in what order,
// and a few facts about each. Shared by the live site's server pages, the browser and the prototype.
import { SCHEDULE, planned } from './schedule.mjs';
import { POSTS, written } from './posts.mjs';

/** One post as a list shows it. `row` is { slug, publish_at } from the database. */
export function blogCard(row) {
  const plan = planned(row.slug);
  const post = POSTS[row.slug];
  return { slug: row.slug, n: plan.n, title: plan.title, audience: plan.audience, tool: plan.tool, keyword: plan.keyword, publish_at: row.publish_at, updated_at: row.updated_at ?? row.publish_at, meta: post.meta, motif: post.motif };
}
/** The posts that are out, newest first. Rows for posts that are not in the plan or not written are left out. */
export const blogCards = (rows) => (rows ?? []).filter((row) => planned(row.slug) && written(row.slug)).map(blogCard).sort((x, y) => Date.parse(y.publish_at) - Date.parse(x.publish_at));

/** Every word a reader sees in a post's body, for counting. */
export function postText(post) {
  const of = (block) => (typeof block === 'string' ? [block]
    : block.list ? block.list
    : block.table ? [block.table.caption, ...block.table.head, ...block.table.rows.flat()]
    : block.card ? [block.card.title, ...block.card.items.flat(), block.card.note ?? '']
    : block.cards ? block.cards.flat()
    : block.callout ? [block.callout.title, block.callout.text] : []);
  return [post.answer, ...post.sections.flatMap((s) => [s.h, ...s.blocks.flatMap(of)]), ...post.faq.flat()].join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
}
export const wordsIn = (post) => postText(post).split(/\s+/).filter(Boolean).length;

/** Where each post's link-preview picture is kept. */
export const postImage = (slug) => `/blog/${slug}.jpg`;
/** The plan, with each post's row from the database beside it: for the admin list. */
export const planWithRows = (rows) => SCHEDULE.map((plan) => ({ ...plan, row: (rows ?? []).find((r) => r.slug === plan.slug) ?? null, written: written(plan.slug) }));
