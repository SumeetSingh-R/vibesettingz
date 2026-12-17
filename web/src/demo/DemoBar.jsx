import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from '../lib/router.jsx';
import { useAuth } from '../shell/Shell.jsx';
import { clearCache, forget } from '../lib/cache.js';
import { PERSONAS } from './data.js';
import { reset, cityMoment, setCityMoment } from './backend.js';
import { signInAs, signOut } from './patch.js';
import { supabase } from '../lib/supabase.js';
import './demo.css';

// The strip across the top of the prototype: says plainly that this is sample data, and lets the
// viewer jump to any screen or look at the app as a different person. It is not part of the product.
// A screen may ask for a setting first: `city` puts Asha's city at one of three moments, `signedOut` shows it to a visitor with no account.
const SCREENS = [
  ['New: growing the member base', [
    [null, '/m/neil4vibe8check', 'Vibe check link, opened by someone with no account', { signedOut: true }],
    ['u', '/invite', 'Vibe check: the link Asha sends'],
    ['u', '/discover', 'Vibe match while Asha\'s city is nearly there (187 of 200)', { city: 'close' }],
    ['u', '/discover', 'Vibe match while Asha\'s city has just started (12 of 200)', { city: 'early' }],
    ['u', '/discover', 'Vibe match once Asha\'s city is open', { city: 'open' }],
    ['h1', '/family/u/discover', 'Mum looking for Asha while the city is locked', { city: 'close' }],
    ['u', '/admin', 'Admin: open the Cities tab to see every city and open one early'],
    ['u', '/notifications', 'The alert Asha gets when her city opens'],
  ]],
  ['Start here', [
    [null, '/', 'Landing page'], [null, '/sign-in', 'Sign in or create an account'], [null, '/horoscope', 'Horoscope by sign'], [null, '/about', 'About'],
  ]],
  ['New: pages for search engines', [
    [null, '/', 'Landing page: the "How it works" links, and Hinglish when you choose India', { signedOut: true }],
    [null, '/kundli-matching', 'Kundli matching: how the 36 points work', { signedOut: true }],
    [null, '/birth-chart', 'Birth chart: what it shows', { signedOut: true }],
    [null, '/vibe-score', 'How the vibe score works', { signedOut: true }],
    [null, '/compatibility', 'Compatibility by sign: the list of pairs', { signedOut: true }],
    [null, '/compatibility/aries-leo', 'A pair page: Aries and Leo', { signedOut: true }],
    [null, '/compatibility/cancer-capricorn', 'A pair page: Cancer and Capricorn', { signedOut: true }],
    [null, '/horoscope/aries', 'A sign page with the week ahead: Aries', { signedOut: true }],
    [null, '/about', 'About: who runs vibesettinz', { signedOut: true }],
  ]],
  ['Asha: her day and her charts', [
    ['u', '/today', 'Today\'s vibe'], ['u', '/charts', 'My charts'], ['u', '/charts/11111111-1111-4111-8111-111111111111', 'A chart, explained'], ['u', '/ask', 'Ask your chart'], ['u', '/match', 'Kundli match (two saved charts)'], ['u', '/profile', 'Account and birth details'],
  ]],
  ['Asha: Vibe match', [
    ['u', '/discover', 'Vibe match: swipe or browse', { city: 'open' }], ['u', '/people/p1', 'A full profile (Dev)'], ['u', '/chats', 'Chats'], ['u', '/chats/p1', 'A chat (Dev answers back)'], ['u', '/me', 'My Vibe match profile and photos'], ['u', '/me/preferences', 'Filters'], ['u', '/notifications', 'Notifications'],
  ]],
  ['Asha: Vibe check and Family mode', [
    ['u', '/invite', 'Vibe check: my link'], ['u', '/m/neil4vibe8check', 'A vibe check someone sent me'], ['u', '/family', 'Family mode: who helps me'],
  ]],
  ['Family, using it for Asha', [
    ['h1', '/family', 'Mum: people I help'], ['h1', '/family/u/discover', 'Mum: Vibe match for Asha', { city: 'open' }], ['h2', '/f/fam7k2qmnpq3', 'Papa: opening Asha\'s invite'],
  ]],
  ['Admin', [
    ['u', '/admin', 'Admin portal'],
  ]],
];

