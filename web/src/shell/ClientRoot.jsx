'use client';
import { useEffect } from 'react';
import { useHydrated } from '../lib/hydration.js';
import { AuthProvider, Providers, Shell } from './Shell.jsx';

/**
 * Everything that runs in the browser around a page: sign-in state, language, system, the header.
 *
 * A page first arrives as HTML written on the server for a visitor nobody knows yet. That HTML is
 * taken over as it is, and then the app is started again in place (the `key` below) with what this
 * device knows: who is signed in, their language, their system. See lib/hydration.js.
 */
export default function ClientRoot({ children, overlay = null }) {
  const hydrated = useHydrated();
  // The page is kept out of sight for returning visitors whose saved settings differ from the
  // server's defaults (see the script in app/layout.jsx); show it once their settings are in.
  useEffect(() => { if (hydrated) document.documentElement.classList.remove('boot'); }, [hydrated]);
  return (
    <AuthProvider key={hydrated ? 'live' : 'first'}>
      <Providers><Shell overlay={overlay}>{children}</Shell></Providers>
    </AuthProvider>
  );
}
