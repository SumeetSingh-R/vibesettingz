// The site's own form controls. Every dropdown, two-way switch, date and time field is one of these,
// so they look and behave the same on every screen and on every device (the browser's own controls
// do neither).
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon.jsx';
import { useT } from '../lib/language.jsx';
import { currentLocale } from '../lib/format.js';

/**
 * Wording that differs between the two astrology systems. Both versions are set in the same place and
 * only the chosen one is shown, so switching never changes the size of anything or moves what is below.
 */
export function Swap({ show, other }) {
  // The other wording is drawn by the stylesheet from the attribute (see .swap::after), so it holds its
  // space without being text on the page: search engines and screen readers get one headline, not two.
  return <span className="swap" data-other={other && other !== show ? other : undefined}><span>{show}</span></span>;
}

/**
 * A two-way (or three-way) switch. The names never move: only the highlight does.
 * @param options [[key, name]]
 */
export function Segmented({ options, value, onChange, label, className = '', disabled = false }) {
  return (
    <div className={`seg ${className}`.trim()} role="group" aria-label={label} style={{ '--n': options.length }}>
      {options.map(([key, name]) => (
        <button key={key} type="button" aria-pressed={value === key} className={value === key ? 'on' : undefined} disabled={disabled} onClick={() => onChange(key)}>{name}</button>
      ))}
    </div>
  );
}

/** One of a short list, as chips: quicker than opening a dropdown for four or five choices. */
export function Chips({ label, options, value, onChange, hint }) {
  return (
    <fieldset className="plain-fieldset">
      <legend>{label}</legend>
      <div className="pills" role="group" aria-label={label}>
        {options.map(([key, name]) => <button key={key} type="button" aria-pressed={value === key} className={value === key ? 'pill on' : 'pill'} onClick={() => onChange(value === key ? null : key)}>{name}</button>)}
      </div>
      {hint ? <p className="hint">{hint}</p> : null}
    </fieldset>
  );
}

/** Several of a list, as chips, up to `max`. Every choice is on the page, so it is plain that more than one can be picked. */
export function ManyChips({ label, options, values, onChange, max = Infinity }) {
  const t = useT();
  const full = values.length >= max;
  const flip = (key) => onChange(values.includes(key) ? values.filter((v) => v !== key) : full ? values : [...values, key]);
  return (
    <fieldset className="plain-fieldset">
      <legend>{label}{Number.isFinite(max) ? <span className="legend-note"> · {t('Choose up to {0}', [max])}</span> : null}</legend>
      <div className="pills" role="group" aria-label={label}>
        {options.map(([key, name]) => {
          const on = values.includes(key);
          return <button key={key} type="button" aria-pressed={on} disabled={full && !on} className={on ? 'pill on' : 'pill'} onClick={() => flip(key)}>{on ? <Icon name="check" size={16} /> : null}{name}</button>;
        })}
      </div>
      {Number.isFinite(max) ? <p className="hint" aria-live="polite">{t('{0} of {1} chosen', [values.length, max])}</p> : null}
    </fieldset>
  );
}

/**
 * A dropdown. Opens a list under the field on a computer and a sheet from the bottom on a phone.
 * Long lists get a search box. With `multiple`, `value` is an array and the list stays open.
 * @param options     [[key, name]] with names already in the reader's language
 * @param emptyLabel  adds a first choice that clears the field (onChange gets null)
 */