export default function DemoBar() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [region, setRegion] = useState(() => globalThis.ASTRO_BOOK_SITE.region);
  const [moment, setMoment] = useState(cityMoment);
  const me = PERSONAS.find((p) => p.id === session?.user?.id) ?? null;

  // After an account is deleted the app would reload at the home page; here it just goes there.
  useEffect(() => { globalThis.ASTRO_BOOK_SITE.reloadAt = (path) => navigate(path, { replace: true }); }, [navigate]);
  // Remember where the viewer was, so reopening the prototype returns there.
  useEffect(() => { try { sessionStorage.setItem('astrobook.prototype.at', location.pathname); } catch { /* fine without it */ } }, [location.pathname]);
  useEffect(() => { setOpen(false); }, [location.pathname]);

  function putCity(next) {
    setCityMoment(next);
    setMoment(next);
    forget('cityStatus', 'discover');
  }
  async function go(persona, path, options = {}) {
    setBusy(true);
    try {
      if (options.city) putCity(options.city);
      if (options.signedOut && session) await signOut();
      if (persona && session?.user?.id !== persona) await signInAs(persona);
      // A screen that is already open is left and reopened, so it shows the setting just chosen.
      if (location.pathname === path && options.city) { navigate('/profile'); await new Promise((r) => setTimeout(r, 30)); }
      navigate(path);
      window.scrollTo(0, 0);
    } finally { setBusy(false); setOpen(false); }
  }
  // Stand in for how many members live in Asha's city.
  async function city(next) {
    setBusy(true);
    try {
      putCity(next);
      const on = location.pathname.endsWith('/discover') ? location.pathname : null;
      if (on) { navigate('/profile'); await new Promise((r) => setTimeout(r, 30)); navigate(on); }
    } finally { setBusy(false); setOpen(false); }
  }
  async function become(persona) {
    setBusy(true);
    try {
      if (persona) { await signInAs(persona); navigate(persona === 'u' ? '/today' : '/family'); } else { await signOut(); navigate('/'); }
    } finally { setBusy(false); setOpen(false); }
  }
  // Stand in for where the visitor is. Any choice of system or language made so far is forgotten, so the region's defaults show.
  async function from(place) {
    setBusy(true);
    try {
      globalThis.ASTRO_BOOK_SITE.region = place;
      try { localStorage.setItem('astrobook.prototype.region', place); localStorage.removeItem('astro.system'); localStorage.removeItem('reading.language'); } catch { /* fine without it */ }
      if (session?.user?.id) await supabase.from('profiles').update({ system: null, language: null }).eq('id', session.user.id);
      setRegion(place);
      clearCache();
      window.dispatchEvent(new Event('astro:region'));
    } finally { setBusy(false); setOpen(false); }
  }
  async function startOver() {
    setBusy(true);
    try { await signOut(); reset(); clearCache(); setMoment(cityMoment()); navigate('/'); } finally { setBusy(false); setOpen(false); }
  }

  return (
    <div className="proto">
      <div className="proto-bar">
        <p><strong>Prototype</strong><span> · sample data, nothing is sent or saved online</span></p>
        <p className="proto-who">{session ? `As ${me ? me.name : 'a new account'}` : 'Signed out'}{region === 'india' ? ', in India' : ', in Europe'}</p>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Screens'}</button>
      </div>
      {open ? (
        <div className="proto-panel" role="dialog" aria-label="Prototype screens and people">
          <section>
            <h2>Visitor is in</h2>
            <div className="proto-people">
              <button type="button" disabled={busy} className={region === 'europe' ? 'on' : undefined} onClick={() => from('europe')}><strong>Europe (or anywhere outside India)</strong><span>Western astrology first. Vedic is one switch away.</span></button>
              <button type="button" disabled={busy} className={region === 'india' ? 'on' : undefined} onClick={() => from('india')}><strong>India</strong><span>Vedic astrology first. Western is one switch away.</span></button>
            </div>
            <p>The live site reads this from the device's time zone. Here you choose it, so you can see both.</p>
          </section>
          <section>
            <h2>Members in Asha's city (Jaipur)</h2>
            <div className="proto-people">
              <button type="button" disabled={busy} className={moment === 'early' ? 'on' : undefined} onClick={() => city('early')}><strong>12 of 200</strong><span>Just started. Vibe match is locked.</span></button>
              <button type="button" disabled={busy} className={moment === 'close' ? 'on' : undefined} onClick={() => city('close')}><strong>187 of 200</strong><span>Nearly there. Vibe match is still locked.</span></button>
              <button type="button" disabled={busy} className={moment === 'open' ? 'on' : undefined} onClick={() => city('open')}><strong>214 of 200</strong><span>The 200th member has joined. It opens and Asha gets an alert.</span></button>
            </div>
            <p>The live site counts real members in each city. Here you choose the moment, so you can see each state.</p>
          </section>
          <section>
            <h2>View as</h2>
            <div className="proto-people">
              {PERSONAS.map((p) => (
                <button key={p.id} type="button" disabled={busy} className={session?.user?.id === p.id ? 'on' : undefined} onClick={() => become(p.id)}><strong>{p.name}</strong><span>{p.note}</span></button>
              ))}
              <button type="button" disabled={busy} className={session ? undefined : 'on'} onClick={() => become(null)}><strong>Signed out</strong><span>A first-time visitor. Any email and password work on the sign-in page.</span></button>
            </div>
          </section>
          {SCREENS.map(([title, items]) => (
            <section key={title}>
              <h2>{title}</h2>
              <ul>{items.map(([persona, path, label, options]) => <li key={path + label}><button type="button" disabled={busy} className={location.pathname === path && (!options?.city || options.city === moment) ? 'on' : undefined} onClick={() => go(persona, path, options)}>{label}</button></li>)}</ul>
            </section>
          ))}
          <section>
            <h2>About this prototype</h2>
            <p>This is the real app running on made-up people. Likes, chats, family help, photo review and settings all work and are remembered in this browser. Readings, answers and the sample chart are fixed samples; the live app works them out for each person. English, Hinglish and Hindi are complete here. Spanish, Portuguese, French, Russian, Japanese and Korean show the header, landing page and sign-in in that language; the live site translates the rest. Alerts need the live site.</p>
            <button type="button" className="proto-reset" disabled={busy} onClick={startOver}>Start over with fresh sample data</button>
          </section>
        </div>
      ) : null}
    </div>
  );
}
