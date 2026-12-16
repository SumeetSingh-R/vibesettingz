import { useRef, useState } from 'react';
import { useT } from '../lib/language.jsx';
import { Segmented } from './controls.jsx';

function parts(value) {
  const m = /^(\d{2}):(\d{2})/.exec(value ?? '');
  if (!m) return { hour: '', minute: '', pm: false };
  const h = Number(m[1]);
  return { hour: String(h % 12 === 0 ? 12 : h % 12), minute: m[2], pm: h >= 12 };
}
const digits = (text) => text.replace(/\D/g, '').slice(0, 2);

/**
 * Birth time as hour, minute and AM/PM on one row, which is how people remember it. The hour and
 * minute are typed (two taps) instead of picked from sixty choices.
 * `value` and `onChange` use 24-hour 'HH:MM' ('' until both hour and minute are real).
 */
export default function TimePicker({ value, onChange, disabled = false, whose = 'my' }) {
  const t = useT();
  const [state, setState] = useState(() => parts(value));
  const minuteBox = useRef(null);
  const hour = Number(state.hour);
  const real = state.hour !== '' && hour >= 1 && hour <= 12 && state.minute !== '' && Number(state.minute) <= 59;

  function update(patch) {
    const next = { ...state, ...patch };
    setState(next);
    const h = Number(next.hour);
    if (next.hour !== '' && h >= 1 && h <= 12 && next.minute !== '' && Number(next.minute) <= 59) {
      onChange(`${String((h % 12) + (next.pm ? 12 : 0)).padStart(2, '0')}:${next.minute.padStart(2, '0')}`);
    } else {
      onChange('');
    }
  }
  function typeHour(text) {
    const hourText = digits(text);
    update({ hour: hourText });
    // "2" to "9" can only be that hour, and so can any two digits: move on to the minutes.
    if (hourText.length === 2 || Number(hourText) > 1) minuteBox.current?.focus();
  }

  const text = disabled
    ? t('No problem. The chart is drawn from the Moon sign instead.')
    : real
      ? t('Born at {0}', [`${hour}:${state.minute.padStart(2, '0')} ${state.pm ? 'PM' : 'AM'}`])
      : whose === 'my' ? t('Choose the hour and minute. Your birth certificate usually has it.') : t('Choose the hour and minute. Their birth certificate usually has it.');

  return (
    <fieldset className="time-picker">
      <legend>{t('Time of birth')}</legend>
      <div className="time-row" data-off={disabled || undefined}>
        <input inputMode="numeric" aria-label={t('Hour')} placeholder={t('Hour')} value={state.hour} disabled={disabled} onChange={(e) => typeHour(e.target.value)} />
        <span aria-hidden="true" className="colon">:</span>
        <input ref={minuteBox} inputMode="numeric" aria-label={t('Minute')} placeholder={t('Min')} value={state.minute} disabled={disabled} onChange={(e) => update({ minute: digits(e.target.value) })} onBlur={() => { if (state.minute.length === 1) update({ minute: state.minute.padStart(2, '0') }); }} />
        <Segmented label={t('AM or PM')} options={[[false, 'AM'], [true, 'PM']]} value={state.pm} onChange={(pm) => update({ pm })} disabled={disabled} />
      </div>
      <p className="hint" aria-live="polite">{text}</p>
    </fieldset>
  );
}