export function Select({ label, options, value, onChange, placeholder, emptyLabel, multiple = false, max = Infinity, search, disabled = false, hint, className = '', icon = null, align = 'left' }) {
  const t = useT();
  const id = useId();
  const trigger = useRef(null);
  const pop = useRef(null);
  const list = useRef(null);
  const searchBox = useRef(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [place, setPlace] = useState(null);

  const chosen = multiple ? (value ?? []) : value;
  const isOn = (key) => (multiple ? chosen.includes(key) : chosen != null && chosen !== '' && String(chosen) === String(key));
  const all = useMemo(() => (emptyLabel != null && !multiple ? [[null, emptyLabel], ...options] : options), [options, emptyLabel, multiple]);
  const withSearch = search ?? options.length > 8;
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? all.filter(([, name]) => String(name).toLowerCase().includes(q)) : all;
  }, [all, query]);
  const full = multiple && chosen.length >= max;

  const names = options.filter(([key]) => isOn(key)).map(([, name]) => name);
  const text = names.length ? names.join(', ') : null;

  function measure() {
    const r = trigger.current?.getBoundingClientRect();
    if (!r) return;
    const room = window.innerHeight - r.bottom;
    const up = room < 340 && r.top > room;
    setPlace({ left: align === 'right' ? null : r.left, right: align === 'right' ? window.innerWidth - r.right : null, width: r.width, top: up ? null : r.bottom + 6, bottom: up ? window.innerHeight - r.top + 6 : null, height: Math.max(180, Math.min(340, (up ? r.top : room) - 20)) });
  }
  function show() {
    if (disabled) return;
    measure();
    setQuery('');
    setActive(Math.max(0, all.findIndex(([key]) => (key === null ? chosen == null || chosen === '' : isOn(key)))));
    setOpen(true);
  }
  function hide(refocus = true) {
    setOpen(false);
    if (refocus) trigger.current?.focus();
  }
  function choose(key) {
    if (multiple) {
      if (chosen.includes(key)) onChange(chosen.filter((k) => k !== key));
      else if (!full) onChange([...chosen, key]);
      return;
    }
    onChange(key);
    hide();
  }

  // Open: put the cursor in the list (or its search box), follow the page if it scrolls, close on a click elsewhere.
  useEffect(() => {
    if (!open) return undefined;
    (withSearch ? searchBox.current : list.current)?.focus({ preventScroll: true });
    const outside = (e) => { if (!pop.current?.contains(e.target) && !trigger.current?.contains(e.target)) hide(false); };
    const moved = (e) => { if (!pop.current?.contains(e.target)) measure(); };
    document.addEventListener('pointerdown', outside);
    window.addEventListener('scroll', moved, true);
    window.addEventListener('resize', moved);
    return () => { document.removeEventListener('pointerdown', outside); window.removeEventListener('scroll', moved, true); window.removeEventListener('resize', moved); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  useEffect(() => { if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' }); }, [open, active]);
  useEffect(() => { setActive(0); }, [query]);

  function keys(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); hide(); return; }
    if (e.key === 'Tab') { hide(false); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(shown.length - 1, a + 1)); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); return; }
    if (e.key === 'Home') { e.preventDefault(); setActive(0); return; }
    if (e.key === 'End') { e.preventDefault(); setActive(shown.length - 1); return; }
    if (e.key === 'Enter' || (e.key === ' ' && e.target !== searchBox.current)) { e.preventDefault(); if (shown[active]) choose(shown[active][0]); return; }
    // No search box: a letter jumps to the next choice that starts with it.
    if (!withSearch && e.key.length === 1) {
      const letter = e.key.toLowerCase();
      const from = shown.findIndex(([, name], i) => i > active && String(name).toLowerCase().startsWith(letter));
      const hit = from >= 0 ? from : shown.findIndex(([, name]) => String(name).toLowerCase().startsWith(letter));
      if (hit >= 0) setActive(hit);
    }
  }

  const style = place ? { '--left': place.left == null ? 'auto' : `${place.left}px`, '--right': place.right == null ? 'auto' : `${place.right}px`, '--top': place.top == null ? 'auto' : `${place.top}px`, '--bottom': place.bottom == null ? 'auto' : `${place.bottom}px`, '--width': `${place.width}px`, '--height': `${place.height}px` } : undefined;

  return (
    <div className={`select ${className}`.trim()}>
      {label ? <span className="field-label" id={`${id}-label`}>{label}</span> : null}
      <button
        ref={trigger} type="button" className="select-trigger" disabled={disabled} data-empty={text ? undefined : ''}
        aria-haspopup="listbox" aria-expanded={open} aria-labelledby={label ? `${id}-label ${id}-value` : undefined} aria-label={label ? undefined : placeholder}
        onClick={() => (open ? hide() : show())}
        onKeyDown={(e) => { if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); show(); } }}
      >
        {icon}
        <span className="select-value" id={`${id}-value`}>{text ?? placeholder ?? t('Choose…')}</span>
        <Icon name="down" size={18} />
      </button>
      {hint ? <span className="hint">{hint}</span> : null}
      {open ? createPortal(
        <>
          <div className="select-backdrop" onClick={() => hide(false)} />
          <div className="select-pop" ref={pop} style={style} onKeyDown={keys}>
            <div className="select-head">
              <strong>{label ?? placeholder}</strong>
              <button type="button" className="btn small" onClick={() => hide()}>{t('Done')}</button>
            </div>
            {withSearch ? (
              <label className="select-search">
                <Icon name="search" size={18} />
                <input ref={searchBox} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('Search')} aria-label={t('Search')} autoComplete="off" />
              </label>
            ) : null}
            <ul ref={list} role="listbox" tabIndex={-1} aria-multiselectable={multiple || undefined} aria-label={label ?? placeholder}>
              {shown.map(([key, name], i) => {
                const on = key === null ? chosen == null || chosen === '' : isOn(key);
                const off = multiple && full && !on;
                return (
                  <li
                    key={key ?? '∅'} role="option" aria-selected={on} aria-disabled={off || undefined} data-active={i === active || undefined}
                    onPointerMove={() => setActive(i)} onClick={() => { if (!off) choose(key); }}
                  >
                    <span>{name}</span>
                    {on && key !== null ? <Icon name="check" size={18} /> : null}
                  </li>
                );
              })}
              {shown.length === 0 ? <li className="select-none" aria-disabled="true">{t('Nothing matches.')}</li> : null}
            </ul>
            {multiple && Number.isFinite(max) ? <p className="hint select-foot">{t('{0} of {1} chosen', [chosen.length, max])}</p> : null}
          </div>
        </>,
        document.body,
      ) : null}
    </div>
  );
}

