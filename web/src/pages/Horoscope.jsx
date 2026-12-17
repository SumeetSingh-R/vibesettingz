'use client';
import HoroscopeReader from '../components/HoroscopeReader.jsx';
import { useT, useLanguage } from '../lib/language.jsx';
import { useSystem } from '../lib/system.jsx';
import { Link } from '../lib/router.jsx';
import { SIGNS, SIGN_GLYPHS } from '../lib/format.js';
import { isEnglishBased, languageInfo } from '../../../config/languages.mjs';
import { signFacts } from '../lib/signFacts.mjs';
import { pairsWith } from '../lib/pairs.mjs';
import { pairName } from './Guides.jsx';
import { useContent, useHasContent, cm } from '../lib/content.jsx';

// The house a sign falls in, as an ordinal: "the first house". For translators these qualify the word "house".
const ORDINALS = [cm('first'), cm('second'), cm('third'), cm('fourth'), cm('fifth'), cm('sixth'), cm('seventh'), cm('eighth'), cm('ninth'), cm('tenth'), cm('eleventh'), cm('twelfth')];
const TONES = { supportive: cm('A supportive day'), demanding: cm('A demanding day'), steady: cm('A steady day') };
const TONE_LINES = { supportive: cm('A supportive day.'), demanding: cm('A demanding day.'), steady: cm('A steady day.') };
const planetName = (planet) => (planet === 'Sun' ? 'the Sun' : planet);
/** One of the engine's notes on today's sky, as a line that can be translated. */
function skyNote(c, note) {
  const eased = note.match(/^Moon in a supportive aspect to (.+)$/);
  if (eased) return c('Moon in a supportive aspect to {0}', [c(eased[1])]);
  const tense = note.match(/^Moon in a tense aspect to (.+)$/);
  if (tense) return c('Moon in a tense aspect to {0}', [c(tense[1])]);
  return c(note);
}

/**
 * The longer text on a sign's own page: today in more detail, the week ahead, what changes in the sky,
 * and the sign itself. `more` is { western, vedic } from the engine (weekFor), so every line is read
 * off real positions and agrees with the daily readings. Sent in English; it changes to the reader's
 * language in place, from the "pages" file (see lib/content.jsx), which holds the engine's titles and
 * opening lines as well as the sentences written here.
 */
function SignMore({ sign, more }) {
  const [system] = useSystem();
  const [language] = useLanguage();
  const c = useContent('pages');
  const week = more[system] ?? more.western;
  const facts = signFacts(sign);
  const name = c(week.signName);
  const own = c(facts.name);
  const today = week.days[0];
  const pairs = pairsWith(sign);
  // Dates are written from the date itself (UTC), so the server and every browser write the same words.
  const locale = isEnglishBased(language) ? 'en-GB' : languageInfo(language).locale;
  const dayName = (date) => new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
  const dayDate = (date) => new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
  return (
    <div className="sign-more" lang={isEnglishBased(language) ? 'en' : language}>
      <h2>{c('Today for {0}, in more detail', [name])}</h2>
      <p>{c('The Moon is in {0} today, which is the {1} house counted from {2}.', [c(today.moonSign), c(ORDINALS[today.house - 1]), name])} {c('Today\'s theme: {0}.', [c(today.title)])}</p>
      <p className="tag-row">{[TONES[today.tone], ...today.focus].map((label) => <span key={label} className="tag plain">{c(label)}</span>)}</p>
      <p>{week.highlights.length ? c('In the sky today: {0}.', [week.highlights.map((note) => skyNote(c, note)).join('; ')]) : c('The Moon makes no strong aspect to Jupiter, Venus, Saturn or Mars today, so the day runs at its own pace.')}</p>

      <h2>{c('The week ahead for {0}', [name])}</h2>
      <p className="muted">{c('Each day is read from the house the Moon passes through, counted from {0}. It is the same rule the daily reading uses, so each line is how that day\'s reading will open.', [name])}</p>
      <ol className="week-list">
        {week.days.map((day) => (
          <li key={day.date}>
            <div className="day">{dayName(day.date)}<span>{dayDate(day.date)}</span></div>
            <div>
              <p><strong>{c(day.title)}.</strong> {c(day.line)}</p>
              <p className="hint">{c('Moon in {0}, house {1}.', [c(day.moonSign), day.house])} {c(TONE_LINES[day.tone])}</p>
            </div>
          </li>
        ))}
      </ol>

      <h2>{c('What changes in the sky this week')}</h2>
      {week.changes.length || week.retrograde.length ? (
        <ul>
          {week.changes.map((change) => (
            <li key={`${change.date}-${change.planet}-${change.kind}`}>
              {dayName(change.date)} {dayDate(change.date)}: {change.kind === 'sign'
                ? c('{0} moves into {1}, the {2} house from {3} ({4}).', [c(planetName(change.planet)), c(change.sign), c(ORDINALS[change.house - 1]), name, c(change.title)])
                : change.kind === 'retrograde' ? c('{0} turns retrograde.', [c(planetName(change.planet))]) : c('{0} turns direct.', [c(planetName(change.planet))])}
            </li>
          ))}
          {week.retrograde.map((planet) => <li key={planet}>{c('{0} is retrograde all week.', [c(planet)])}</li>)}
        </ul>
      ) : <p>{c('No planet changes sign or direction this week.')}</p>}

      <h2>{c('About {0}', [own])}</h2>
      <p>
        {c('{0} is a {1} sign.', [own, c(facts.element)])} {c(facts.qualityLine)}{' '}
        {facts.modernRuler ? c('It is ruled by {0} and, in modern astrology, {1}.', [c(facts.ruler), c(facts.modernRuler)]) : c('It is ruled by {0}.', [c(facts.ruler)])}{' '}
        {c('The Sun is in {0} from about {1}.', [own, c(facts.dates)])} {c('Astrology describes {0} as {1}.', [own, c(facts.nature)])}
      </p>
      <p>{c('In Vedic astrology the sign is called {0} and is ruled by {1}. A Vedic reading goes by your Moon sign, measured against the stars, so it is often a different sign from your Western Sun sign.', [c(facts.rashi), c(facts.lord)])}</p>

      {pairs.length ? (
        <>
          <h2>{c('{0} with other signs', [own])}</h2>
          <nav className="sign-links" aria-label={c('{0} with other signs', [own])}>
            {pairs.map((pair) => <Link key={pair.slug} to={`/compatibility/${pair.slug}`}>{pairName(c, pair)}</Link>)}
            <Link to="/compatibility">{c('All sign pairs')}</Link>
          </nav>
        </>
      ) : null}
    </div>
  );
}

/** `initial`, `sign` and `more` come from the server on the live site: today's readings, the sign a sign page is for, and that sign's week. */
export default function Horoscope({ initial = null, sign = null, more = null }) {
  const t = useT();
  const translated = useHasContent('pages');
  return (
    <div className="narrow-page">
      <h1>{sign ? t('{0} horoscope today', [t(SIGNS[sign - 1])]) : t('Today\'s horoscope, by sign')}</h1>
      <p className="muted">{t('A general reading for each sign.')}</p>
      <HoroscopeReader initial={initial} startSign={sign} key={sign ?? 'all'} />
      {sign && more && translated ? <SignMore sign={sign} more={more} /> : null}
      <nav className="sign-links" aria-label={t('A page for each sign')}>
        {SIGNS.map((name, i) => <Link key={name} to={`/horoscope/${name.toLowerCase()}`}><span className="glyph" aria-hidden="true">{SIGN_GLYPHS[i]}</span>{t('{0} horoscope today', [t(name)])}</Link>)}
      </nav>
    </div>
  );
}
