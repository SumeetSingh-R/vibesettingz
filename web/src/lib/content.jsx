'use client';
import { useEffect, useState } from 'react';
import { Link } from './router.jsx';
import { useLanguage, useT } from './language.jsx';
import { isEnglishBased } from '../../../config/languages.mjs';
import { contentKey } from './contentKey.mjs';
import { LANGUAGES_WITH_CONTENT, LACKING } from './contentHave.js';

// The long pages in the reader's language: the guides, the sign pairs, the blog and its drawings.
// Their translations are not part of the interface's dictionary. Each page has its own small file per
// language (i18n/content/<language>/<unit>.mjs), fetched only when someone reads that page in that
// language, so the 25,000 words of the blog cost nothing on any other screen.
//
//   const c = useContent('pages');
//   <h2>{c('What you need')}</h2>
//   <p><Rich text={c('See [how the score works](/vibe-score).')} /></p>
//
// The pages are sent in English and change over once the file has arrived, the same as the interface.
// A line that is not in the page's own file is looked up in the interface's dictionary (sign and planet
// names, button labels), and failing that reads in English. scripts/content-units.mjs finds the lines by
// reading the source for c('…') and cm('…'), so a line only has to be written once, in the page itself.

const fill = (text, vars) => (vars ? text.replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m)) : text);
const files = new Map(); // 'hi/pages' -> the file's lines, or the promise of them
/** True when `unit` has a translation in `language`. */
const has = (language, unit) => LANGUAGES_WITH_CONTENT.includes(language) && !LACKING[language]?.includes(unit);
// The list of where every file is. It is long, so it is fetched only when a translation is wanted.
const whereFilesAre = () => import('./contentFiles.js');

function fetchFile(language, unit) {
  const id = `${language}/${unit}`;
  if (!files.has(id)) {
    files.set(id, whereFilesAre().then(({ CONTENT }) => CONTENT[language][unit]()).then((m) => { files.set(id, m.default); return m.default; }, () => { files.delete(id); return null; }));
  }
  return files.get(id);
}

/** True when this page has a translation in the language being read (English always does). */
export function useHasContent(unit) {
  const [language] = useLanguage();
  return isEnglishBased(language) || has(language, unit);
}

/** c(text, vars): a line of the page `unit` in the reader's language. `vars` fills {0} or {name}. */
export function useContent(unit) {
  const [language] = useLanguage();
  const t = useT();
  const wanted = !isEnglishBased(language) && has(language, unit);
  const id = `${language}/${unit}`;
  const [, redraw] = useState(0);
  useEffect(() => {
    if (!wanted) return undefined;
    const have = fetchFile(language, unit);
    if (typeof have?.then !== 'function') return undefined;
    let live = true;
    have.then(() => { if (live) redraw((n) => n + 1); });
    return () => { live = false; };
  }, [id, wanted]); // eslint-disable-line react-hooks/exhaustive-deps
  const lines = wanted ? files.get(id) : null;
  if (!lines || typeof lines.then === 'function') return t;
  return (text, vars) => { const own = lines[contentKey(text)]; return own ? fill(own, vars) : t(text, vars); };
}

/** Marks a line kept outside a component (a list, a table) so it is found for translation. Show it with c(). */
export const cm = (text) => text;

/**
 * A line's words, with **bold** and [links](/path). `postLink` turns the target of a link to another
 * blog post (post:4) into its address, or null while that post is not out, when the words stay plain.
 */
export function Rich({ text, postLink = null }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    const [, words, target] = link;
    if (/^https?:/.test(target)) return <a key={i} href={target} target="_blank" rel="noreferrer">{words}</a>;
    if (!target.startsWith('post:')) return <Link key={i} to={target}>{words}</Link>;
    const to = postLink ? postLink(Number(target.slice(5))) : null;
    return to ? <Link key={i} to={to}>{words}</Link> : words;
  });
}
