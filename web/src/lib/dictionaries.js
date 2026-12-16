// Every language's interface text ships with the site, one file per language, loaded only when that
// language is chosen. Nothing is translated while a visitor waits and no request is made to the server:
// switching language is as quick as loading one small file, and it costs nothing per visitor.
// Each file is checked to cover the whole catalogue (see api/test/i18n.test.mjs).
export const DICTIONARIES = {
  es: () => import('../../../i18n/seed/es.mjs'),
  pt: () => import('../../../i18n/seed/pt.mjs'),
  fr: () => import('../../../i18n/seed/fr.mjs'),
  ru: () => import('../../../i18n/seed/ru.mjs'),
  ja: () => import('../../../i18n/seed/ja.mjs'),
  ko: () => import('../../../i18n/seed/ko.mjs'),
  hi: () => import('../../../i18n/seed/hi.mjs'),
  gu: () => import('../../../i18n/seed/gu.mjs'),
  mr: () => import('../../../i18n/seed/mr.mjs'),
  bn: () => import('../../../i18n/seed/bn.mjs'),
  ta: () => import('../../../i18n/seed/ta.mjs'),
  te: () => import('../../../i18n/seed/te.mjs'),
  kn: () => import('../../../i18n/seed/kn.mjs'),
  ml: () => import('../../../i18n/seed/ml.mjs'),
  pa: () => import('../../../i18n/seed/pa.mjs'),
};
