'use client';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from '../lib/router.jsx';
import { supabase } from '../lib/supabase.js';
import { useRemembered, forget, store } from '../lib/cache.js';
import { useAuth } from '../shell/Shell.jsx';
import { useT } from '../lib/language.jsx';
import { LOOKING_FOR, MARITAL, MANGLIK, HEIGHTS, RELIGIONS, TONGUES, blankPreferences, toList, incomeOptions, regionCurrency } from '../lib/meet.js';
import { currentLocale } from '../lib/format.js';
import { removePhotos } from '../lib/photos.js';
import { useMeetProfile } from './Me.jsx';
import Toggle from '../components/Toggle.jsx';
import Icon from '../components/Icon.jsx';
import { useSystem } from '../lib/system.jsx';
import { ListSkeleton } from '../components/Skeleton.jsx';

const AGES = Array.from({ length: 63 }, (_, i) => 18 + i);
const KEYS = Object.keys(blankPreferences());

function Many({ label, options, values, onChange, t }) {
  const flip = (key) => onChange(values.includes(key) ? values.filter((v) => v !== key) : [...values, key]);
  return (
    <fieldset className="plain-fieldset">
      <legend>{label}</legend>
      <div className="pills" role="group" aria-label={label}>
        <button type="button" aria-pressed={values.length === 0} className={values.length === 0 ? 'pill on' : 'pill'} onClick={() => onChange([])}>{t('Open to all')}</button>
        {options.map(([key, name]) => <button key={key} type="button" aria-pressed={values.includes(key)} className={values.includes(key) ? 'pill on' : 'pill'} onClick={() => flip(key)}>{t(name)}</button>)}
      </div>
    </fieldset>
  );
}

