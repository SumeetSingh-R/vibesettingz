'use client';
import HoroscopeReader from '../components/HoroscopeReader.jsx';
import { useT } from '../lib/language.jsx';
import { Link } from '../lib/router.jsx';
import { SIGNS, SIGN_GLYPHS } from '../lib/format.js';

/** `initial` and `sign` come from the server on the live site: today's readings, and the sign a sign page is for. */
export default function Horoscope({ initial = null, sign = null }) {
  const t = useT();
  return (
    <div className="narrow-page">
      <h1>{sign ? t('{0} horoscope today', [t(SIGNS[sign - 1])]) : t('Today\'s horoscope, by sign')}</h1>
      <p className="muted">{t('A general reading for each sign.')}</p>
      <HoroscopeReader initial={initial} startSign={sign} key={sign ?? 'all'} />
      <nav className="sign-links" aria-label={t('A page for each sign')}>
        {SIGNS.map((name, i) => <Link key={name} to={`/horoscope/${name.toLowerCase()}`}><span className="glyph" aria-hidden="true">{SIGN_GLYPHS[i]}</span>{t('{0} horoscope today', [t(name)])}</Link>)}
      </nav>
    </div>
  );
}
