// Pages arrive from the server as ready-made HTML, written for a visitor nobody knows yet: English,
// Western-first, signed out, nothing remembered. The browser's first pass over that HTML has to
// produce exactly the same thing, so anything read from the device (the chosen language, the chosen
// system, remembered data) waits until that pass is over. The app is then started again in place with
// the visitor's own settings (see ClientRoot).
//
// Where no server wrote the page (the clickable prototype), there is no first pass to match and the
// device is read straight away.
import { useSyncExternalStore } from 'react';

let first = true;
const never = () => () => {};

/** True on the server, and in the browser until the server's HTML has been taken over. */
export const firstPass = () => typeof window === 'undefined' || first;

/**
 * No server wrote this page, so there is no first pass to match: read the device from the start.
 * The clickable prototype calls this before it draws anything. Without it nothing remembered is ever
 * shown there, and a page whose answer is already remembered waits on its loading state for good.
 */
export function drawnInBrowser() { first = false; }

/** False while the server's HTML is being taken over, true from then on. */
export function useHydrated() {
  const hydrated = useSyncExternalStore(never, () => true, () => false);
  if (hydrated) first = false;
  return hydrated;
}
