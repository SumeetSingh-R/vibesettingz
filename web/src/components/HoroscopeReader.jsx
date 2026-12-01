import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { useRemembered } from '../lib/cache.js';
import { SIGNS, RASHIS, SIGN_GLYPHS, todayISO } from '../lib/format.js';
import { ReadingCardSkeleton } from './Skeleton.jsx';
import { useT, useLanguage, msg } from '../lib/language.jsx';
import { useSystem } from '../lib/system.jsx';
import { firstPass } from '../lib/hydration.js';
import { isEnglishBased } from '../../../config/languages.mjs';

const TONE_LABELS = { supportive: msg('A supportive day'), demanding: msg('A demanding day'), steady: msg('A steady day') };

function remembered(key, fallback) {
  if (firstPass()) return fallback;
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function remember(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}

const ROTATE_MS = 6000;

/**
 * The general reading for a sign: system switch, the twelve signs, and today's reading.
 * `initial` is { system, date, readings } from the server, so the page's HTML carries a reading; `startSign`
 * opens on one sign (1-12).
 * With `rotate`, it moves to the next sign every few seconds until the reader chooses a sign or a
 * system, which stops it for good. It waits while the pointer or the keyboard focus is on it, and
 * never starts for people who have asked their device for less motion.
 */
export default function HoroscopeReader({ rotate = false, initial = null, startSign = null }) {
  const t = useT();
  const [language] = useLanguage();
  const [system, setSystem] = useSystem();
  const [sign, setSign] = useState(() => startSign ?? remembered('horoscope.sign', 1));
  const [turning, setTurning] = useState(() => rotate && !startSign && !firstPass() && !(typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches));
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!turning || held) return undefined;
    const timer = setInterval(() => { if (!document.hidden) setSign((n) => (n % 12) + 1); }, ROTATE_MS);
    return () => clearInterval(timer);
  }, [turning, held]);
  const date = todayISO();
  const { data: loaded, error } = useRemembered(
    `horoscope:${system}:${date}:${language}`,
    () => api(`/api/horoscope?system=${system}&date=${date}${isEnglishBased(language) ? '' : `&lang=${language}`}`).then((d) => d.readings),
    { maxAge: 12 * 3600 * 1000 },
  );

  // Readings sent with the page are shown until the visitor's own (their date, system and language) arrive.
  // While the server's HTML is being taken over they are shown as sent, so both sides draw the same page.
  const sent = initial && (firstPass() || (initial.system === system && initial.date === date && isEnglishBased(language))) ? initial.readings : null;
  const readings = loaded ?? sent;
  const names = system === 'vedic' ? RASHIS : SIGNS;
  const reading = readings ? readings.find((r) => r.sign === sign) : null;

  return (
    <div className="horoscope-reader" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className="pills" role="group" aria-label={t('Astrology system')}>
        {(system === 'vedic' ? [['vedic', t('Vedic, by Moon sign')], ['western', t('Western, by Sun sign')]] : [['western', t('Western, by Sun sign')], ['vedic', t('Vedic, by Moon sign')]]).map(([key, name]) => (
          <button key={key} type="button" aria-pressed={system === key} className={system === key ? 'pill on' : 'pill'}
            onClick={() => { setSystem(key); setTurning(false); }}>{name}</button>
        ))}
      </div>

      <div className="sign-grid" role="group" aria-label={system === 'vedic' ? t('Choose your Moon sign') : t('Choose your Sun sign')}>
        {names.map((name, i) => (
          <button key={name} type="button" aria-pressed={sign === i + 1} className={sign === i + 1 ? 'on' : undefined}
            onClick={() => { setSign(i + 1); remember('horoscope.sign', i + 1); setTurning(false); }}>
            <span className="glyph" aria-hidden="true">{SIGN_GLYPHS[i]}</span>
            <span>{t(name)}</span>
          </button>
        ))}
      </div>

      {error ? <p className="error" role="alert">{t(error)}</p> : null}
      {!error && !readings ? <ReadingCardSkeleton label={t('Loading today\'s readings…')} /> : null}

      {reading ? (
        <article className="card sign-reading msg" aria-live={turning ? 'off' : 'polite'} key={`${system}-${sign}`}>
          <span className="arch-badge glyph" aria-hidden="true">{SIGN_GLYPHS[sign - 1]}</span>
          <div>
            <span className="tag plain">{t(TONE_LABELS[reading.content.tone])}</span>
            <h3>{t(reading.signName)}: {reading.content.title}</h3>
            <p>{reading.content.text}</p>
            <p className="hint">{t('Moon today in {0}', [t(reading.content.moon.sign)])}{reading.content.moon.nakshatra ? `, ${t(reading.content.moon.nakshatra)}` : ''}.</p>
          </div>
        </article>
      ) : null}
    </div>
  );
}
