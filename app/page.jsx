import Home from '../web/src/pages/Home.jsx';
import { todaysHoroscope } from '../api/lib/pages.mjs';
import { pageMeta, jsonLd, faqPage } from '@/lib/seo.mjs';
import { faqText } from '@/lib/homeFaq.mjs';

// Rebuilt at most every half hour, so the day's horoscope in the page is never stale for long.
export const revalidate = 1800;
export const metadata = pageMeta({ path: '/' });

// The questions and answers on the page, in the format search engines read. The page is sent in English
// and Western-first (see app/layout.jsx), so these are the answers as that page words them.
const FAQ = jsonLd(faqPage(faqText(true)));

export default async function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: FAQ }} />
      <Home horoscope={await todaysHoroscope()} />
    </>
  );
}
