// Acceptance of the Terms and Privacy Policy, and what this device remembers.
// vibesettinz uses no advertising, analytics or tracking, so there is no consent to collect for cookies:
// a first-time visitor gets one notice saying what is kept and that using the app means accepting the
// terms. When someone signs in, the version they accepted is noted on their account.
import { supabase } from './supabase.js';
import { LEGAL } from '../../../config/legal.mjs';

const SEEN = 'legal.seen';

export function noticeSeen() { try { return localStorage.getItem(SEEN) === LEGAL.version; } catch { return true; } }
export function markNoticeSeen() { try { localStorage.setItem(SEEN, LEGAL.version); } catch { /* storage unavailable: the notice shows again next visit */ } }

/** Note on the account which version of the terms the person is using the app under. */
export function recordAcceptance(userId) {
  if (!userId) return;
  supabase.from('profiles').update({ terms_version: LEGAL.version, terms_accepted_at: new Date().toISOString() })
    .eq('id', userId).or(`terms_version.is.null,terms_version.neq.${LEGAL.version}`).then(() => {});
}

/** Remove everything this site keeps on this device, including the sign-in. The account itself is untouched. */
export function clearDevice() {
  supabase.auth.signOut({ scope: 'local' }).catch(() => {}).finally(() => {
    try { localStorage.clear(); sessionStorage.clear(); } catch { /* nothing was stored */ }
    if (typeof navigator !== 'undefined' && navigator.serviceWorker?.getRegistrations) {
      navigator.serviceWorker.getRegistrations().then((all) => all.forEach((r) => r.unregister())).catch(() => {});
    }
  });
}
