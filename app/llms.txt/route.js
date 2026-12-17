import { llmsText } from '../../web/src/lib/llms.mjs';
import { liveBlog } from '../../api/lib/blog.mjs';

// /llms.txt: a guide to the site for AI assistants (see web/src/lib/llms.mjs for what it says and why).
// Written again at most once an hour, so a blog post is listed once it is out. Sent as plain text so a
// browser shows it instead of offering it as a download.
export const revalidate = 3600;

export async function GET() {
  return new Response(llmsText(await liveBlog()), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
