'use client';
import { Link } from '../lib/router.jsx';
import { api } from '../lib/api.js';
import { useRemembered } from '../lib/cache.js';
import { formatDate, todayISO, currentLocale } from '../lib/format.js';
import { useAccount } from '../lib/account.jsx';
import { useLanguage, useT, msg } from '../lib/language.jsx';
import { useSystem } from '../lib/system.jsx';

const TONES = { supportive: msg('A supportive day'), steady: msg('A steady day'), demanding: msg('A demanding day') };
import { DaySkeleton } from '../components/Skeleton.jsx';
import Icon from '../components/Icon.jsx';

import { HOUSE_NAMES } from '../lib/kundli.js';

// The Western reading arrives as plain facts (a sign, a house, a phase, an angle); these put them into words.
const WESTERN_HOUSE_TOPICS = [
  msg('you, your body and how you come across'), msg('money, belongings and what you value'), msg('talking, learning, siblings and short trips'),
  msg('home, family and where you come from'), msg('romance, play, creativity and children'), msg('daily work, routines and health habits'),
  msg('partners and close one-to-one relationships'), msg('shared money, trust and deep change'), msg('travel, study and the bigger picture'),
  msg('career, standing and long-term goals'), msg('friends, groups and hopes for the future'), msg('rest, privacy and time alone'),
];
const PHASES = {
  new: [msg('New Moon'), msg('A quiet start. Good for setting one intention, not for forcing results.')],
  waxing_crescent: [msg('Waxing crescent'), msg('The Moon is growing. Small first steps taken now tend to build.')],
  first_quarter: [msg('First quarter'), msg('A point of decision: choose, then act.')],
  waxing_gibbous: [msg('Waxing gibbous'), msg('Nearly full. A time to refine and finish what you began.')],
  full: [msg('Full Moon'), msg('Feelings are out in the open. Good for honest talk, less so for hasty reactions.')],
  waning_gibbous: [msg('Waning gibbous'), msg('Just past full. A time to share what you learned and say thank you.')],
  last_quarter: [msg('Last quarter'), msg('A good moment to drop what is not working.')],
  waning_crescent: [msg('Waning crescent'), msg('The Moon is fading. Rest, tidy up and let things end before the next start.')],
};
const PLANET_AREAS = {
  Sun: msg('your confidence and sense of purpose'), Moon: msg('your feelings and need for comfort'), Mercury: msg('how you think and talk'), Venus: msg('affection and what you enjoy'),
  Mars: msg('your drive and your temper'), Jupiter: msg('optimism and good fortune'), Saturn: msg('duty and self-discipline'),
};
// How each angle is named in plain words, with its astrology name beside it.
const ANGLES = { Conjunction: msg('a conjunction: the two sit together'), Sextile: msg('a sextile: a friendly angle'), Square: msg('a square: an angle of friction'), Trine: msg('a trine: the easiest angle'), Opposition: msg('an opposition: the two face each other') };

function localZone() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata'; } catch { return 'Asia/Kolkata'; }
}

function Why({ icon, title, children }) {
  return (
    <div className="card why-card">
      <span className="why-icon"><Icon name={icon} /></span>
      <div><p className="why-title">{title}</p><p className="why-text">{children}</p></div>
    </div>
  );
}

/** The engine's working for the day, so the reading can be checked against it. */
function DayFacts({ day }) {
  const t = useT();
  const tara = { good: t('Good for new starts.'), difficult: t('Better for routine work than new starts.'), mixed: t('A reflective day more than a day for launches.') }[day.tara.quality];
  return (
    <>
      <Why icon="moon" title={t('Moon in {0}', [t(day.moon.rashi)])}>
        {day.theme.basis === 'lagna' ? t('It sits in your {0}: {1}.', [t(HOUSE_NAMES[day.theme.house - 1]), t(day.theme.topics)]) : t('Counted from your Moon sign, it lights up the {0}: {1}.', [t(HOUSE_NAMES[day.theme.house - 1]), t(day.theme.topics)])}
      </Why>
      <Why icon="star" title={t('Star of the day: {0}', [t(day.tara.name)])}>{t('The "{0}" star for your birth star.', [t(day.tara.meaning)])} {tara}</Why>
      {day.dasha ? (
        <Why icon="clock" title={t('Your period: {0}, with {1}', [t(day.dasha.maha), t(day.dasha.antar)])}>{t('This sub-period runs until {0}.', [formatDate(day.dasha.antarEnd, { month: 'long', year: 'numeric' })])}</Why>
      ) : null}
      {day.saturn.phase ? <Why icon="sun" title={t('Saturn: {0}', [t(day.saturn.phase)])}>{t(day.saturn.note)}</Why> : null}
    </>
  );
}

