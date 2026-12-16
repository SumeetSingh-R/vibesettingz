import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { firstPass } from './hydration.js';
import { supabase } from './supabase.js';
import { useT } from './language.jsx';
import { Segmented } from '../components/controls.jsx';

// Which astrology the app shows first: 'western' or 'vedic'. Both are always there; this only decides
// the order. Until a person chooses, it follows where they are: Vedic in India, Western everywhere else.
// The place is read from the device's time zone, so nothing is asked and no location is looked up.
// A choice is kept on the device and, when signed in, with the account.
const KEY = 'astro.system';
const valid = (v) => (v === 'western' || v === 'vedic' ? v : null);

/** The system most people use where this device is. */
export function regionSystem() {
  const said = globalThis.ASTRO_BOOK_SITE?.region; // the clickable prototype can stand in a region
  if (said) return said === 'india' ? 'vedic' : 'western';
  if (firstPass()) return 'western';
  try { return /^Asia\/(Kolkata|Calcutta)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone) ? 'vedic' : 'western'; } catch { return 'western'; }
}
function stored() { if (firstPass()) return null; try { return valid(localStorage.getItem(KEY)); } catch { return null; } }

const SystemContext = createContext({ system: 'western', first: 'western', chosen: false, setSystem: () => {} });
/** [system, setSystem] */
export const useSystem = () => { const c = useContext(SystemContext); return [c.system, c.setSystem]; };
/**
 * The two systems in the order every switch shows them. The order never changes when the switch is
 * used: the names stay where they are and only the highlight moves. Which one comes first follows
 * where the visitor is (Vedic in India, Western elsewhere), not what they picked.
 */
export const useSystemOrder = () => (useContext(SystemContext).first === 'vedic' ? ['vedic', 'western'] : ['western', 'vedic']);

export function SystemProvider({ userId, children }) {
  const [chosen, setChosen] = useState(stored);
  const [region, setRegion] = useState(regionSystem);

  // Signed in, the choice lives with the account so it is the same on every device.
  useEffect(() => {
    if (!userId) return undefined;
    let live = true;
    supabase.from('profiles').select('system').eq('id', userId).maybeSingle().then(({ data }) => {
      if (!live || !valid(data?.system)) return;
      setChosen(data.system);
      try { localStorage.setItem(KEY, data.system); } catch { /* storage unavailable */ }
    });
    return () => { live = false; };
  }, [userId]);

  // The prototype's "visitor from" switch: start again from the region's default.
  useEffect(() => {
    const again = () => { setRegion(regionSystem()); setChosen(stored()); };
    window.addEventListener('astro:region', again);
    return () => window.removeEventListener('astro:region', again);
  }, []);

  const setSystem = useCallback((value) => {
    const next = valid(value);
    if (!next) return;
    setChosen(next);
    try { localStorage.setItem(KEY, next); } catch { /* storage unavailable */ }
    if (userId) supabase.from('profiles').update({ system: next }).eq('id', userId).then(() => {});
  }, [userId]);

  const value = useMemo(() => ({ system: chosen ?? region, first: region, chosen: Boolean(chosen), setSystem }), [chosen, region, setSystem]);
  return <SystemContext.Provider value={value}>{children}</SystemContext.Provider>;
}

/** The two-way switch. Changing it anywhere changes it everywhere. */
export function SystemSwitch({ className = '' }) {
  const t = useT();
  const [system, setSystem] = useSystem();
  const names = { western: t('Western'), vedic: t('Vedic') };
  return <Segmented className={className} label={t('Astrology system')} options={useSystemOrder().map((key) => [key, names[key]])} value={system} onChange={setSystem} />;
}
