import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { firstPass } from './hydration.js';
import { supabase } from './supabase.js';
import { LANGUAGES, languageInfo, languageOf, openingLanguage, DEFAULT_LANGUAGE, isEnglishBased } from '../../../config/languages.mjs';
import { inIndia } from './region.js';
export { LANGUAGES };
import hinglish from '../../../i18n/seed/hg.mjs';
import { CATALOG_VERSION } from '../../../i18n/version.mjs';
import { setLocale } from './format.js';
import { DICTIONARIES } from './dictionaries.js';

// The language the whole app is read in: the interface, the readings and the answers.
// English text is the key. `t('Save')` gives the same words in the chosen language, or English
// while a translation is still on its way.
// The pages are sent in English. A new visitor then reads in their browser's language, or in Hinglish
// if they are in India and would otherwise get English (openingLanguage in config/languages.mjs).
// Hinglish ships with the app: its lines are in i18n/seed/hg.mjs and anything not written there reads
// in English, so it never waits for the server.
const fill = (text, vars) => (vars ? text.replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m)) : text);
const BUNDLED = { hg: hinglish };
/** Dates and numbers: a language's own locale; for English, the reader's own English (US, UK, India…) when the browser says. */
function localeFor(language) {
  const { locale } = languageInfo(language);
  const own = typeof navigator !== 'undefined' && !firstPass() ? navigator.language : '';
  return language === 'en' && /^en\b/i.test(own ?? '') ? own : locale;
}
/** True when a language's words have to be fetched: not English, and not shipped with the app. */
const needsServer = (language) => !isEnglishBased(language);
const LanguageContext = createContext({ language: 'en', setLanguage: () => {}, t: fill, ready: true });

/** [language, setLanguage] */
export const useLanguage = () => { const c = useContext(LanguageContext); return [c.language, c.setLanguage]; };
/** t(text, vars): the text in the chosen language. `vars` fills {name} or {0} placeholders. */
export const useT = () => useContext(LanguageContext).t;
export { msg } from './msg.js';

/** The language this browser is set to read in, if it is one of ours: what a new visitor gets without asking. */
function browserLanguage() {
  if (typeof navigator === 'undefined') return DEFAULT_LANGUAGE;
  return openingLanguage(navigator.languages?.length ? navigator.languages : [navigator.language], inIndia());
}
// The order of say: the language chosen on the account, then the one chosen on this device, then the
// browser's own language. Only a choice is ever saved, so until someone chooses, the app follows their browser.
function stored() {
  if (firstPass()) return DEFAULT_LANGUAGE;
  try { const saved = localStorage.getItem('reading.language'); return saved ? languageOf(saved) : browserLanguage(); } catch { return browserLanguage(); }
}
/** How long after it is made an account still counts as new (see LanguageProvider). */
const NEW_ACCOUNT_MS = 15 * 60 * 1000;
const dictKey = (language) => `ab.i18n.${language}`;
function storedDict(language) {
  if (firstPass()) return null;
  try {
    const d = JSON.parse(localStorage.getItem(dictKey(language)));
    return d?.v === CATALOG_VERSION ? d : null;
  } catch { return null; }
}

/** Load the font that carries a language's script, once. */
function useScriptFont(language) {
  useEffect(() => {
    const { font } = languageInfo(language);
    document.documentElement.lang = isEnglishBased(language) ? localeFor(language) : language;
    document.documentElement.style.setProperty('--font-script', font ? `'${font}'` : "'Mukta'");
    if (!font) return;
    const id = `font-${font.replace(/\s+/g, '-')}`;
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${font.replace(/\s+/g, '+')}:wght@400;500;700&display=swap`;
    document.head.appendChild(link);
  }, [language]);
}

export function LanguageProvider({ userId, children }) {
  const [language, setState] = useState(stored);
  const [dict, setDict] = useState(() => (needsServer(language) ? storedDict(language) : null));
  const tries = useRef(0);
  const latest = useRef(language);
  latest.current = language;
  useScriptFont(language);
  setLocale(localeFor(language));

  // The clickable prototype can change where the visitor is; the opening language follows. Nothing on the live site sends this.
  useEffect(() => {
    const again = () => setState(stored());
    window.addEventListener('astro:region', again);
    return () => window.removeEventListener('astro:region', again);
  }, []);

  // Signed in, the choice lives with the account so it is the same on every device.
  useEffect(() => {
    if (!userId) return;
    let live = true;
    supabase.from('profiles').select('language, created_at').eq('id', userId).maybeSingle().then(({ data }) => {
      if (!live || !data?.language) return;
      // Every account starts as English. One made in the last few minutes has not had a language chosen
      // for it yet, so it takes the language its owner is reading in right now instead of pulling them
      // back to English the moment they join.
      const reading = latest.current;
      const justMade = data.created_at && Date.now() - Date.parse(data.created_at) < NEW_ACCOUNT_MS;
      if (justMade && data.language === DEFAULT_LANGUAGE && reading !== DEFAULT_LANGUAGE) {
        supabase.from('profiles').update({ language: reading }).eq('id', userId).then(() => {});
        return;
      }
      setState(languageOf(data.language));
      try { localStorage.setItem('reading.language', data.language); } catch { /* storage unavailable */ }
    });
    return () => { live = false; };
  }, [userId]);

  // The words for the chosen language. They ship with the site, one file per language (see
  // dictionaries.js), so a switch shows at once. A copy is kept on this device so the next visit
  // starts in the right language without waiting even for that file.
  useEffect(() => {
    if (!needsServer(language)) { setDict(null); return undefined; }
    const have = storedDict(language);
    setDict(have);
    if (have?.complete) return undefined;
    let live = true;
    let timer;
    tries.current = 0;
    const keep = (next) => {
      setDict(next);
      try { localStorage.setItem(dictKey(language), JSON.stringify(next)); } catch { /* storage unavailable */ }
    };
    const load = async () => {
      try {
        if (DICTIONARIES[language]) {
          const strings = (await DICTIONARIES[language]()).default;
          if (live) keep({ v: CATALOG_VERSION, complete: true, strings });
          return;
        }
        // A language with no file of its own (none today) is asked of the server, which may send it in parts.
        const res = await fetch(`/api/i18n?lang=${language}&v=${CATALOG_VERSION}`);
        if (!res.ok) throw new Error(String(res.status));
        const data = await res.json();
        if (!live) return;
        keep({ v: CATALOG_VERSION, complete: data.complete, strings: data.strings });
        if (data.complete) return;
      } catch { /* try again below */ }
      tries.current += 1;
      if (live && tries.current < 8) timer = setTimeout(load, DICTIONARIES[language] ? 3000 : 12000);
    };
    load();
    return () => { live = false; clearTimeout(timer); };
  }, [language]);

  const setLanguage = useCallback((value) => {
    const next = languageOf(value);
    setState(next);
    try { localStorage.setItem('reading.language', next); } catch { /* storage unavailable */ }
    if (userId) supabase.from('profiles').update({ language: next }).eq('id', userId).then(() => {});
  }, [userId]);

  const value = useMemo(() => {
    const strings = needsServer(language) ? dict?.strings ?? null : BUNDLED[language] ?? null;
    const t = (text, vars) => (typeof text === 'string' ? fill(strings?.[text] ?? text, vars) : text);
    return { language, setLanguage, t, ready: !needsServer(language) || Boolean(dict) };
  }, [language, dict, setLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
