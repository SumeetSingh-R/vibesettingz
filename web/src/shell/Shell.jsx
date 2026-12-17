'use client';
// The frame every page sits in: who is signed in, the header and footer, and the checks that keep
// members' pages for members. It is shared by the Next.js app (app/) and the clickable prototype.
import { createContext, useContext, useEffect, useState } from 'react';
import { NavLink, Link, Navigate, useLocation, useNavigate } from '../lib/router.jsx';
import { supabase } from '../lib/supabase.js';
import { setCacheScope, clearCache, pruneCache } from '../lib/cache.js';
import { AccountProvider, useAccount } from '../lib/account.jsx';
import { LanguageProvider, useT, msg } from '../lib/language.jsx';
import LanguageSwitch from '../components/LanguageSwitch.jsx';
import { SystemProvider, useSystem } from '../lib/system.jsx';
import { InboxProvider, useInbox, Badge } from '../lib/inbox.jsx';
import Icon from '../components/Icon.jsx';
import { asset } from '../lib/site.js';
import { DaySkeleton } from '../components/Skeleton.jsx';
import { Acting, useFamily } from '../lib/acting.jsx';
import { noticeSeen, markNoticeSeen, recordAcceptance } from '../lib/consent.js';
import { firstPass } from '../lib/hydration.js';
import { Swap } from '../components/controls.jsx';

const AuthContext = createContext({ session: null, loading: true });
export const useAuth = () => useContext(AuthContext);
// The blog exists in the clickable prototype only for now, so its link is shown there and nowhere else.
const blogOn = () => Boolean(globalThis.ASTRO_BOOK_SITE?.blog);

/** If a sign-in provider sent the visitor back with an error, read it from the address bar. */
function returnedAuthError() {
  if (firstPass()) return null;
  const query = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  return query.get('error_description') ?? hash.get('error_description');
}

