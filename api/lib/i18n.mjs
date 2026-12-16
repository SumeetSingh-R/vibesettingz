// Wiring shared by the functions that translate: the AI model, the store, and the interface catalogue.
import { createAi } from './ai.mjs';
import { createStore } from './store.mjs';
import { createTranslator } from './translate.mjs';

let made;
/** The translator for this server instance. */
export const translator = async () => (made ??= createTranslator({ ai: createAi(), store: await createStore() }));

// Every language's interface text is a file in i18n/seed, shipped with the site and complete, so the
// interface is never machine-translated while someone waits. (The model still translates text the
// engine writes fresh each day, such as the horoscope by sign.)
// Spelled out one by one so the bundler can see every file.
const seeds = {
  es: () => import('../../i18n/seed/es.mjs'),
  pt: () => import('../../i18n/seed/pt.mjs'),
  fr: () => import('../../i18n/seed/fr.mjs'),
  ru: () => import('../../i18n/seed/ru.mjs'),
  ja: () => import('../../i18n/seed/ja.mjs'),
  ko: () => import('../../i18n/seed/ko.mjs'),
  hi: () => import('../../i18n/seed/hi.mjs'),
  gu: () => import('../../i18n/seed/gu.mjs'),
  mr: () => import('../../i18n/seed/mr.mjs'),
  bn: () => import('../../i18n/seed/bn.mjs'),
  ta: () => import('../../i18n/seed/ta.mjs'),
  te: () => import('../../i18n/seed/te.mjs'),
  kn: () => import('../../i18n/seed/kn.mjs'),
  ml: () => import('../../i18n/seed/ml.mjs'),
  pa: () => import('../../i18n/seed/pa.mjs'),
};
let catalog;
/** The interface catalogue (every English string the web app shows) and the bundled translations for a language. */
export async function loadCatalog(lang) {
  catalog ??= (await import('../../i18n/catalog.mjs')).default;
  const seed = seeds[lang] ? (await seeds[lang]()).default : {};
  return { catalog, seed };
}
