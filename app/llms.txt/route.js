import { llmsText } from '../../web/src/lib/llms.mjs';

// /llms.txt: a guide to the site for AI assistants (see web/src/lib/llms.mjs for what it says and why).
// It is written once, when the site is built. Sent as plain text so a browser shows it instead of
// offering it as a download.
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsText(), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
