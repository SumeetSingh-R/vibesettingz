import Horoscope from '../../web/src/pages/Horoscope.jsx';
import { todaysHoroscope } from '../../api/lib/pages.mjs';

export const revalidate = 1800;
export const metadata = {
  title: "Today's horoscope for every sign",
  description: 'A free daily horoscope for all twelve zodiac signs, worked out from where the Moon and planets are today. Western and Vedic.',
  alternates: { canonical: '/horoscope' },
};

export default async function Page() {
  return <Horoscope initial={await todaysHoroscope()} />;
}
