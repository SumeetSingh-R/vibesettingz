import { useEffect, useId, useRef, useState } from 'react';
import { api } from '../lib/api.js';
import { useT } from '../lib/language.jsx';

/**
 * "Lives in": type a few letters and choose a town or city anywhere in the world. What is kept is the
 * town and its country as text ("Lisbon, Portugal"); a place that is not in the list can still be typed.
 */
export default function CityField({ label, value, onChange }) {
  const t = useT();
  const id = useId();
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('idle');
  const timer = useRef(null);
  const latest = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  function search(text) {
    onChange(text);
    clearTimeout(timer.current);
    if (text.trim().length < 2) { setResults([]); setStatus('idle'); return; }
    setStatus('loading');
    timer.current = setTimeout(async () => {
      const ticket = ++latest.current;
      try {
        const data = await api(`/api/places?q=${encodeURIComponent(text.trim())}`);
        if (ticket !== latest.current) return;
        setResults(data.places); setStatus('done');
      } catch { if (ticket === latest.current) { setResults([]); setStatus('idle'); } }
    }, 250);
  }
  function pick(place) { onChange(`${place.name}, ${place.countryName}`.slice(0, 80)); setResults([]); setStatus('idle'); }

  return (
    <div className="place-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} value={value} maxLength={80} onChange={(e) => search(e.target.value)} autoComplete="off" placeholder={t('Start typing a town or city')}
        role="combobox" aria-expanded={results.length > 0} aria-controls={`${id}-list`} />
      {status === 'loading' ? <p className="hint">{t('Searching…')}</p> : null}
      {results.length > 0 ? (
        <ul className="place-results" id={`${id}-list`} role="listbox">
          {results.map((p) => <li key={`${p.label}-${p.latitude}-${p.longitude}`} role="option" aria-selected="false"><button type="button" onClick={() => pick(p)}>{p.label}</button></li>)}
        </ul>
      ) : null}
    </div>
  );
}
