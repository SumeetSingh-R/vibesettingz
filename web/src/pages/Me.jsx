'use client';
import { useEffect, useState } from 'react';
import { Link } from '../lib/router.jsx';
import { supabase } from '../lib/supabase.js';
import { useRemembered, store, forget } from '../lib/cache.js';
import { sendCityPush } from '../lib/push.js';
import { useAuth } from '../shell/Shell.jsx';
import { useAccount } from '../lib/account.jsx';
import { useInbox } from '../lib/inbox.jsx';
import { useT } from '../lib/language.jsx';
import { useSystem } from '../lib/system.jsx';
import { SIGNS, currentLocale } from '../lib/format.js';
import CityField from '../components/CityField.jsx';
import { GENDERS, INTERESTED_IN, LOOKING_FOR, MARITAL, DIETS, DRINKING, SMOKING, FAMILY_TYPES, RELIGIONS, TONGUES, CUISINES, MAX_CUISINES, foods, CURRENCIES, HEIGHTS, ageOn, blankProfile, completeness, toList, incomeOptions, regionCurrency } from '../lib/meet.js';
import { photoLinks } from '../lib/photos.js';
import { saveOwnKeys, forgetDiscover } from '../lib/meetData.js';
import PhotoGrid from '../components/PhotoGrid.jsx';
import Toggle from '../components/Toggle.jsx';
import Icon from '../components/Icon.jsx';
import { ListSkeleton } from '../components/Skeleton.jsx';
import { Select, Chips, ManyChips } from '../components/controls.jsx';

const FIELDS = Object.keys(blankProfile(null));

/** Load the signed-in person's meet-and-match profile and photos. `profile` is null until they save one. */
export function useMeetProfile(userId) {
  return useRemembered(`meet:${userId}`, async () => {
    const [profile, photos] = await Promise.all([
      supabase.from('meet_profiles').select('*').eq('user_id', userId).maybeSingle(),
      supabase.from('meet_photos').select('id, path, position, status').eq('user_id', userId).order('position'),
    ]);
    if (profile.error || photos.error) throw new Error('Your profile could not be loaded. Refresh the page to try again.');
    return { profile: profile.data, photos: photos.data ?? [] };
  }, { maxAge: 60 * 1000 });
}

/** A section that is either laid out in full, or folded behind its own heading. */
function Fold({ folded, title, children }) {
  if (!folded) return <>{title}{children}</>;
  return <details className="fold"><summary>{title}<Icon name="plus" size={18} /></summary>{children}</details>;
}

// One of a short list, as chips. Unlike the shared Chips, a choice here cannot be cleared: who you are and who you want to meet are required.
function Choice({ label, options, value, onChange, t }) {
  return (
    <fieldset className="plain-fieldset">
      <legend>{label}</legend>
      <div className="pills" role="group" aria-label={label}>
        {options.map(([key, name]) => <button key={key} type="button" aria-pressed={value === key} className={value === key ? 'pill on' : 'pill'} onClick={() => onChange(key)}>{t(name)}</button>)}
      </div>
    </fieldset>
  );
}
const named = (options, t) => options.map(([key, name]) => [key, typeof name === 'string' && typeof key === 'string' ? t(name) : name]);
/** A longer list, as the site's dropdown. */
function Pick({ label, options, value, onChange, t }) {
  return <Select label={label} options={named(options, t)} value={value} onChange={onChange} emptyLabel={t('Choose…')} />;
}
/** A short list (five choices or fewer), as chips that can be tapped again to clear. */
function Few({ label, options, value, onChange, t }) {
  return <Chips label={label} options={named(options, t)} value={value} onChange={onChange} />;
}

