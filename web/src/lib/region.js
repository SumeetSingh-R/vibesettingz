import { isIndiaTimeZone } from '../../../config/languages.mjs';

// Where a visitor is, as far as the site needs to know: in India or not. It decides which astrology
// is shown first (Vedic in India) and which voice a new visitor reads in (Hinglish in India).
// The place is read from the device's time zone, so nothing is asked and no location is looked up.

/** True when this device is set to India's time zone. Only meaningful in the browser. */
export function inIndia() {
  const said = globalThis.ASTRO_BOOK_SITE?.region; // the clickable prototype can stand in a region
  if (said) return said === 'india';
  try { return isIndiaTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch { return false; }
}
