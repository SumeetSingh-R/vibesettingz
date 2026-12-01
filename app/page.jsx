import Home from '../web/src/pages/Home.jsx';
import { todaysHoroscope } from '../api/lib/pages.mjs';

// Rebuilt at most every half hour, so the day's horoscope in the page is never stale for long.
export const revalidate = 1800;
export const metadata = { alternates: { canonical: '/' } };

export default async function Page() {
  return <Home horoscope={await todaysHoroscope()} />;
}