function MeForm({ userId, self, saved, photos: firstPhotos, cacheKey, refresh }) {
  const t = useT();
  const [system] = useSystem();
  const western = system === 'western';
  // Start from an empty profile and lay the saved values over it, so a value the database left empty never breaks the form.
  // A new profile starts in the currency of the place it is made in.
  const [p, setP] = useState(() => { const blank = { ...blankProfile(self), income_currency: regionCurrency(system) }; return saved ? Object.fromEntries(FIELDS.map((k) => [k, saved[k] ?? blank[k]])) : blank; });
  const [interestText, setInterestText] = useState(() => (saved?.interests ?? []).join(', '));
  const [photos, setPhotos] = useState(firstPhotos);
  // A photo's status changes on the server, when an admin checks it. The list on this page is kept here
  // (it is edited here), so a fresh answer from the server has to be laid over it, photo by photo:
  // without this an approved photo went on saying "In review".
  useEffect(() => {
    const fresh = new Map(firstPhotos.map((ph) => [ph.id, ph.status]));
    setPhotos((old) => (old.some((ph) => fresh.has(ph.id) && fresh.get(ph.id) !== ph.status) ? old.map((ph) => (fresh.has(ph.id) ? { ...ph, status: fresh.get(ph.id) } : ph)) : old));
  }, [firstPhotos]);
  // While a photo is waiting to be checked, ask again: straight away, whenever a photo notification
  // arrives, when the person comes back to the tab, and every 20 seconds meanwhile.
  const inbox = useInbox();
  const photoNews = inbox.notifications.filter((n) => String(n.kind ?? '').startsWith('photo_')).length;
  const waiting = photos.some((ph) => ph.status === 'pending');
  useEffect(() => {
    if (!waiting) return undefined;
    const again = () => { if (!document.hidden) refresh(); };
    again();
    const timer = setInterval(again, 20 * 1000);
    document.addEventListener('visibilitychange', again);
    window.addEventListener('focus', again);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', again); window.removeEventListener('focus', again); };
  }, [waiting, photoNews, refresh]);
  const [exists, setExists] = useState(Boolean(saved));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [done, setDone] = useState(false);
  const [dirty, setDirty] = useState(false);
  const set = (patch) => { setP((old) => ({ ...old, ...patch })); setDone(false); setDirty(true); };
  const text = (key, max) => ({ value: p[key], maxLength: max, onChange: (e) => set({ [key]: e.target.value }) });

  const main = useRemembered(photos[0] ? `photoLink:${photos[0].path}` : null, () => photoLinks([photos[0].path]).then((l) => l[photos[0].path] ?? null), { maxAge: 50 * 60 * 1000 });
  const facts = useRemembered(self ? `meetFacts:${self.id}` : null, async () => {
    const { data } = await supabase.from('charts').select('lagna:data->vedic->lagna->>rashi, moon:data->vedic->>moonSign, star:data->vedic->dasha->>moonNakshatra').eq('birth_profile_id', self.id).eq('system', 'vedic').maybeSingle();
    return data ?? {};
  }, { maxAge: 10 * 60 * 1000 });

  const suspension = useRemembered(`suspension:${userId}`, async () => (await supabase.from('meet_suspensions').select('reason').eq('user_id', userId).maybeSingle()).data ?? false, { maxAge: 60 * 1000 });
  const interests = toList(interestText);
  const state = completeness({ ...p, interests }, photos.length, western);
  // Background and family are part of how matches are made in India. They are shown to Vedic-first
  // members, and to anyone who has already filled some of them in, so nothing saved is ever out of reach.
  const [hadBackground] = useState(() => ['religion', 'community', 'mother_tongue', 'gotra', 'parents', 'siblings'].some((k) => String(saved?.[k] ?? '').trim()) || Boolean(saved?.family_type));
  const background = !western || hadBackground;
  const signs = useRemembered(western && self ? `ownSigns:${userId}` : null, () => saveOwnKeys(userId, self.id).catch(() => ({})), { maxAge: 10 * 60 * 1000 });
  // The round picture at the top: with no photo yet it opens the picker; with one it goes to the photos, where the main one is chosen.
  const profilePhoto = () => {
    const grid = document.getElementById('me-photos');
    grid?.scrollIntoView({ block: 'start' });
    if (!photos.length) grid?.parentElement?.querySelector('input[type=file]')?.click();
  };
  const withOwn = (list, own) => (own && !list.includes(own) ? [...list, own] : list);
  // Currency first: the income ranges that follow are written in it.
  const income = (
    <div className="income-field">
      <Select label={t('Currency')} options={CURRENCIES} value={p.income_currency} onChange={(v) => set({ income_currency: v, income_range: null })} />
      <Select label={t('Income')} options={incomeOptions(p.income_currency, t, currentLocale())} value={p.income_range} onChange={(v) => set({ income_range: v })} emptyLabel={t('Choose…')} />
    </div>
  );
  const age = ageOn(self.birth_date);

  function changePhotos(next) {
    setPhotos(next);
    store(cacheKey, { profile: exists ? { ...p, interests, user_id: userId } : null, photos: next });
  }

  async function save(e) {
    e.preventDefault();
    setError(null);
    setDone(false);
    if (!p.display_name.trim()) { setError(t('Add the name you want shown on your profile.')); return; }
    if (!p.gender || !p.interested_in) { setError(t('Choose who you are and who you want to meet.')); return; }
    setBusy(true);
    const row = { ...p, display_name: p.display_name.trim(), interests, user_id: userId };
    const { error: err } = await supabase.from('meet_profiles').upsert(row, { onConflict: 'user_id' });
    setBusy(false);
    if (err) { setError(t('Your profile could not be saved. Check the details and try again.')); return; }
    setExists(true);
    setDone(true);
    setDirty(false);
    // Matching reads a few facts from the chart; save them so other people can be matched with this profile.
    saveOwnKeys(userId, self.id).catch(() => {});
    forgetDiscover(userId);
    // Where the person lives decides whether Vibe match is open for them, and their joining may be what opens their city.
    forget('cityStatus');
    sendCityPush(row.city);
    store(cacheKey, { profile: row, photos });
  }

  return (
    <form className="sheet meet" onSubmit={save} noValidate>
      <div className="profile-head">
        <button type="button" className="avatar-edit" onClick={profilePhoto} aria-label={photos.length ? t('Change profile photo') : t('Add a profile photo')}>
          {main.data ? <img className="avatar large photo-avatar" src={main.data} alt="" /> : <span className="avatar large" aria-hidden="true">{(p.display_name || self.name).trim().charAt(0).toUpperCase()}</span>}
          <span className="avatar-badge" aria-hidden="true"><Icon name="camera" size={16} /></span>
        </button>
        <div>
          <h1>{p.display_name.trim() || self.name}, {age}</h1>
          <p className="muted">{exists ? t('This is how others will see you.') : t('Set up the profile other people will see.')}</p>
          <button type="button" className="link" onClick={profilePhoto}>{photos.length ? t('Change profile photo') : t('Add a profile photo')}</button>
        </div>
      </div>
      {suspension.data ? <p className="notice" role="status">{t('An admin has hidden your profile from Vibe match for now.')}{suspension.data.reason ? ` ${t('Reason given: {0}', [suspension.data.reason])}` : ''}</p> : null}
      <div className="card complete">
        <div className="title-row"><strong>{t('Profile {0}% complete', [state.percent])}</strong><span className="hint">{state.next ? t(state.next) : t('Nothing missing.')}</span></div>
        <span className="bar" aria-hidden="true"><span style={{ width: `${state.percent}%` }} /></span>
      </div>

      <section aria-labelledby="me-photos">
        <h2 id="me-photos">{t('Photos')}</h2>
        <PhotoGrid userId={userId} photos={photos} onChange={changePhotos} />
      </section>

      <section aria-labelledby="me-about">
        <h2 id="me-about">{t('About you')}</h2>
        <label>{t('Name shown on your profile')}<input {...text('display_name', 40)} autoComplete="given-name" required /></label>
        <Choice t={t} label={t('I am')} options={GENDERS} value={p.gender} onChange={(v) => set({ gender: v })} />
        <Choice t={t} label={t('Show me')} options={INTERESTED_IN} value={p.interested_in} onChange={(v) => set({ interested_in: v })} />
        <Choice t={t} label={t('I\'m looking for')} options={LOOKING_FOR} value={p.looking_for} onChange={(v) => set({ looking_for: v })} />
        <label>{t('Perks of dating me')}
          <textarea rows={3} {...text('about', 300)} placeholder={t('One or two lines that sound like you.')} />
          <span className="hint">{t('{0} of 300 characters', [p.about.length])}</span>
        </label>
      </section>

      <section aria-labelledby="me-basics">
        <h2 id="me-basics">{t('The basics')}</h2>
        <div className="fields">
          <Pick t={t} label={t('Height')} options={HEIGHTS} value={p.height_cm} onChange={(v) => set({ height_cm: v })} />
          <CityField label={t('Lives in')} value={p.city} onChange={(v) => set({ city: v })} />
          <label>{t('Education')}<input {...text('education', 80)} placeholder={t('Highest degree')} /></label>
          <label>{t('Work')}<input {...text('work', 80)} placeholder={t('What you do')} /></label>
          <Pick t={t} label={t('Food')} options={DIETS} value={p.diet} onChange={(v) => set({ diet: v })} />
          {western ? income : null}
        </div>
        <ManyChips label={t('Favourite food')} options={named(CUISINES, t)} max={MAX_CUISINES} values={foods(p.favourite_food)} onChange={(v) => set({ favourite_food: v.length ? v.join(',') : null })} />
        <Few t={t} label={t('Marital status')} options={MARITAL} value={p.marital_status} onChange={(v) => set({ marital_status: v })} />
        <Few t={t} label={t('Drinking')} options={DRINKING} value={p.drinking} onChange={(v) => set({ drinking: v })} />
        <Few t={t} label={t('Smoking')} options={SMOKING} value={p.smoking} onChange={(v) => set({ smoking: v })} />
        {western ? (
          <div className="toggles">
            <Toggle label={t('Show my income')} hint={t('Only ever shown as a range')} checked={p.show_income} onChange={(v) => set({ show_income: v })} />
          </div>
        ) : null}
        <label>{t('Interests')}<input value={interestText} onChange={(e) => { setInterestText(e.target.value); setDone(false); setDirty(true); }} placeholder={t('Trekking, indie music, cricket')} />
          <span className="hint">{t('Separate them with commas. Up to 10.')}</span></label>
        {interests.length ? <ul className="chip-list" aria-label={t('Interests')}>{interests.map((x) => <li key={x}>{x}</li>)}</ul> : null}
        <label>{t('Anything else you would like people to know')}
          <textarea rows={3} {...text('other_info', 300)} placeholder={t('Pets, travel plans, what a good weekend looks like.')} />
          <span className="hint">{t('{0} of 300 characters', [p.other_info.length])}</span>
        </label>
      </section>

      {background ? (
        <section aria-labelledby="me-family">
          {/* A Western-first member who filled these in earlier keeps them, folded away: still theirs to change or clear. */}
          <Fold folded={western} title={<h2 id="me-family">{t('Background and family')}</h2>}>
            <p className="hint">{t('People filter on these, so filling them in gets you seen by the right matches. Switch off any you would rather keep to yourself.')}</p>
            <div className="fields">
              <Pick t={t} label={t('Religion')} options={withOwn(RELIGIONS, p.religion).map((x) => [x, x])} value={p.religion} onChange={(v) => set({ religion: v ?? '' })} />
              <label>{t('Community')}<input {...text('community', 60)} placeholder={t('For example Rajput, Patel, Iyer')} /></label>
              <Pick t={t} label={t('Mother tongue')} options={withOwn(TONGUES, p.mother_tongue).map((x) => [x, x])} value={p.mother_tongue} onChange={(v) => set({ mother_tongue: v ?? '' })} />
              <label>{t('Gotra (optional)')}<input {...text('gotra', 40)} /></label>
              {western ? null : income}
              <label>{t('Parents')}<input {...text('parents', 120)} placeholder={t('For example: father runs a shop, mother teaches')} /></label>
              <label>{t('Siblings')}<input {...text('siblings', 120)} placeholder={t('For example: one elder sister')} /></label>
            </div>
            <Few t={t} label={t('Family')} options={FAMILY_TYPES} value={p.family_type} onChange={(v) => set({ family_type: v })} />
            <div className="toggles">
              <Toggle label={t('Show my religion')} checked={p.show_religion} onChange={(v) => set({ show_religion: v })} />
              <Toggle label={t('Show my community')} checked={p.show_community} onChange={(v) => set({ show_community: v })} />
              {western ? null : <Toggle label={t('Show my income')} hint={t('Only ever shown as a range')} checked={p.show_income} onChange={(v) => set({ show_income: v })} />}
            </div>
            <p className="hint">{t('None of these change your vibe score.')}</p>
          </Fold>
        </section>
      ) : null}

      <div className="toggles">
        <Toggle label={t('Show when I am online')} hint={t('Only your matches see it. If you turn it off, you also stop seeing when they are online.')} checked={p.show_online ?? true} onChange={(v) => set({ show_online: v })} />
      </div>

      <section aria-labelledby="me-kundli">
        <h2 id="me-kundli">{western ? t('From your chart') : t('From your kundli')}</h2>
        {western && signs.data?.sun_sign ? (
          <ul className="chip-list">
            {signs.data.rising_sign ? <li>{t('{0} rising', [t(SIGNS[signs.data.rising_sign - 1])])}</li> : null}
            <li>{t('Sun in {0}', [t(SIGNS[signs.data.sun_sign - 1])])}</li>
            <li>{t('Moon in {0}', [t(SIGNS[signs.data.moon_sign - 1])])}</li>
          </ul>
        ) : facts.data?.moon ? (
          <ul className="chip-list">
            {facts.data.lagna ? <li>{t('{0} rising', [t(facts.data.lagna)])}</li> : null}
            <li>{t('Moon in {0}', [t(facts.data.moon)])}</li>
            <li>{t('{0} star', [t(facts.data.star)])}</li>
          </ul>
        ) : <p className="hint">{t('Your signs appear here once your chart has been drawn.')} <Link to={`/charts/${self.id}`}>{t('Open my chart')}</Link></p>}
        <p className="private"><Icon name="lock" size={18} />{t('Others see these signs and your age. Your date, time and place of birth are never shown.')}</p>
      </section>

      {error ? <p className="error" role="alert">{error}</p> : null}
      {done ? <p className="notice" role="status">{t('Saved.')}</p> : null}
      <p className="hint">{t('By saving, you agree that what you add here, including who you are interested in and any religion or community you choose to show, is stored and shown to other signed-in members, as the Privacy Policy describes.')}{' '}<Link to="/privacy">{t('Privacy')}</Link></p>
      <button type="submit" className="btn" disabled={busy}>{busy ? t('Saving…') : t('Save my profile')}</button>
      {/* The form is long, so once something has changed the Save button follows the reader down the page. */}
      {dirty ? (
        <div className="save-bar" role="region" aria-label={t('Save my profile')}>
          <span>{t('You have changes that are not saved yet.')}</span>
          <button type="submit" className="btn small" disabled={busy}>{busy ? t('Saving…') : t('Save')}</button>
        </div>
      ) : null}
      {exists ? <Link className="btn outline" to="/me/preferences"><Icon name="sliders" size={20} />{t('Who I want to meet')}</Link> : null}
    </form>
  );
}

/** The profile other people will see: photos, details, background and family. */
export default function Me() {
  const t = useT();
  const { session } = useAuth();
  const { self } = useAccount();
  const userId = session.user.id;
  const { data, error, refresh } = useMeetProfile(userId);

  if (ageOn(self.birth_date) < 18) {
    return <div className="sheet"><h1>{t('Vibe match is for adults')}</h1><p className="muted">{t('You need to be 18 or older to make a profile here. Your chart and readings are still yours to use.')}</p></div>;
  }
  if (error) return <p className="error" role="alert">{t(error)}</p>;
  if (!data) return <ListSkeleton label={t('Loading your profile…')} />;
  return <MeForm key={userId} userId={userId} self={self} saved={data.profile} photos={data.photos} cacheKey={`meet:${userId}`} refresh={refresh} />;
}
