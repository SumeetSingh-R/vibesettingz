// The blog, as the server pages need it: which posts are out right now.
// The answer comes from the database (function blog_list), so a post appears when its time passes with
// nothing built or deployed. Pages that use this are rebuilt every few minutes (see app/blog).
import { createDb } from './db.mjs';
import { blogCards } from '../../web/src/lib/blog/live.mjs';

/** How long a blog page is kept before it is worked out again, in seconds: a post is out within this long of its time. */
export const BLOG_REFRESH = 600;

/** The posts that are out, newest first, as cards. Never holds a page up: if the database cannot be reached in time, none. */
export async function liveBlog() {
  try {
    const rows = await Promise.race([createDb(null).blogList(), new Promise((resolve) => setTimeout(() => resolve(null), 4000))]);
    return blogCards(rows ?? []);
  } catch { return []; }
}