export function AuthProvider({ children }) {
  const [state, setState] = useState({ session: null, loading: true });
  const [authError] = useState(returnedAuthError);
  const navigate = useNavigate();
  useEffect(() => {
    pruneCache();
    supabase.auth.getSession().then(({ data }) => { setCacheScope(data.session?.user.id); setState({ session: data.session, loading: false }); });
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      // Remembered data belongs to one person: switch to theirs, and wipe it when they sign out.
      if (event === 'SIGNED_OUT') clearCache();
      setCacheScope(session?.user.id);
      setState({ session, loading: false });
      if (event === 'SIGNED_IN' && session) {
        // After a Google sign-in the visitor lands on the home page; send them where they were going.
        let next = null;
        try { next = sessionStorage.getItem('postAuthPath'); sessionStorage.removeItem('postAuthPath'); } catch { /* storage unavailable */ }
        if (next && next.startsWith('/')) navigate(next, { replace: true });
      }
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);
  return <AuthContext.Provider value={{ ...state, authError }}>{children}</AuthContext.Provider>;
}

/** Pages that need an account send signed-out visitors to sign in, then bring them back. */
export function Private({ children }) {
  const t = useT();
  const { session, loading } = useAuth();
  const location = useLocation();
  if (loading) return <DaySkeleton label={t('Loading…')} />;
  if (!session) return <Navigate to="/sign-in" replace state={{ from: location.pathname }} />;
  return children;
}

/** Pages read from the person's own chart. Without a profile yet, they are asked for it once. */
export function NeedsProfile({ children }) {
  const t = useT();
  const { self, loading } = useAccount();
  if (loading) return <DaySkeleton label={t('Loading your profile…')} />;
  if (!self) return <NoProfile />;
  return children;
}

/** No birth details yet: a family helper goes to the people they help; everyone else is asked for their details. */
function NoProfile() {
  const t = useT();
  const { session } = useAuth();
  const family = useFamily(session.user.id);
  if (!family.data && !family.error) return <DaySkeleton label={t('Loading your profile…')} />;
  return <Navigate to={family.data?.helping.length ? '/family' : '/welcome'} replace />;
}

const TABS = [['/today', msg('Today\'s vibe'), 'sun'], ['/discover', msg('Vibe match'), 'heart'], ['/chats', msg('Chats'), 'chat'], ['/charts', msg('My charts'), 'chart'], ['/ask', msg('Ask'), 'planet']];

/** Shown once to a first-time visitor: what the device keeps, and that using the app means accepting the terms. */
function FirstVisit() {
  const t = useT();
  const [open, setOpen] = useState(() => !firstPass() && !noticeSeen());
  if (!open) return null;
  const close = () => { markNoticeSeen(); setOpen(false); };
  return (
    <aside className="first-visit" role="region" aria-label={t('About cookies and terms')}>
      <div>
        <p><strong>{t('No ads, no tracking.')}</strong>{' '}{t('vibesettinz keeps only what it needs on this device: your sign-in, language and settings.')}</p>
        <p className="hint">{t('By using vibesettinz you agree to the Terms and the Privacy Policy.')}{' '}<Link to="/terms" onClick={close}>{t('Terms')}</Link>{' · '}<Link to="/privacy" onClick={close}>{t('Privacy')}</Link></p>
      </div>
      <div className="first-visit-actions">
        <Link className="btn outline" to="/cookies" onClick={close}>{t('Cookie details')}</Link>
        <button type="button" className="btn" onClick={close}>{t('OK')}</button>
      </div>
    </aside>
  );
}

export function Shell({ children, overlay = null }) {
  const [system] = useSystem();
  const t = useT();
  const { session, authError } = useAuth();
  const { self } = useAccount();
  const { unread, fresh } = useInbox();
  const location = useLocation();
  const bare = location.pathname === '/sign-in' || location.pathname === '/welcome';
  // A conversation fills the screen: no website footer under it.
  const chatting = /\/chats(\/|$)/.test(location.pathname);
  // One open conversation: on a phone it takes the whole screen, with the message box at the bottom.
  const inThread = /\/chats\/[^/]+/.test(location.pathname);
  const signedInId = session?.user?.id ?? null;
  useEffect(() => { recordAcceptance(signedInId); }, [signedInId]);
  const initial = (self?.name || session?.user?.email || 'A').trim().charAt(0).toUpperCase();
  return (
    <div className={`site${session ? ' signed-in' : ''}${bare ? ' bare' : ''}${chatting ? ' chatting' : ''}${inThread ? ' in-thread' : ''}`}>
      {overlay}
      <FirstVisit />
      <header className="top">
        <Link to={session ? '/today' : '/'} className="brand" aria-label={t('vibesettinz, home')}>
          <img className="owl" src={asset('brand/logo-symbol.png')} alt="" />
          <img className="wordmark" src={asset('brand/logo-wordmark.png')} alt="vibesettinz" />
        </Link>
        {session ? (
          <nav className="main-nav" aria-label={t('Main')}>
            <NavLink to="/today">{t('Today\'s vibe')}</NavLink>
            <NavLink to="/discover">{t('Vibe match')}</NavLink>
            <NavLink to="/chats" aria-label={unread ? t('Chats, {0} new messages', [unread]) : undefined}>{t('Chats')}<Badge count={unread} /></NavLink>
            <NavLink to="/charts">{t('My charts')}</NavLink>
            <NavLink to="/match"><Swap show={system === 'vedic' ? t('Kundli match') : t('Chart match')} other={system === 'vedic' ? t('Chart match') : t('Kundli match')} /></NavLink>
          </nav>
        ) : null}
        <div className="top-actions">
          {/* Signed in, the language is a setting on the profile page: it is chosen once, so it does not sit in the header. */}
          {session ? null : <LanguageSwitch compact />}
          {session && !bare ? (
            <NavLink to="/notifications" className="bell" aria-label={fresh ? t('Notifications, {0} new', [fresh]) : t('Notifications')}><Icon name="bell" size={22} /><Badge count={fresh} /></NavLink>
          ) : null}
          {session ? (
            <NavLink to="/profile" className="profile-chip" aria-label={t('Your profile')}>
              <span className="avatar" aria-hidden="true">{initial}</span>
              <span className="chip-name">{self?.name ?? t('Profile')}</span>
            </NavLink>
          ) : bare ? null : (
            <>
              {blogOn() ? <Link className="ghost blog-link" to="/blog">{t('Blog')}</Link> : null}
              <Link className="ghost" to="/sign-in">{t('Sign in')}</Link>
              <Link className="btn small" to="/sign-in" state={{ mode: 'sign-up' }}>{t('Get started')}</Link>
            </>
          )}
        </div>
      </header>
      {/* A new page starts fresh, but moving between conversations keeps the Chats page (and its list) in place. */}
      <main className="page" key={location.pathname.replace(/(\/chats)\/.*$/, '$1')}>
        {!session && new URLSearchParams(location.search).get('deleted') === '1' ? <p className="notice" role="status">{t('Your account and everything in it has been deleted.')}</p> : null}
        {authError && !session ? <p className="error" role="alert">{t('Sign-in did not complete: {0}. Try again from the sign-in page.', [authError])}</p> : null}
        {children}
      </main>
      {bare || chatting ? null : (
        <footer className="foot">
          <div>
            <span>{t('Readings and answers are for reflection and guidance, not predictions or professional advice.')}</span>
            <nav className="foot-links" aria-label={t('About and legal')}>
              <Link to="/kundli-matching">{t('Kundli matching')}</Link>
              <Link to="/birth-chart">{t('Birth chart')}</Link>
              <Link to="/vibe-score">{t('How the vibe score works')}</Link>
              <Link to="/compatibility">{t('Compatibility by sign')}</Link>
              <Link to="/horoscope">{t('Today\'s horoscope, by sign')}</Link>
              {blogOn() ? <Link to="/blog">{t('Blog')}</Link> : null}
              <Link to="/about">{t('About vibesettinz')}</Link>
              <Link to="/terms">{t('Terms')}</Link>
              <Link to="/privacy">{t('Privacy')}</Link>
              <Link to="/cookies">{t('Cookies')}</Link>
            </nav>
            <span className="foot-copy">© {new Date().getFullYear()} vibesettinz</span>
          </div>
        </footer>
      )}
      {session && !bare ? (
        <nav className="tabbar" aria-label={t('Main')}>
          {TABS.map(([to, label, icon]) => (
            <NavLink key={to} to={to} aria-label={to === '/chats' && unread ? t('Chats, {0} new messages', [unread]) : undefined}><span className="tab-icon"><Icon name={icon} />{to === '/chats' ? <Badge count={unread} /> : null}</span><span>{t(label)}</span></NavLink>
          ))}
        </nav>
      ) : null}
    </div>
  );
}

export function Providers({ children }) {
  const { session } = useAuth();
  const userId = session?.user?.id ?? null;
  return (
    <AccountProvider userId={userId}>
      <LanguageProvider userId={userId}><SystemProvider userId={userId}><InboxProvider userId={userId}>{children}</InboxProvider></SystemProvider></LanguageProvider>
    </AccountProvider>
  );
}

/** Its own component so it reads the chosen language, which is set up inside the app, not around it. */
export function NotFound() {
  const t = useT();
  return <><h1>{t('Page not found')}</h1><p><Link to="/">{t('Go to the home page')}</Link></p></>;
}