/** The same, for a Western-first reader: the Moon's house, its phase, its closest angle, and the slow planets. */
function WesternDayFacts({ day }) {
  const t = useT();
  const house = (n) => t(HOUSE_NAMES[n - 1]);
  const topics = (n) => t(WESTERN_HOUSE_TOPICS[n - 1]);
  const [phaseName, phaseLine] = PHASES[day.moonPhase.key] ?? PHASES.new;
  return (
    <>
      <Why icon="moon" title={t('Moon in {0}', [t(day.moon.sign)])}>
        {day.moon.basis === 'houses' ? t('It is passing through your {0}: {1}.', [house(day.moon.house), topics(day.moon.house)]) : t('Counted from your Sun sign, it lights up the {0}: {1}.', [house(day.moon.house), topics(day.moon.house)])}
      </Why>
      <Why icon="star" title={t('Moon phase: {0}', [t(phaseName)])}>{t(phaseLine)}</Why>
      {day.aspect ? (
        <Why icon="heart" title={day.aspect.nature === 'easy' ? t('The Moon supports your {0}', [t(day.aspect.planet)]) : t('The Moon tests your {0}', [t(day.aspect.planet)])}>
          {t('Today the Moon makes {0} with the {1} in your birth chart, which stands for {2}.', [t(ANGLES[day.aspect.type]), t(day.aspect.planet), t(PLANET_AREAS[day.aspect.planet])])}
        </Why>
      ) : (
        <Why icon="sun" title={t('Sun in your {0}', [house(day.sun.house)])}>{t('This month\'s focus: {0}. The Sun spends about a month in each house.', [topics(day.sun.house)])}</Why>
      )}
      <Why icon="clock" title={t('Jupiter in your {0}, Saturn in your {1}', [house(day.jupiter.house), house(day.saturn.house)])}>
        {t('Jupiter brings about a year of growth to {0}. Saturn asks for two to three years of steady effort with {1}.', [topics(day.jupiter.house), topics(day.saturn.house)])}
      </Why>
    </>
  );
}

export default function Today() {
  const { self } = useAccount();
  const [language] = useLanguage();
  const [system] = useSystem();
  const timezone = localZone();
  const date = todayISO(timezone);
  // A day's reading does not change once written, so it is remembered until the date moves on.
  const { data, error } = useRemembered(
    `today:${self.id}:${date}:${language}:${system}`,
    () => api('/api/today', { method: 'POST', auth: true, body: { birthProfileId: self.id, language, date, timezone, system } }),
    { maxAge: (d) => (d.reading.source === 'ai' ? 24 * 3600 * 1000 : 2 * 60 * 1000) },
  );

  const shown = data?.reading.language ?? language;
  const t = useT();
  const longDate = new Date(`${date}T00:00:00`).toLocaleDateString(currentLocale(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <p className="muted">{longDate}</p>
      {error ? <p className="error" role="alert">{t(error)}</p> : null}
      {!data && !error ? <DaySkeleton label={t('Reading today against your chart…')} /> : null}
      {data ? (
        <div className="day">
          <article className="day-main" lang={shown}>
            <div className="day-hero">
              <div className="arch">
                <span className="float"><Icon name="moon" size={40} /></span>
                <span className="tag white">{t(TONES[data.day.tone])}</span>
                <span className="arch-note">{t('Moon in {0}', [t(data.day.moon.sign ?? data.day.moon.rashi)])}</span>
              </div>
              <div>
                <h1>{data.reading.title}</h1>
                <p className="muted">{t('Read from your own chart, {0}.', [self.name])}{' '}<Link to={`/charts/${self.id}`}>{t('Open my chart')}</Link></p>
              </div>
            </div>
            {data.reading.source === 'rules' && shown !== language ? <p className="notice">{t('This reading could not be written in your language just now, so it is shown in English.')}</p> : null}
            <p className="reading-text">{data.reading.text}</p>
            <div className="day-notes">
              {data.reading.goodFor ? <div className="card"><p className="note-label">{t('Good for')}</p><p><strong>{data.reading.goodFor}</strong></p></div> : null}
              {data.reading.takeCare ? <div className="card"><p className="note-label">{t('Go gently with')}</p><p><strong>{data.reading.takeCare}</strong></p></div> : null}
            </div>
          </article>
          <aside className="day-why" aria-labelledby="day-why-title">
            <h2 id="day-why-title">{t('Why today reads this way')}</h2>
            {data.day.system === 'western' ? <WesternDayFacts day={data.day} /> : <DayFacts day={data.day} />}
            <Link className="btn" to="/ask">{t('Ask about your day')}<Icon name="go" size={20} /></Link>
          </aside>
        </div>
      ) : null}
    </>
  );
}
