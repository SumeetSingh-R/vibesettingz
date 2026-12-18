import { Link } from '../../lib/router.jsx';
import { ALL_SIGNS } from '../../lib/signFacts.mjs';
import { ashtakoot, matchSigns, signGap, VEDIC_BANDS, MANGLIK_HOUSES, SIGN_FIT } from '../../../../engine/src/match.mjs';
import { NAKSHATRAS, RASHIS, DASHA_ORDER, DASHA_YEARS, DASHA_TOTAL_YEARS } from '../../../../engine/src/constants.mjs';
import { GANA, GANA_OF_NAKSHATRA, NADI, NADI_OF_NAKSHATRA } from '../../../../engine/src/matchTables.mjs';
import { pairBySlug } from '../../lib/pairs.mjs';
import { cm } from '../../lib/content.jsx';
import { SIGN_GLYPHS, PLANET_GLYPHS } from '../../lib/format.js';

// The diagrams, tables and cards the blog posts use.
// Every one is drawn here in the site's own colours: no photos, no pictures of people.
// Words in a diagram are live text, not part of a picture, so they are translated like the rest of the
// post: every drawing is handed `c`, which gives a line in the reader's language (the "drawings" file of
// each language; see lib/content.jsx). Each diagram stays readable on a 360px screen, and numbers come
// from the engine wherever the engine has them.

const SHORT = ALL_SIGNS.map((s) => s.name.slice(0, 3));
// Short labels for narrow places. A name written in Latin letters is cut to three letters ("Ari");
// in any other script three letters cut a word badly, so the sign's or planet's own symbol is used.
const LATIN = /^[A-Za-z\u00C0-\u024F]/;
const brief = (word, symbol) => (LATIN.test(word) ? word.slice(0, 3) : `${symbol}\uFE0E`);
const shortSign = (c, i) => brief(c(ALL_SIGNS[i].name), SIGN_GLYPHS[i].replace('\uFE0E', ''));
const shortPlanet = (c, name) => brief(c(name), PLANET_GLYPHS[name] ?? name.slice(0, 3));
/** One mark per word for a small key: its first letter, or 1, 2, 3 when two words begin alike. */
const marksFor = (words) => { const first = words.map((w) => [...w][0]); return new Set(first).size === words.length && first.every((ch) => /\p{L}/u.test(ch)) ? first : words.map((_, i) => String(i + 1)); };
/** A point on a circle. Angles are in degrees, counted anticlockwise from the right, as on a chart. */
const at = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];
const Figure = ({ caption, children, className = '' }) => <figure className={`blog-figure ${className}`}>{children}<figcaption>{caption}</figcaption></figure>;

