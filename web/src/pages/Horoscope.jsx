'use client';
import HoroscopeReader from '../components/HoroscopeReader.jsx';
import { useT, useLanguage } from '../lib/language.jsx';
import { useSystem } from '../lib/system.jsx';
import { Link } from '../lib/router.jsx';
import { SIGNS, SIGN_GLYPHS } from '../lib/format.js';
import { isEnglishBased } from '../../../config/languages.mjs';
import { signFacts } from '../lib/signFacts.mjs';
import { pairsWith, pairTitle } from '../lib/pairs.mjs';

const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const TONES = { supportive: 'A supportive day', demanding: 'A demanding day', steady: 'A steady day' };
// Dates are written from the date itself (UTC), so the server and every browser write the same words.
const dayName = (date) => new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
const dayDate = (date) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
const planetName = (planet) => (planet === 'Sun' ? 'the Sun' : planet);

/**
 * The longer text on a sign's own page: today in more detail, the week ahead, what changes in the sky,
 * and the sign itself. `more` is { western, vedic } from the engine (weekFor), so every line is read
 * off real positions and agrees with the daily readings. English only for now, like the guide pages.
 */
function SignMore({ sign, more }) {
  const [system] = useSystem();
  const week = more[system] ?? more.western;
  const facts = signFacts(sign);
  const name = week.signName;
  const today = week.days[0];
  const pairs = pairsWith(sign);
  return (
    <div className="sign-more" lang="en">
      <h2>Today for {name}, in more detail</h2>
      <p>The Moon is in {today.moonSign} today, which is the {ORDINALS[today.house - 1]} house counted from {name}. Today's theme: {today.title.toLowerCase()}.</p>
      <p className="tag-row">{[TONES[today.tone], ...today.focus].map((label) => <span key={label} className="tag plain">{label}</span>)}</p>
      <p>{week.highlights.length ? `In the sky today: ${week.highlights.join('; ')}.` : 'The Moon makes no strong aspect to Jupiter, Venus, Saturn or Mars today, so the day runs at its own pace.'}</p>

      <h2>The week ahead for {name}</h2>
      <p className="muted">Each day is read from the house the Moon passes through, counted from {name}. It is the same rule the daily reading uses, so each line is how that day's reading will open.</p>
      <ol className="week-list">
        {week.days.map((day) => (
          <li key={day.date}>
            <div className="day">{dayName(day.date)}<span>{dayDate(day.date)}</span></div>
            <div>
              <p><strong>{day.title}.</strong> {day.line}</p>
              <p className="hint">Moon in {day.moonSign}, house {day.house}. {TONES[day.tone]}.</p>
            </div>
          </li>
        ))}
      </ol>

      <h2>What changes in the sky this week</h2>
      {week.changes.length || week.retrograde.length ? (
        <ul>
          {week.changes.map((c) => (
            <li key={`${c.date}-${c.planet}-${c.kind}`}>
              {dayName(c.date)} {dayDate(c.date)}: {c.kind === 'sign'
                ? `${planetName(c.planet)} moves into ${c.sign}, the ${ORDINALS[c.house - 1]} house from ${name} (${c.title.toLowerCase()}).`
                : `${planetName(c.planet)} turns ${c.kind}.`}
            </li>
          ))}
          {week.retrograde.map((planet) => <li key={planet}>{planet} is retrograde all week.</li>)}
        </ul>
      ) : <p>No planet changes sign or direction this week.</p>}

      <h2>About {facts.name}</h2>
      <p>{facts.name} is a {facts.element} sign and a {facts.quality} one (it {facts.qualityMeans}), ruled by {facts.ruler}{facts.modernRuler ? ` and, in modern astrology, ${facts.modernRuler}` : ''}. The Sun is in {facts.name} from about {facts.dates}. Astrology describes {facts.name} as {facts.nature}.</p>
      <p>In Vedic astrology the sign is called {facts.rashi} and is ruled by {facts.lord}. A Vedic reading goes by your Moon sign, measured against the stars, so it is often a different sign from your Western Sun sign.</p>

      {pairs.length ? (
        <>
          <h2>{facts.name} with other signs</h2>
          <nav className="sign-links" aria-label={`${facts.name} with other signs`}>
            {pairs.map((pair) => <Link key={pair.slug} to={`/compatibility/${pair.slug}`}>{pairTitle(pair)}</Link>)}
            <Link to="/compatibility">All sign pairs</Link>
          </nav>
        </>
      ) : null}
    </div>
  );
}

/** `initial`, `sign` and `more` come from the server on the live site: today's readings, the sign a sign page is for, and that sign's week. */
export default function Horoscope({ initial = null, sign = null, more = null }) {
  const t = useT();
  const [language] = useLanguage();
  return (
    <div className="narrow-page">
      <h1>{sign ? t('{0} horoscope today', [t(SIGNS[sign - 1])]) : t('Today\'s horoscope, by sign')}</h1>
      <p className="muted">{t('A general reading for each sign.')}</p>
      <HoroscopeReader initial={initial} startSign={sign} key={sign ?? 'all'} />
      {sign && more && isEnglishBased(language) ? <SignMore sign={sign} more={more} /> : null}
      <nav className="sign-links" aria-label={t('A page for each sign')}>
        {SIGNS.map((name, i) => <Link key={name} to={`/horoscope/${name.toLowerCase()}`}><span className="glyph" aria-hidden="true">{SIGN_GLYPHS[i]}</span>{t('{0} horoscope today', [t(name)])}</Link>)}
      </nav>
    </div>
  );
}
