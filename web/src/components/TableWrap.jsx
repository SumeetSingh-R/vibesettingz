'use client';
import { useEffect, useRef } from 'react';

// A table on a long page (guides, sign pairs, blog posts). Its text wraps. If the table still cannot fit the
// screen, which happens on a narrow phone in a language with long words, its rows are shown one under
// another, each value under its column's heading, so nobody has to slide a table sideways to read it.
// The rules are in styles.css under "Tables on the long pages".
export function TableWrap({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const wrap = ref.current;
    const table = wrap?.querySelector('table');
    if (!table || typeof ResizeObserver === 'undefined') return undefined;
    let width = -1;
    const fit = () => {
      wrap.classList.remove('stacked');
      const heads = [...table.querySelectorAll('thead th')].map((th) => th.textContent.trim());
      for (const row of table.querySelectorAll('tbody tr')) {
        [...row.children].forEach((cell, i) => {
          if (heads[i]) cell.dataset.label = heads[i]; else delete cell.dataset.label;
        });
      }
      // A short cell (a name, a number) stays on one line, so a column of them is never squeezed to a
      // letter's width. Japanese and Korean letters are twice as wide, so they count double.
      for (const cell of table.querySelectorAll('th, td')) {
        const text = cell.textContent.trim();
        let size = 0;
        for (const ch of text) size += ch.codePointAt(0) >= 0x2e80 ? 2 : 1;
        cell.toggleAttribute('data-short', size > 0 && size <= 8);
      }
      if (table.scrollWidth > wrap.clientWidth + 1) wrap.classList.add('stacked');
      width = wrap.clientWidth;
    };
    fit();
    // Fit again when the screen changes width (not height: stacking changes that itself) and when the words
    // change, as they do when the reader's language arrives.
    const sizes = new ResizeObserver(() => { if (wrap.clientWidth !== width) fit(); });
    sizes.observe(wrap);
    const words = new MutationObserver(fit);
    words.observe(table, { childList: true, characterData: true, subtree: true });
    return () => { sizes.disconnect(); words.disconnect(); };
  }, []);
  return <div className="table-wrap" ref={ref}>{children}</div>;
}