function PreferencesForm({ userId, profile, photos, saved }) {
  const t = useT();
  const navigate = useNavigate();
  const [f, setF] = useState(() => ({ ...blankPreferences(), ...(saved ? Object.fromEntries(KEYS.map((k) => [k, saved[k]])) : {}) }));
  const [lists, setLists] = useState(() => ({ communities: (saved?.communities ?? []).join(', ') }));
  const [vis, setVis] = useState({ discoverable: profile.discoverable, only_liked: profile.only_liked });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [done, setDone] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const set = (patch) => { setF((old) => ({ ...old, ...patch })); setDone(false); };
  const [system] = useSystem();
  const western = system === 'western';
  const scoreKey = western ? 'min_score_western' : 'min_score';
  const score = Number(f[scoreKey] ?? 0);
  // Background filters belong to how matches are made in India: shown to Vedic-first members, and to anyone who already set one.
  const background = !western || f.religions.length > 0 || f.mother_tongues.length > 0 || lists.communities.trim() !== '';
  // Income levels are shown in the person's own currency; people who use another currency are matched by level.
  const currency = profile.income_currency ?? regionCurrency(system);

  async function flip(key, value) {
    const before = vis;
    setVis({ ...vis, [key]: value });
    const { error: err } = await supabase.from('meet_profiles').update({ [key]: value }).eq('user_id', userId);
    if (err) { setVis(before); setError(t('That could not be saved. Try again.')); return; }
    store(`meet:${userId}`, { profile: { ...profile, ...vis, [key]: value }, photos });
  }

  async function save(e) {
    e.preventDefault();
    setError(null);
    setDone(false);
    if (f.age_min > f.age_max) { setError(t('The youngest age cannot be above the oldest.')); return; }
    setBusy(true);
    const row = { ...f, communities: toList(lists.communities), user_id: userId };
    const { error: err } = await supabase.from('meet_preferences').upsert(row, { onConflict: 'user_id' });
    setBusy(false);
    if (err) { setError(t('Your preferences could not be saved. Try again.')); return; }
    setDone(true);
    store(`meetPrefs:${userId}`, row);
  }

  async function removeAll() {
    setError(null);
    try {
      await removePhotos(photos);
      const a = await supabase.from('meet_preferences').delete().eq('user_id', userId);
      const b = await supabase.from('meet_profiles').delete().eq('user_id', userId);
      if (a.error || b.error) throw new Error('delete');
      forget(`meet:${userId}`, `meetPrefs:${userId}`, 'photoLink:');
      navigate('/profile', { replace: true });
    } catch { setConfirming(false); setError(t('Your profile could not be deleted. Try again.')); }
  }

  return (
    <form className="sheet meet" onSubmit={save} noValidate>
      <div>
        <p><Link className="back" to="/me"><Icon name="back" size={18} />{t('My profile')}</Link></p>
        <h1>{t('Who I want to meet')}</h1>
        <p className="muted">{t('Anything you leave as "open to all" does not filter anyone out.')}</p>
      </div>

      <div className="card toggles">
        <Toggle label={t('Show me in Vibe match')} hint={vis.discoverable ? t('Everyone on vibesettinz can find you.') : t('Paused. Nobody new can find you.')} checked={vis.discoverable} onChange={(v) => flip('discoverable', v)} />
        <Toggle label={t('Only people I like can see me')} hint={t('Off by default: everyone can find you')} checked={vis.only_liked} onChange={(v) => flip('only_liked', v)} />
      </div>

      <section aria-labelledby="pref-who">
        <h2 id="pref-who">{t('The basics')}</h2>
        <div className="fields">
          <label>{t('Youngest age')}<select value={f.age_min} onChange={(e) => set({ age_min: Number(e.target.value) })}>{AGES.map((a) => <option key={a} value={a}>{a}</option>)}</select></label>
          <label>{t('Oldest age')}<select value={f.age_max} onChange={(e) => set({ age_max: Number(e.target.value) })}>{AGES.map((a) => <option key={a} value={a}>{a}</option>)}</select></label>
          <label>{t('Height, at least')}<select value={f.height_min_cm ?? ''} onChange={(e) => set({ height_min_cm: e.target.value ? Number(e.target.value) : null })}><option value="">{t('Open to all')}</option>{HEIGHTS.map(([cm, name]) => <option key={cm} value={cm}>{name}</option>)}</select></label>
          <label>{t('Income, at least')}<select value={f.income_min ?? ''} onChange={(e) => set({ income_min: e.target.value || null })}><option value="">{t('Open to all')}</option>{incomeOptions(currency, t, currentLocale()).map(([key, name]) => <option key={key} value={key}>{name}</option>)}</select>
            <span className="hint">{t('Shown in your currency. People who use another currency are matched by level.')}</span></label>
        </div>
        <Many t={t} label={t('Looking for')} options={LOOKING_FOR} values={f.looking_for} onChange={(v) => set({ looking_for: v })} />
        <Many t={t} label={t('Marital status')} options={MARITAL} values={f.marital_statuses} onChange={(v) => set({ marital_statuses: v })} />
      </section>

      {background ? (
        <section aria-labelledby="pref-bg">
          <h2 id="pref-bg">{t('Background')}</h2>
          <Many t={t} label={t('Religion')} options={RELIGIONS.map((x) => [x, x])} values={f.religions} onChange={(v) => set({ religions: v })} />
          <Many t={t} label={t('Mother tongue')} options={TONGUES.map((x) => [x, x])} values={f.mother_tongues} onChange={(v) => set({ mother_tongues: v })} />
          <label>{t('Community')}<input value={lists.communities} onChange={(e) => { setLists({ ...lists, communities: e.target.value }); setDone(false); }} placeholder={t('Open to all')} />
            <span className="hint">{t('Separate more than one with commas.')}</span></label>
        </section>
      ) : null}

      <section aria-labelledby="pref-kundli">
        <h2 id="pref-kundli">{western ? t('Vibe score') : t('Kundli')}</h2>
        <div className="card">
          <div className="title-row"><label htmlFor="pref-score"><strong>{t('Lowest vibe score to show me')}</strong></label><span className="tag">{t('Vibe score {0}/{1}', [score, western ? 100 : 36])}</span></div>
          <input id="pref-score" className="range" type="range" min="0" max={western ? 90 : 30} step={western ? 5 : 1} value={score} onChange={(e) => set({ [scoreKey]: Number(e.target.value) })} />
          <p className="hint">{score === 0 ? t('Showing everyone, whatever the score.') : western ? t('You will see only people at or above this score.') : score < 18 ? t('Includes matches below the traditional pass mark of 18.') : score === 18 ? t('18 is the traditional pass mark.') : t('Stricter than the traditional pass mark, so you will see fewer people.')}</p>
        </div>
        {/* A Vedic filter: shown to people reading in Vedic, and to anyone who has already set it. */}
        <fieldset className="plain-fieldset" hidden={western && f.manglik === 'any'}>
          <legend>{t('Manglik')}</legend>
          <div className="switch three" role="group" aria-label={t('Manglik')}>
            {MANGLIK.map(([key, name]) => <button key={key} type="button" aria-pressed={f.manglik === key} className={f.manglik === key ? 'on' : undefined} onClick={() => set({ manglik: key })}>{t(name)}</button>)}
          </div>
        </fieldset>
      </section>

      {error ? <p className="error" role="alert">{error}</p> : null}
      {done ? <p className="notice" role="status">{t('Saved.')}</p> : null}
      <button type="submit" className="btn" disabled={busy}>{busy ? t('Saving…') : t('Save my preferences')}</button>

      <section aria-labelledby="pref-delete" className="danger-zone">
        <h2 id="pref-delete">{t('Delete my Vibe match profile')}</h2>
        <p className="hint">{t('This removes your photos, details and preferences. Your charts and readings stay.')}</p>
        {confirming ? (
          <p className="title-row"><strong>{t('Delete it for good?')}</strong><span className="pills"><button type="button" className="btn small danger" onClick={removeAll}>{t('Delete it')}</button><button type="button" className="link" onClick={() => setConfirming(false)}>{t('Keep it')}</button></span></p>
        ) : <button type="button" className="btn outline danger" onClick={() => setConfirming(true)}>{t('Delete my profile')}</button>}
      </section>
    </form>
  );
}

/** Preferences, discovery and safety for meet and match. */
export default function MeetPreferences() {
  const t = useT();
  const { session } = useAuth();
  const userId = session.user.id;
  const meet = useMeetProfile(userId);
  const prefs = useRemembered(`meetPrefs:${userId}`, async () => {
    const { data, error } = await supabase.from('meet_preferences').select('*').eq('user_id', userId).maybeSingle();
    if (error) throw new Error('Your preferences could not be loaded. Refresh the page to try again.');
    return data ?? false;
  }, { maxAge: 60 * 1000 });

  if (meet.error || prefs.error) return <p className="error" role="alert">{t(meet.error ?? prefs.error)}</p>;
  if (!meet.data || prefs.data === null) return <ListSkeleton label={t('Loading your preferences…')} />;
  if (!meet.data.profile) return <Navigate to="/me" replace />;
  return <PreferencesForm key={userId} userId={userId} profile={meet.data.profile} photos={meet.data.photos} saved={prefs.data || null} />;
}