// ---------- post 1: the big three ----------
function Rings({ c }) {
  return (
    <Figure caption={c('The big three as layers: the rising sign on the outside, the Sun as the engine, the Moon closest in.')}>
      <div className="blog-split">
        <svg viewBox="0 0 320 320" role="img" aria-label={c('Three nested rings labelled rising, Sun and Moon, from the outside in.')}>
          <circle cx="160" cy="160" r="150" fill="#f3eafb" stroke="#8e6ce6" strokeWidth="2" />
          <circle cx="160" cy="160" r="100" fill="#fbe3d6" stroke="#e79c7c" strokeWidth="2" />
          <circle cx="160" cy="160" r="50" fill="#ffffff" stroke="#6a48c6" strokeWidth="2" />
          <text x="160" y="34" textAnchor="middle" className="svg-label">{c('Rising')}</text>
          <text x="160" y="84" textAnchor="middle" className="svg-label">{c('Sun')}</text>
          <text x="160" y="165" textAnchor="middle" className="svg-label">{c('Moon')}</text>
        </svg>
        <ul className="blog-key">
          <li><strong>{c('Rising')}</strong><span>{c('How you come across at first')}</span></li>
          <li><strong>{c('Sun')}</strong><span>{c('What drives you at your core')}</span></li>
          <li><strong>{c('Moon')}</strong><span>{c('What you need to feel settled')}</span></li>
        </ul>
      </div>
    </Figure>
  );
}
function Speeds({ c }) {
  // Worked out with the site's engine: 12 rising-sign changes in a day; 160 Moon sign changes and 12 Sun sign changes in 2026.
  const rows = [[c('Rising sign'), c('about 2 hours'), c('needs your birth time')], [c('Moon sign'), c('about 2¼ days'), c('usually known from the date')], [c('Sun sign'), c('about 30 days'), c('known from the date')]];
  return (
    <Figure caption={c('How long each of the three stays in one sign. The faster it moves, the more exact your birth details need to be.')}>
      <ul className="blog-strip">{rows.map(([name, speed, note]) => <li key={name} className="card"><strong>{name}</strong><span className="big">{speed}</span><span className="hint">{note}</span></li>)}</ul>
    </Figure>
  );
}
const KEYWORDS = [
  cm('direct, quick, competitive'), cm('steady, sensual, stubborn'), cm('curious, talkative, restless'), cm('protective, feeling, home-loving'), cm('warm, proud, generous'), cm('careful, practical, helpful'),
  cm('fair, sociable, peace-seeking'), cm('intense, private, loyal'), cm('frank, restless, optimistic'), cm('disciplined, patient, ambitious'), cm('independent, inventive, detached'), cm('gentle, imaginative, sensitive'),
];
function SignTable({ c }) {
  return (
    <div className="table-wrap">
      <table>
        <caption>{c('The twelve signs, with their element and three keywords. Each name opens that sign\'s horoscope for today.')}</caption>
        <thead><tr><th scope="col">{c('Sign')}</th><th scope="col">{c('Element')}</th><th scope="col">{c('Three keywords')}</th></tr></thead>
        <tbody>{ALL_SIGNS.map((s, i) => <tr key={s.name}><th scope="row"><Link to={`/horoscope/${s.slug}`}>{c(s.name)}</Link></th><td>{c(s.element)}</td><td>{c(KEYWORDS[i])}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

// ---------- post 2: the 36 gunas ----------
// The names and points are the engine's own: any two Moon positions give the same eight rows.
const KOOTAS = ashtakoot(10, 200).kootas.map((k) => ({ name: k.name, max: k.max }));
const KOOTA_MEANS = {
  Varna: cm('Outlook and way of working'), Vashya: cm('The pull between the two, and who leads'), Tara: cm('How the two birth stars sit with each other'), Yoni: cm('Physical and instinctive ease'),
  'Graha Maitri': cm('Whether the two think alike'), Gana: cm('Temperament: Deva, Manushya or Rakshasa'), Bhakoot: cm('How many signs apart the Moon signs are'), Nadi: cm('Which of three nadis each birth star is in'),
};
const KOOTA_FROM = { Varna: cm('Moon sign'), Vashya: cm('Moon sign'), Tara: cm('Birth star'), Yoni: cm('Birth star'), 'Graha Maitri': cm('Moon sign'), Gana: cm('Birth star'), Bhakoot: cm('Moon sign'), Nadi: cm('Birth star') };
function KootaBar({ c }) {
  const total = KOOTAS.reduce((sum, k) => sum + k.max, 0);
  return (
    <Figure caption={c('Eight tests, worth 1 to 8 points each: {0} = {1}.', [KOOTAS.map((k) => `${c(k.name)} ${k.max}`).join(' + '), total])}>
      <ol className="koota-bar" aria-label={c('The eight kootas and their points, adding up to {0}', [total])}>
        {KOOTAS.map((k, i) => <li key={k.name} style={{ flexGrow: k.max }} className={i % 2 ? 'alt' : undefined}><strong>{k.max}</strong><span>{c(k.name)}</span></li>)}
      </ol>
    </Figure>
  );
}
function KootaTable({ c }) {
  return (
    <div className="table-wrap">
      <table>
        <caption>{c('The eight kootas of guna milan.')}</caption>
        <thead><tr><th scope="col">{c('Koota')}</th><th scope="col">{c('Points')}</th><th scope="col">{c('Read from')}</th><th scope="col">{c('What it looks at')}</th></tr></thead>
        <tbody>
          {KOOTAS.map((k) => <tr key={k.name}><th scope="row">{c(k.name)}</th><td>{k.max}</td><td>{c(KOOTA_FROM[k.name])}</td><td>{c(KOOTA_MEANS[k.name])}</td></tr>)}
          <tr><th scope="row">{c('Total')}</th><td>{KOOTAS.reduce((sum, k) => sum + k.max, 0)}</td><td /><td /></tr>
        </tbody>
      </table>
    </div>
  );
}
function BandScale({ c }) {
  // Lowest band first, each as wide as the points it covers.
  const bands = [...VEDIC_BANDS].reverse().map(([from, words], i, all) => ({ from, to: (all[i + 1]?.[0] ?? 37) - 1, words }));
  return (
    <Figure caption={c('The bands most often quoted for a score out of 36. They are convention, and families differ.')}>
      <ol className="band-scale">
        {bands.map((b, i) => <li key={b.from} style={{ flexGrow: b.to - b.from + 1 }} className={`band-${i}`}><strong>{b.from === 0 ? c('Below {0}', [b.to + 1]) : c('{0} to {1}', [b.from, b.to])}</strong><span>{b.from === 0 ? c('Under the traditional minimum') : c(b.words)}</span></li>)}
      </ol>
    </Figure>
  );
}

// ---------- post 3: two zodiacs ----------
const AYANAMSA = 24.2; // Lahiri, worked out with the site's engine for December 2026
function TwoZodiacs({ c }) {
  const mid = 170;
  const sun = 40; // 10 degrees of Taurus in the Western zodiac; 40 - 24.2 = 15.8, which is Aries in the Vedic one
  const ring = (r1, r2, offset, fill, stroke) => (
    <g>
      <circle cx={mid} cy={mid} r={r2} fill={fill} stroke={stroke} strokeWidth="1.5" />
      <circle cx={mid} cy={mid} r={r1} fill="#ffffff" stroke={stroke} strokeWidth="1.5" />
      {SHORT.map((name, i) => {
        const label = shortSign(c, i);
        const [x1, y1] = at(mid, mid, r1, i * 30 + offset);
        const [x2, y2] = at(mid, mid, r2, i * 30 + offset);
        const [tx, ty] = at(mid, mid, (r1 + r2) / 2, i * 30 + 15 + offset);
        return <g key={name}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth="1" /><text x={tx} y={ty + 4} textAnchor="middle" className={label.length > 2 ? 'svg-small' : 'svg-small glyph'}>{label}</text></g>;
      })}
    </g>
  );
  const [sx, sy] = at(mid, mid, 162, sun);
  const [ex, ey] = at(mid, mid, 62, sun);
  return (
    <Figure caption={c('The outer ring is the Western zodiac and the inner ring is the Vedic one, turned by {0} degrees. The line is one Sun position: Taurus on the outer ring, Aries on the inner.', [AYANAMSA])}>
      <div className="blog-split">
        <svg viewBox="0 0 340 340" role="img" aria-label={c('Two zodiac rings, one turned about 24 degrees against the other, with a line showing one Sun position landing in Taurus on the outer ring and Aries on the inner ring.')}>
          {ring(128, 164, 0, '#f3eafb', '#8e6ce6')}
          {ring(86, 122, AYANAMSA, '#fbe3d6', '#e79c7c')}
          <line x1={ex} y1={ey} x2={sx} y2={sy} stroke="#2a1f3d" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx={sx} cy={sy} r="7" fill="#6a48c6" />
          <text x={mid} y={mid - 4} textAnchor="middle" className="svg-small">{c('one sky')}</text>
          <text x={mid} y={mid + 12} textAnchor="middle" className="svg-small">{c('two zodiacs')}</text>
        </svg>
        <ul className="blog-key">
          <li><strong>{c('Outer ring: Western')}</strong><span>{c('Tropical zodiac, tied to the seasons')}</span></li>
          <li><strong>{c('Inner ring: Vedic')}</strong><span>{c('Sidereal zodiac, tied to the stars')}</span></li>
          <li><strong>{c('The gap: {0} degrees', [AYANAMSA])}</strong><span>{c('Lahiri ayanamsa, December 2026')}</span></li>
        </ul>
      </div>
    </Figure>
  );
}
function SystemsTable({ c }) {
  const rows = [
    [c('Zodiac'), c('Tropical'), c('Sidereal (Lahiri ayanamsa)')],
    [c('Starting point'), c('The March equinox'), c('The fixed stars')],
    [c('Read first'), c('Sun sign, then Moon and rising'), c('Moon sign (rashi), rising sign (lagna), nakshatra')],
    [c('Bodies used'), c('Sun, Moon and planets out to Pluto'), c('Sun, Moon, five visible planets, Rahu and Ketu')],
    [c('Houses on vibesettinz'), c('Placidus'), c('Whole-sign, from the lagna')],
    [c('Timing'), c('Where the planets are now, against your chart'), c('Dasha periods, and where the planets are now')],
    [c('Matching couples'), c('Synastry: angles between two charts'), c('Guna milan: 36 points from two Moons')],
  ];
  return (
    <div className="table-wrap">
      <table>
        <caption>{c('Western and Vedic astrology side by side, as vibesettinz draws them.')}</caption>
        <thead><tr><th scope="col" /><th scope="col">{c('Western')}</th><th scope="col">{c('Vedic')}</th></tr></thead>
        <tbody>{rows.map(([name, w, v]) => <tr key={name}><th scope="row">{name}</th><td>{w}</td><td>{v}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

// ---------- post 4: synastry ----------
// Three contacts between two invented charts: [name on the outer chart, its degree, name on the inner chart, its degree, aspect].
const CONTACTS = [
  ['Sun', 20, 'Moon', 140, 'Trine', cm('harmonious')],
  ['Venus', 200, 'Mars', 204, 'Conjunction', cm('blending')],
  ['Moon', 300, 'Saturn', 30, 'Square', cm('challenging')],
];
const NATURE_COLOUR = { harmonious: '#2e7d5b', blending: '#6a48c6', challenging: '#b4532a' };
function BiWheel({ c }) {
  const mid = 170;
  return (
    <Figure caption={c('One chart inside another. Each line joins a planet in one chart to a planet in the other, and the angle between them is the aspect.')}>
      <div className="blog-split">
        <svg viewBox="0 0 340 340" role="img" aria-label={c('Two chart rings, one inside the other, with three lines joining planets across the two charts: a trine, a conjunction and a square.')}>
          <circle cx={mid} cy={mid} r="164" fill="#f3eafb" stroke="#8e6ce6" strokeWidth="1.5" />
          <circle cx={mid} cy={mid} r="124" fill="#fbe3d6" stroke="#e79c7c" strokeWidth="1.5" />
          <circle cx={mid} cy={mid} r="84" fill="#ffffff" stroke="#e79c7c" strokeWidth="1.5" />
          {SHORT.map((name, i) => { const [x1, y1] = at(mid, mid, 124, i * 30); const [x2, y2] = at(mid, mid, 164, i * 30); return <line key={name} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8e6ce6" strokeWidth="0.75" />; })}
          {CONTACTS.map(([a, da, b, db, aspect, nature]) => {
            const [x1, y1] = at(mid, mid, 144, da);
            const [x2, y2] = at(mid, mid, 104, db);
            const [lx, ly] = at(mid, mid, 144, da);
            const [mx, my] = at(mid, mid, 104, db);
            return (
              <g key={aspect}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={NATURE_COLOUR[nature]} strokeWidth="2.5" />
                <circle cx={x1} cy={y1} r="15" fill="#ffffff" stroke="#8e6ce6" strokeWidth="1.5" />
                <circle cx={x2} cy={y2} r="15" fill="#ffffff" stroke="#e79c7c" strokeWidth="1.5" />
                <text x={lx} y={ly + 4} textAnchor="middle" className="svg-tiny">{shortPlanet(c, a)}</text>
                <text x={mx} y={my + 4} textAnchor="middle" className="svg-tiny">{shortPlanet(c, b)}</text>
              </g>
            );
          })}
        </svg>
        <ul className="blog-key">
          <li><strong>{c('Outer ring: your planets')}</strong><span>{c('Inner ring: theirs')}</span></li>
          {CONTACTS.map(([a, , b, , aspect, nature]) => <li key={aspect}><strong style={{ color: NATURE_COLOUR[nature] }}>{c(aspect)}</strong><span>{c('Your {0} with their {1}: {2}', [c(a), c(b), c(nature)])}</span></li>)}
        </ul>
      </div>
    </Figure>
  );
}
function AspectTable({ c }) {
  // Angles and orbs as Chart match uses them (engine/src/match.mjs, SYNASTRY_ASPECTS).
  const rows = [
    [c('Conjunction'), '0°', '☌', c('Within 8°'), c('Blending: the two planets act as one')],
    [c('Sextile'), '60°', '⚹', c('Within 4°'), c('Easy: friendly and helpful')],
    [c('Square'), '90°', '□', c('Within 6°'), c('Tense: friction that asks for effort')],
    [c('Trine'), '120°', '△', c('Within 6°'), c('Easy: flows without trying')],
    [c('Opposition'), '180°', '☍', c('Within 6°'), c('Tense: a pull between two ends')],
  ];
  return (
    <div className="table-wrap">
      <table>
        <caption>{c('The five main aspects, with the margin Chart match allows for each.')}</caption>
        <thead><tr><th scope="col">{c('Aspect')}</th><th scope="col">{c('Angle')}</th><th scope="col">{c('Symbol')}</th><th scope="col">{c('Counted when')}</th><th scope="col">{c('How it tends to feel')}</th></tr></thead>
        <tbody>{rows.map(([name, angle, symbol, orb, feel]) => <tr key={name}><th scope="row">{name}</th><td>{angle}</td><td className="glyph">{symbol}</td><td>{orb}</td><td>{feel}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
export const Checklist = ({ title, items, note, rich = (x) => x }) => (
  <aside className="card blog-card" aria-label={title}>
    <strong>{title}</strong>
    <ol>{items.map(([head, text]) => <li key={head}><strong>{head}</strong><span>{rich(text)}</span></li>)}</ol>
    {note ? <p className="hint">{note}</p> : null}
  </aside>
);
const FirstFive = ({ c }) => (
  <Checklist title={c('Look at these five first')} items={[
    [c('Sun to Moon'), c('One person\'s drive meeting the other\'s needs. Read as the classic sign of feeling at home.')],
    [c('Moon to Moon'), c('How your two emotional defaults sit together day to day.')],
    [c('Venus to Mars'), c('Affection meeting desire. Read as attraction.')],
    [c('Rising to their Sun or Moon'), c('Whether the first impression matches what is underneath.')],
    [c('Saturn to a personal planet'), c('Read as commitment and staying power, and sometimes as weight.')],
  ]} />
);

// ---------- post 5: Manglik ----------
// A North Indian kundli: house 1 is the top-centre diamond and the houses run anticlockwise from it.
const HOUSE_SHAPES = [
  '150,0 225,75 150,150 75,75', '0,0 150,0 75,75', '0,0 75,75 0,150', '0,150 75,75 150,150 75,225', '0,150 75,225 0,300', '0,300 75,225 150,300',
  '150,300 75,225 150,150 225,225', '150,300 225,225 300,300', '300,300 225,225 300,150', '300,150 225,225 150,150 225,75', '300,150 225,75 300,0', '300,0 225,75 150,0',
];
const HOUSE_LABELS = [[150, 80], [75, 36], [30, 80], [75, 155], [30, 230], [75, 276], [150, 230], [225, 276], [270, 230], [225, 155], [270, 80], [225, 36]];
function Kundli({ c, houses, caption }) {
  const list = c('{0} and {1}', [houses.slice(0, -1).join(', '), houses.at(-1)]);
  return (
    <Figure caption={caption(list)}>
      <svg viewBox="-4 -4 308 308" className="kundli-mini" role="img" aria-label={c('A North Indian kundli with houses {0} shaded.', [list])}>
        {HOUSE_SHAPES.map((points, i) => <polygon key={points} points={points} fill={houses.includes(i + 1) ? '#fbe3d6' : '#ffffff'} stroke="#6a48c6" strokeWidth="1.5" />)}
        {HOUSE_LABELS.map(([x, y], i) => <text key={i} x={x} y={y} textAnchor="middle" className={houses.includes(i + 1) ? 'svg-label' : 'svg-small'}>{i + 1}</text>)}
      </svg>
    </Figure>
  );
}
const KundliHouses = ({ c }) => <Kundli c={c} houses={MANGLIK_HOUSES} caption={(list) => c('A kundli with houses {0} shaded: the six where vibesettinz counts Mars as Manglik. House 1 is the top-centre diamond.', [list])} />;
const Kundli57 = ({ c }) => <Kundli c={c} houses={[5, 7]} caption={() => c('A kundli with the 5th house (romance) and the 7th house (marriage) shaded. House 1 is the top-centre diamond, and the houses run anticlockwise.')} />;
function SixOfTwelve({ c }) {
  return (
    <Figure caption={c('Mars is always in one of twelve houses. {0} of the 12 count, so about half of all kundlis come out as Manglik by this rule.', [MANGLIK_HOUSES.length])}>
      <ol className="house-row" aria-label={c('{0} of 12 houses count as Manglik', [MANGLIK_HOUSES.length])}>
        {Array.from({ length: 12 }, (_, i) => <li key={i} className={MANGLIK_HOUSES.includes(i + 1) ? 'on' : undefined}>{i + 1}</li>)}
      </ol>
    </Figure>
  );
}
const ManglikChecks = ({ c }) => (
  <Checklist title={c('What a vibesettinz match says about Manglik')} items={[
    [c('Both are Manglik'), c('Traditionally considered balanced.')],
    [c('Neither is Manglik'), c('Nothing to balance.')],
    [c('One is and one is not'), c('Said plainly, with which house each Mars is in. The decision stays with you and your family.')],
  ]} note={c('The 36-point score is not changed by any of these.')} />
);

// ---------- posts 6 to 20 ----------
/** The twelve houses as a wheel: house 1 on the left, running anticlockwise, as a Western chart is drawn. */
function HouseWheel({ c }) {
  const mid = 170;
  return (
    <Figure caption={c('The twelve houses run anticlockwise from the rising sign, on the left. Each house sits opposite the one six places on.')}>
      <svg viewBox="0 0 340 340" role="img" aria-label={c('A wheel cut into twelve numbered houses, starting on the left and running anticlockwise.')}>
        <circle cx={mid} cy={mid} r="164" fill="#f3eafb" stroke="#8e6ce6" strokeWidth="1.5" />
        <circle cx={mid} cy={mid} r="70" fill="#ffffff" stroke="#8e6ce6" strokeWidth="1.5" />
        {Array.from({ length: 12 }, (_, i) => {
          const [x1, y1] = at(mid, mid, 70, 180 + i * 30);
          const [x2, y2] = at(mid, mid, 164, 180 + i * 30);
          const [tx, ty] = at(mid, mid, 118, 195 + i * 30);
          return <g key={i}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8e6ce6" strokeWidth="1" /><text x={tx} y={ty + 6} textAnchor="middle" className="svg-label">{i + 1}</text></g>;
        })}
        <text x={mid} y={mid + 5} textAnchor="middle" className="svg-small">{c('rising sign at 1')}</text>
      </svg>
    </Figure>
  );
}

// A 12 by 12 grid of sign pairs, worked out from how far apart two signs sit: the rule the Vibe score uses.
const LEVELS = [['easy', cm('Easy')], ['mixed', cm('Mixed')], ['work', cm('Takes work')]];
const levelOf = (a, b) => { const fit = SIGN_FIT[signGap(a, b)]; return fit >= 0.8 ? 0 : fit >= 0.5 ? 1 : 2; };
function SignGrid({ c, what = 'Sun' }) {
  const names = LEVELS.map(([, name]) => c(name));
  const marks = marksFor(names);
  return (
    <Figure caption={what === 'Moon'
      ? c('Moon sign pairs by how far apart the two signs sit. Signs that share an element, or sit two apart, are read as easy. Signs three or five apart are read as taking the most work. This is convention, not a finding about two people.')
      : c('Sun sign pairs by how far apart the two signs sit. Signs that share an element, or sit two apart, are read as easy. Signs three or five apart are read as taking the most work. This is convention, not a finding about two people.')}>
      <p className="hint only-small">{c('Swipe sideways to see all twelve signs.')}</p>
      <div className="table-wrap">
        <table className="pair-grid">
          <thead><tr><th scope="col" />{SHORT.map((name, i) => { const label = shortSign(c, i); return <th key={name} scope="col" className={label.length > 2 ? undefined : 'glyph'}>{label}</th>; })}</tr></thead>
          <tbody>
            {ALL_SIGNS.map((row) => (
              <tr key={row.name}>
                <th scope="row">{c(row.name)}</th>
                {ALL_SIGNS.map((col) => {
                  const level = levelOf(row.n, col.n);
                  const pair = pairBySlug(`${row.slug}-${col.slug}`) ?? pairBySlug(`${col.slug}-${row.slug}`);
                  const mark = marks[level];
                  const says = c('{0} and {1}: {2}', [c(row.name), c(col.name), names[level]]);
                  return <td key={col.name} className={`level-${LEVELS[level][0]}`} title={says}>{pair ? <Link to={`/compatibility/${pair.slug}`} aria-label={`${says}. ${c('Open the page for this pair.')}`}>{mark}</Link> : <span aria-label={says}>{mark}</span>}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="grid-key">{LEVELS.map(([key], i) => <li key={key}><span className={`level-${key}`}>{marks[i]}</span>{names[i]}</li>)}<li>{c('Underlined letters open that pair\'s own page.')}</li></ul>
    </Figure>
  );
}

// An invented couple who score 19: Moon positions chosen so the engine gives full Bhakoot and no Nadi points.
const COUPLE = ashtakoot(5, 82.75);
function Couple19({ c }) {
  return (
    <div className="table-wrap">
      <table>
        <caption>{c('An invented couple scoring {0} of {1}, as worked out by the vibesettinz engine: where each point was earned.', [COUPLE.total, COUPLE.max])}</caption>
        <thead><tr><th scope="col">{c('Koota')}</th><th scope="col">{c('Earned')}</th><th scope="col">{c('Out of')}</th><th scope="col">{c('Share of points')}</th></tr></thead>
        <tbody>
          {COUPLE.kootas.map((k) => <tr key={k.name}><th scope="row">{c(k.name)}</th><td>{k.score}</td><td>{k.max}</td><td><span className="meter" aria-hidden="true"><span style={{ width: `${(k.score / k.max) * 100}%` }} /></span></td></tr>)}
          <tr><th scope="row">{c('Total')}</th><td>{COUPLE.total}</td><td>{COUPLE.max}</td><td /></tr>
        </tbody>
      </table>
    </div>
  );
}

const lordOf = (i) => DASHA_ORDER[i % 9];
const dms = (deg) => { const d = Math.floor(deg + 1e-9); const m = Math.round((deg - d) * 60); return m === 60 ? `${d + 1}°00'` : `${d}°${String(m).padStart(2, '0')}'`; };
function NakshatraTable({ c }) {
  const span = 360 / 27;
  return (
    <div className="table-wrap">
      <table>
        <caption>{c('The 27 nakshatras, from the engine\'s own tables. Each is 13°20\' wide. The sign named is where the nakshatra begins.')}</caption>
        <thead><tr><th scope="col">{c('Nakshatra')}</th><th scope="col">{c('Begins at')}</th><th scope="col">{c('Ruling planet')}</th><th scope="col">{c('Gana')}</th></tr></thead>
        <tbody>{NAKSHATRAS.map((name, i) => { const start = i * span; return <tr key={name}><th scope="row">{i + 1}. {c(name)}</th><td>{dms(start % 30)} {c(RASHIS[Math.floor((start + 1e-9) / 30)])}</td><td>{c(lordOf(i))}</td><td>{c(GANA[GANA_OF_NAKSHATRA[i]])}</td></tr>; })}</tbody>
      </table>
    </div>
  );
}
function NadiTable({ c }) {
  return (
    <div className="table-wrap">
      <table>
        <caption>{c('Which nakshatras fall in each nadi, from the engine\'s own table. Nine in each.')}</caption>
        <thead><tr><th scope="col">{c('Nadi')}</th><th scope="col">{c('Nakshatras')}</th></tr></thead>
        <tbody>{NADI.map((nadi, n) => <tr key={nadi}><th scope="row">{c(nadi)}</th><td>{NAKSHATRAS.filter((_, i) => NADI_OF_NAKSHATRA[i] === n).map((name) => c(name)).join(', ')}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
function BhakootRow({ c }) {
  // Counted from Mesha: the same pattern holds from any Moon sign.
  const dosha = RASHIS.map((_, i) => ashtakoot(15, i * 30 + 15).kootas.find((k) => k.name === 'Bhakoot').score === 0);
  return (
    <Figure caption={c('Counted from one Moon sign (here Mesha, marked 1). The shaded signs are the 2nd, 5th, 6th, 8th, 9th and 12th from it: the distances that give Bhakoot dosha.')}>
      <ol className="house-row" aria-label={c('The twelve signs counted from Mesha, with the Bhakoot dosha distances shaded')}>
        {RASHIS.map((name, i) => <li key={name} className={dosha[i] ? 'on wide' : 'wide'}><strong>{i + 1}</strong><span>{c(name)}</span></li>)}
      </ol>
    </Figure>
  );
}

// Three invented pairs for the Vibe score post, scored by the engine itself.
const PAIRS3 = [
  [cm('A high score'), { sun: 1, moon: 5, venus: 2, mars: 9, rising: 5 }, { sun: 5, moon: 1, venus: 6, mars: 5, rising: 9 }],
  [cm('A middle score'), { sun: 3, moon: 8, venus: 4, mars: 1, rising: 10 }, { sun: 9, moon: 12, venus: 10, mars: 6, rising: 2 }],
  [cm('A low score'), { sun: 2, moon: 11, venus: 1, mars: 4, rising: 6 }, { sun: 5, moon: 2, venus: 10, mars: 7, rising: 9 }],
];
function ThreePairs({ c }) {
  return (
    <Figure caption={c('Three invented pairs, scored by the same code that scores real profiles. Green flags are the two pairings that earned the largest share of their points.')}>
      <ul className="blog-strip">
        {PAIRS3.map(([name, a, b]) => {
          const score = matchSigns(a, b);
          const rows = [...score.kootas].sort((x, y) => y.score / y.max - x.score / x.max || y.max - x.max);
          const low = rows.at(-1);
          return (
            <li key={name} className="card">
              <strong>{c(name)}</strong>
              <span className="big">{c('{0} of {1}', [score.total, score.max])}</span>
              <span className="hint">{c(score.band)}</span>
              <span><strong>{c('Green flags:')}</strong> {rows.slice(0, 2).map((row) => `${c(row.name)} (${c('{0} of {1}', [row.score, row.max])})`).join(', ')}</span>
              <span><strong>{c('To talk about:')}</strong> {c(low.name)} ({c('{0} of {1}', [low.score, low.max])})</span>
            </li>
          );
        })}
      </ul>
    </Figure>
  );
}
function SaturnBar({ c }) {
  // Saturn takes about 29.5 years to go round the Sun, so it returns at about 29.5, 59 and 88.
  const returns = [29.5, 59, 88.4];
  return (
    <Figure caption={c('A life from 0 to 90, with the three Saturn returns marked: at about 29, 59 and 88.')}>
      <div className="life-bar" role="img" aria-label={c('A bar from age 0 to 90 with marks at about 29, 59 and 88')}>
        {returns.map((age) => <span key={age} className="mark" style={{ left: `${(age / 90) * 100}%` }}><strong>{Math.floor(age)}</strong></span>)}
      </div>
      <div className="life-scale" aria-hidden="true"><span>0</span><span>30</span><span>60</span><span>90</span></div>
    </Figure>
  );
}
function DashaBar({ c }) {
  return (
    <Figure caption={c('The nine periods in order, each as wide as its years: {0}. Together {1} years.', [DASHA_ORDER.map((p) => `${c(p)} ${DASHA_YEARS[p]}`).join(', '), DASHA_TOTAL_YEARS])}>
      <ol className="koota-bar" aria-label={c('The nine mahadashas and their lengths in years, adding up to {0}', [DASHA_TOTAL_YEARS])}>
        {DASHA_ORDER.map((planet, i) => <li key={planet} style={{ flexGrow: DASHA_YEARS[planet] }} className={i % 2 ? 'alt' : undefined}><strong>{DASHA_YEARS[planet]}</strong><span>{c(planet)}</span></li>)}
      </ol>
    </Figure>
  );
}

export const ASSETS = {
  houseWheel: HouseWheel, signGrid: ({ c }) => <SignGrid c={c} what="Sun" />, moonGrid: ({ c }) => <SignGrid c={c} what="Moon" />, couple19: Couple19,
  nakshatraTable: NakshatraTable, nadiTable: NadiTable, bhakootRow: BhakootRow, threePairs: ThreePairs, saturnBar: SaturnBar, dashaBar: DashaBar, kundli57: Kundli57,
  rings: Rings, speeds: Speeds, signTable: SignTable,
  kootaBar: KootaBar, kootaTable: KootaTable, bandScale: BandScale,
  twoZodiacs: TwoZodiacs, systemsTable: SystemsTable,
  biwheel: BiWheel, aspectTable: AspectTable, firstFive: FirstFive,
  kundliHouses: KundliHouses, sixOfTwelve: SixOfTwelve, manglikChecks: ManglikChecks,
};

// ---------- the hero picture every post opens with ----------
// Drawn at 1200 x 630 so the same picture can later be saved as the post's link-preview image. The
// title is live text. `motif` picks the small drawing beside it.
const MOTIFS = {
  rings: <g fill="none" strokeWidth="6"><circle cx="0" cy="0" r="150" stroke="#8e6ce6" /><circle cx="0" cy="0" r="100" stroke="#e79c7c" /><circle cx="0" cy="0" r="50" stroke="#6a48c6" /></g>,
  bars: <g>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <rect key={n} x={-150 + (n - 1) * 38} y={150 - n * 36} width="28" height={n * 36} rx="8" fill={n % 2 ? '#8e6ce6' : '#e79c7c'} />)}</g>,
  wheels: <g fill="none" strokeWidth="6"><circle cx="0" cy="0" r="150" stroke="#8e6ce6" /><circle cx="0" cy="0" r="104" stroke="#e79c7c" />{Array.from({ length: 12 }, (_, i) => { const [x1, y1] = at(0, 0, 104, i * 30 + 24); const [x2, y2] = at(0, 0, 150, i * 30); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#6a48c6" strokeWidth="3" />; })}</g>,
  biwheel: <g fill="none" strokeWidth="6"><circle cx="0" cy="0" r="150" stroke="#8e6ce6" /><circle cx="0" cy="0" r="96" stroke="#e79c7c" /><line x1="-140" y1="-50" x2="80" y2="50" stroke="#2e7d5b" /><line x1="110" y1="-100" x2="-60" y2="74" stroke="#6a48c6" /><circle cx="-140" cy="-50" r="14" fill="#fff" stroke="#8e6ce6" /><circle cx="80" cy="50" r="14" fill="#fff" stroke="#e79c7c" /><circle cx="110" cy="-100" r="14" fill="#fff" stroke="#8e6ce6" /><circle cx="-60" cy="74" r="14" fill="#fff" stroke="#e79c7c" /></g>,
  kundli: <g transform="translate(-150 -150)">{HOUSE_SHAPES.map((points, i) => <polygon key={points} points={points} fill={MANGLIK_HOUSES.includes(i + 1) ? '#fbe3d6' : '#ffffff'} stroke="#6a48c6" strokeWidth="4" />)}</g>,
};
export function Hero({ title, motif = 'rings', label = null }) {
  return (
    <div className="blog-hero" role="img" aria-label={title}>
      <svg viewBox="0 0 1200 630" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id={`hero-${motif}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e2d2f8" /><stop offset="1" stopColor="#fad8cc" /></linearGradient></defs>
        <rect width="1200" height="630" fill={`url(#hero-${motif})`} />
        <g transform="translate(940 315)">{MOTIFS[motif] ?? MOTIFS.rings}</g>
      </svg>
      <div className="blog-hero-text">
        {label ? <span className="tag white">{label}</span> : null}
        <p className="blog-hero-title">{title}</p>
        <span className="blog-hero-brand">vibesettinz</span>
      </div>
    </div>
  );
}