const pad = (n) => String(n).padStart(2, '0');
function dateParts(value) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? '');
  return m ? { day: String(Number(m[3])), month: Number(m[2]), year: m[1] } : { day: '', month: null, year: '' };
}

/**
 * A date of birth as day, month and year. Typing a birth date is quicker than paging a calendar
 * back thirty years. `value` and `onChange` use 'YYYY-MM-DD' ('' until the three make a real date).
 */
export function DateField({ label, value, onChange }) {
  const t = useT();
  const [state, setState] = useState(() => dateParts(value));
  const yearBox = useRef(null);
  const months = useMemo(() => Array.from({ length: 12 }, (_, i) => [i + 1, new Intl.DateTimeFormat(currentLocale(), { month: 'long' }).format(new Date(2021, i, 1))]), []);

  function update(patch) {
    const next = { ...state, ...patch };
    setState(next);
    const d = Number(next.day); const y = Number(next.year);
    const real = next.month && d >= 1 && next.year.length === 4 && y >= 1800 && y <= 2200 && d <= new Date(y, next.month, 0).getDate();
    onChange(real ? `${next.year}-${pad(next.month)}-${pad(d)}` : '');
  }
  const digits = (text, length) => text.replace(/\D/g, '').slice(0, length);

  return (
    <fieldset className="date-field">
      <legend>{label}</legend>
      <div className="date-row">
        <input inputMode="numeric" autoComplete="bday-day" aria-label={t('Day')} placeholder={t('Day')} value={state.day} onChange={(e) => update({ day: digits(e.target.value, 2) })} />
        <Select options={months} value={state.month} onChange={(month) => { update({ month }); if (!state.year) yearBox.current?.focus(); }} placeholder={t('Month')} search={false} />
        <input ref={yearBox} inputMode="numeric" autoComplete="bday-year" aria-label={t('Year')} placeholder={t('Year')} value={state.year} onChange={(e) => update({ year: digits(e.target.value, 4) })} />
      </div>
    </fieldset>
  );
}
