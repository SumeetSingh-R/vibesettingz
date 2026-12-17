// The translated text of the long pages (guides, sign pairs, blog posts) is kept apart from the
// interface's, one small file per page and language, so a page only loads its own.
// In those files a line is found by a short key made from its English text, not by the text itself:
// with paragraphs as keys every file would carry the whole page in English as well.
// If the English changes, its key changes, the old translation is no longer found, and the line reads in
// English until it is translated again (web/test/content.test.mjs lists any such line).

/** A short key for a line of English text (FNV-1a, 32 bits, in base 36). */
export function contentKey(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

/** Lines with no letters in them (a number, a symbol) are the same in every language. */
export const needsWords = (text) => typeof text === 'string' && /\p{L}/u.test(text);
