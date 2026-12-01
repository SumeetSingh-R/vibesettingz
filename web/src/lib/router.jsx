'use client';
// Moving between pages. Screens import these names from here, not from a routing library, so the same
// screens run under Next.js (this file) and in the clickable prototype (router.vite.jsx, which the
// prototype's build swaps in). The names and behaviour follow React Router, which the screens were
// first written against.
import { useCallback, useEffect, useState } from 'react';
import NextLink from 'next/link';
import { useRouter, usePathname, useParams as useNextParams } from 'next/navigation';

// A little state can travel with a move to another page ("where to go after signing in").
// It is kept for the page it was sent to and survives a reload of that page in the same tab.
const KEY = 'nav.state';
let handoff = null;
function forget() {
  handoff = null;
  try { sessionStorage.removeItem(KEY); } catch { /* nothing was kept */ }
}
function send(to, state) {
  // A move that carries nothing also clears what an earlier move left behind, so it is never read twice.
  if (state === undefined || state === null) { forget(); return; }
  handoff = { path: String(to).split(/[?#]/)[0], state };
  try { sessionStorage.setItem(KEY, JSON.stringify(handoff)); } catch { /* kept in memory only */ }
}
function received(pathname) {
  if (typeof window === 'undefined') return null;
  if (!handoff) { try { handoff = JSON.parse(sessionStorage.getItem(KEY)); } catch { handoff = null; } }
  return handoff && handoff.path === pathname ? handoff.state : null;
}

export function Link({ to, state, replace = false, onClick, ...rest }) {
  return <NextLink href={to} replace={replace} onClick={(e) => { send(to, state); onClick?.(e); }} {...rest} />;
}

/** A link that marks itself when the visitor is on that page or below it. */
export function NavLink({ to, className, end = false, ...rest }) {
  const pathname = usePathname();
  const active = pathname === to || (!end && pathname.startsWith(`${to}/`));
  return <Link to={to} className={[className, active ? 'active' : null].filter(Boolean).join(' ') || undefined} aria-current={active ? 'page' : undefined} {...rest} />;
}

/** `navigate('/path')`, `navigate('/path', { replace: true, state })`, or `navigate(-1)` to go back. */
export function useNavigate() {
  const router = useRouter();
  return useCallback((to, options = {}) => {
    if (typeof to === 'number') { if (to === -1) router.back(); else window.history.go(to); return; }
    send(to, options.state);
    if (options.replace) router.replace(to); else router.push(to);
  }, [router]);
}

/** Sends the visitor somewhere else as soon as it is shown. */
export function Navigate({ to, state, replace = false }) {
  const navigate = useNavigate();
  useEffect(() => { navigate(to, { replace, state }); }, [navigate, to, replace, state]);
  return null;
}

/** The parts of the address that stand for something ("/people/:id"), as plain text. */
export function useParams() {
  const params = useNextParams() ?? {};
  return Object.fromEntries(Object.entries(params).map(([key, value]) => [key, Array.isArray(value) ? value.join('/') : value]));
}

export function useLocation() {
  const pathname = usePathname();
  // The query string is read in the browser after the page is up, so pages can still be built ahead of time.
  const [search, setSearch] = useState('');
  useEffect(() => {
    setSearch(window.location.search);
    // State sent to one page is dropped once the visitor is on a different one.
    if (handoff && handoff.path !== pathname) forget();
  }, [pathname]);
  return { pathname, search, state: received(pathname) };
}
