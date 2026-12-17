import { Link } from '../../lib/router.jsx';
import { ALL_SIGNS } from '../../lib/signFacts.mjs';
import { ashtakoot, VEDIC_BANDS, MANGLIK_HOUSES } from '../../../../engine/src/match.mjs';

// The diagrams, tables and cards the blog posts use. PROTOTYPE ONLY for now (see lib/blog/schedule.mjs).
// Every one is drawn here in the site's own colours: no photos, no pictures of people.
// Words in a diagram are live text, not part of a picture, so they can be translated later, and each
// diagram stays readable on a 360px screen. Numbers come from the engine wherever the engine has them.

const SHORT = ALL_SIGNS.map((s) => s.name.slice(0, 3));
/** A point on a circle. Angles are in degrees, counted anticlockwise from the right, as on a chart. */
const at = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];
const Figure = ({ caption, children, className = '' }) => <figure className={`blog-figure ${className}`}>{children}<figcaption>{caption}</figcaption></figure>;

// ---------- post 1: the big three ----------
function Rings() {
  return (
    <Figure caption="The big three as layers: the rising sign on the outside, the Sun as the engine, the Moon closest in.">
      <div className="blog-split">
        <svg viewBox="0 0 320 320" role="img" aria-label="Three nested rings labelled rising, Sun and Moon, from the outside in.">
          <circle cx="160" cy="160" r="150" fill="#f3eafb" stroke="#8e6ce6" strokeWidth="2" />
          <circle cx="160" cy="160" r="100" fill="#fbe3d6" stroke="#e79c7c" strokeWidth="2" />
          <circle cx="160" cy="160" r="50" fill="#ffffff" stroke="#6a48c6" strokeWidth="2" />
          <text x="160" y="34" textAnchor="middle" className="svg-label">Rising</text>
          <text x="160" y="84" textAnchor="middle" className="svg-label">Sun</text>
          <text x="160" y="165" textAnchor="middle" className="svg-label">Moon</text>
        </svg>
        <ul className="blog-key">
          <li><strong>Rising</strong><span>How you come across at first</span></li>
          <li><strong>Sun</strong><span>What drives you at your core</span></li>
          <li><strong>Moon</strong><span>What you need to feel settled</span></li>
        </ul>
      </div>
    </Figure>
  );
}
function Speeds() {
  // Worked out with the site's engine: 12 rising-sign changes in a day; 160 Moon sign changes and 12 Sun sign changes in 2026.
  const rows = [['Rising sign', 'about 2 hours', 'needs your birth time'], ['Moon sign', 'about 2¼ days', 'usually known from the date'], ['Sun sign', 'about 30 days', 'known from the date']];
  return (
    <Figure caption="How long each of the three stays in one sign. The faster it moves, the more exact your birth details need to be.">
      <ul className="blog-strip">{rows.map(([name, speed, note]) => <li key={name} className="card"><strong>{name}</strong><span className="big">{speed}</span><span className="hint">{note}</span></li>)}</ul>
    </Figure>
  );
}
const KEYWORDS = [
  'direct, quick, competitive', 'steady, sensual, stubborn', 'curious, talkative, restless', 'protective, feeling, home-loving', 'warm, proud, generous', 'careful, practical, helpful',
  'fair, sociable, peace-seeking', 'intense, private, loyal', 'frank, restless, optimistic', 'disciplined, patient, ambitious', 'independent, inventive, detached', 'gentle, imaginative, sensitive',
];
function SignTable() {
  return (
    <div className="table-wrap">
      <table>
        <caption>The twelve signs, with their element and three keywords. Each name opens that sign's horoscope for today.</caption>
        <thead><tr><th scope="col">Sign</th><th scope="col">Element</th><th scope="col">Three keywords</th></tr></thead>
        <tbody>{ALL_SIGNS.map((s, i) => <tr key={s.name}><th scope="row"><Link to={`/horoscope/${s.slug}`}>{s.name}</Link></th><td>{s.element}</td><td>{KEYWORDS[i]}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

// ---------- post 2: the 36 gunas ----------
// The names and points are the engine's own: any two Moon positions give the same eight rows.
const KOOTAS = ashtakoot(10, 200).kootas.map((k) => ({ name: k.name, max: k.max }));
const KOOTA_MEANS = {
  Varna: 'Outlook and way of working', Vashya: 'The pull between the two, and who leads', Tara: 'How the two birth stars sit with each other', Yoni: 'Physical and instinctive ease',
  'Graha Maitri': 'Whether the two think alike', Gana: 'Temperament: Deva, Manushya or Rakshasa', Bhakoot: 'How many signs apart the Moon signs are', Nadi: 'Which of three nadis each birth star is in',
};
const KOOTA_FROM = { Varna: 'Moon sign', Vashya: 'Moon sign', Tara: 'Birth star', Yoni: 'Birth star', 'Graha Maitri': 'Moon sign', Gana: 'Birth star', Bhakoot: 'Moon sign', Nadi: 'Birth star' };
function KootaBar() {
  const total = KOOTAS.reduce((sum, k) => sum + k.max, 0);
  return (
    <Figure caption={`Eight tests, worth 1 to 8 points each: ${KOOTAS.map((k) => `${k.name} ${k.max}`).join(' + ')} = ${total}.`}>
      <ol className="koota-bar" aria-label={`The eight kootas and their points, adding up to ${total}`}>
        {KOOTAS.map((k, i) => <li key={k.name} style={{ flexGrow: k.max }} className={i % 2 ? 'alt' : undefined}><strong>{k.max}</strong><span>{k.name}</span></li>)}
      </ol>
    </Figure>
  );
}
function KootaTable() {
  return (
    <div className="table-wrap">
      <table>
        <caption>The eight kootas of guna milan.</caption>
        <thead><tr><th scope="col">Koota</th><th scope="col">Points</th><th scope="col">Read from</th><th scope="col">What it looks at</th></tr></thead>
        <tbody>
          {KOOTAS.map((k) => <tr key={k.name}><th scope="row">{k.name}</th><td>{k.max}</td><td>{KOOTA_FROM[k.name]}</td><td>{KOOTA_MEANS[k.name]}</td></tr>)}
          <tr><th scope="row">Total</th><td>{KOOTAS.reduce((sum, k) => sum + k.max, 0)}</td><td /><td /></tr>
        </tbody>
      </table>
    </div>
  );
}
function BandScale() {
  // Lowest band first, each as wide as the points it covers.
  const bands = [...VEDIC_BANDS].reverse().map(([from, words], i, all) => ({ from, to: (all[i + 1]?.[0] ?? 37) - 1, words }));
  return (
    <Figure caption="The bands most often quoted for a score out of 36. They are convention, and families differ.">
      <ol className="band-scale">
        {bands.map((b, i) => <li key={b.from} style={{ flexGrow: b.to - b.from + 1 }} className={`band-${i}`}><strong>{b.from === 0 ? `Below ${b.to + 1}` : `${b.from} to ${b.to}`}</strong><span>{b.from === 0 ? 'Under the traditional minimum' : b.words}</span></li>)}
      </ol>
    </Figure>
  );
}

// ---------- post 3: two zodiacs ----------
const AYANAMSA = 24.2; // Lahiri, worked out with the site's engine for December 2026
function TwoZodiacs() {
  const c = 170;
  const sun = 40; // 10 degrees of Taurus in the Western zodiac; 40 - 24.2 = 15.8, which is Aries in the Vedic one
  const ring = (r1, r2, offset, fill, stroke) => (
    <g>
      <circle cx={c} cy={c} r={r2} fill={fill} stroke={stroke} strokeWidth="1.5" />
      <circle cx={c} cy={c} r={r1} fill="#ffffff" stroke={stroke} strokeWidth="1.5" />
      {SHORT.map((name, i) => {
        const [x1, y1] = at(c, c, r1, i * 30 + offset);
        const [x2, y2] = at(c, c, r2, i * 30 + offset);
        const [tx, ty] = at(c, c, (r1 + r2) / 2, i * 30 + 15 + offset);
        return <g key={name}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth="1" /><text x={tx} y={ty + 4} textAnchor="middle" className="svg-small">{name}</text></g>;
      })}
    </g>
  );
  const [sx, sy] = at(c, c, 162, sun);
  const [ex, ey] = at(c, c, 62, sun);
  return (
    <Figure caption={`The outer ring is the Western zodiac and the inner ring is the Vedic one, turned by ${AYANAMSA} degrees. The line is one Sun position: Taurus on the outer ring, Aries on the inner.`}>
      <div className="blog-split">
        <svg viewBox="0 0 340 340" role="img" aria-label="Two zodiac rings, one turned about 24 degrees against the other, with a line showing one Sun position landing in Taurus on the outer ring and Aries on the inner ring.">
          {ring(128, 164, 0, '#f3eafb', '#8e6ce6')}
          {ring(86, 122, AYANAMSA, '#fbe3d6', '#e79c7c')}
          <line x1={ex} y1={ey} x2={sx} y2={sy} stroke="#2a1f3d" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx={sx} cy={sy} r="7" fill="#6a48c6" />
          <text x={c} y={c - 4} textAnchor="middle" className="svg-small">one sky</text>
          <text x={c} y={c + 12} textAnchor="middle" className="svg-small">two zodiacs</text>
        </svg>
        <ul className="blog-key">
          <li><strong>Outer ring: Western</strong><span>Tropical zodiac, tied to the seasons</span></li>
          <li><strong>Inner ring: Vedic</strong><span>Sidereal zodiac, tied to the stars</span></li>
          <li><strong>The gap: {AYANAMSA} degrees</strong><span>Lahiri ayanamsa, December 2026</span></li>
        </ul>
      </div>
    </Figure>
  );
}
function SystemsTable() {
  const rows = [
    ['Zodiac', 'Tropical', 'Sidereal (Lahiri ayanamsa)'],
    ['Starting point', 'The March equinox', 'The fixed stars'],
    ['Read first', 'Sun sign, then Moon and rising', 'Moon sign (rashi), rising sign (lagna), nakshatra'],
    ['Bodies used', 'Sun, Moon and planets out to Pluto', 'Sun, Moon, five visible planets, Rahu and Ketu'],
    ['Houses on vibesettinz', 'Placidus', 'Whole-sign, from the lagna'],
    ['Timing', 'Where the planets are now, against your chart', 'Dasha periods, and where the planets are now'],
    ['Matching couples', 'Synastry: angles between two charts', 'Guna milan: 36 points from two Moons'],
  ];
  return (
    <div className="table-wrap">
      <table>
        <caption>Western and Vedic astrology side by side, as vibesettinz draws them.</caption>
        <thead><tr><th scope="col" /><th scope="col">Western</th><th scope="col">Vedic</th></tr></thead>
        <tbody>{rows.map(([name, w, v]) => <tr key={name}><th scope="row">{name}</th><td>{w}</td><td>{v}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

// ---------- post 4: synastry ----------
// Three contacts between two invented charts: [name on the outer chart, its degree, name on the inner chart, its degree, aspect].
const CONTACTS = [
  ['Sun', 20, 'Moon', 140, 'Trine', 'harmonious'],
  ['Venus', 200, 'Mars', 204, 'Conjunction', 'blending'],
  ['Moon', 300, 'Saturn', 30, 'Square', 'challenging'],
];
const NATURE_COLOUR = { harmonious: '#2e7d5b', blending: '#6a48c6', challenging: '#b4532a' };
function BiWheel() {
  const c = 170;
  return (
    <Figure caption="One chart inside another. Each line joins a planet in one chart to a planet in the other, and the angle between them is the aspect.">
      <div className="blog-split">
        <svg viewBox="0 0 340 340" role="img" aria-label="Two chart rings, one inside the other, with three lines joining planets across the two charts: a trine, a conjunction and a square.">
          <circle cx={c} cy={c} r="164" fill="#f3eafb" stroke="#8e6ce6" strokeWidth="1.5" />
          <circle cx={c} cy={c} r="124" fill="#fbe3d6" stroke="#e79c7c" strokeWidth="1.5" />
          <circle cx={c} cy={c} r="84" fill="#ffffff" stroke="#e79c7c" strokeWidth="1.5" />
          {SHORT.map((name, i) => { const [x1, y1] = at(c, c, 124, i * 30); const [x2, y2] = at(c, c, 164, i * 30); return <line key={name} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8e6ce6" strokeWidth="0.75" />; })}
          {CONTACTS.map(([a, da, b, db, aspect, nature]) => {
            const [x1, y1] = at(c, c, 144, da);
            const [x2, y2] = at(c, c, 104, db);
            const [lx, ly] = at(c, c, 144, da);
            const [mx, my] = at(c, c, 104, db);
            return (
              <g key={aspect}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={NATURE_COLOUR[nature]} strokeWidth="2.5" />
                <circle cx={x1} cy={y1} r="13" fill="#ffffff" stroke="#8e6ce6" strokeWidth="1.5" />
                <circle cx={x2} cy={y2} r="13" fill="#ffffff" stroke="#e79c7c" strokeWidth="1.5" />
                <text x={lx} y={ly + 4} textAnchor="middle" className="svg-tiny">{a.slice(0, 3)}</text>
                <text x={mx} y={my + 4} textAnchor="middle" className="svg-tiny">{b.slice(0, 3)}</text>
              </g>
            );
          })}
        </svg>
        <ul className="blog-key">
          <li><strong>Outer ring: your planets</strong><span>Inner ring: theirs</span></li>
          {CONTACTS.map(([a, , b, , aspect, nature]) => <li key={aspect}><strong style={{ color: NATURE_COLOUR[nature] }}>{aspect}</strong><span>Your {a} with their {b}: {nature}</span></li>)}
        </ul>
      </div>
    </Figure>
  );
}
function AspectTable() {
  // Angles and orbs as Chart match uses them (engine/src/match.mjs, SYNASTRY_ASPECTS).
  const rows = [
    ['Conjunction', '0°', '☌', 'Within 8°', 'Blending: the two planets act as one'],
    ['Sextile', '60°', '⚹', 'Within 4°', 'Easy: friendly and helpful'],
    ['Square', '90°', '□', 'Within 6°', 'Tense: friction that asks for effort'],
    ['Trine', '120°', '△', 'Within 6°', 'Easy: flows without trying'],
    ['Opposition', '180°', '☍', 'Within 6°', 'Tense: a pull between two ends'],
  ];
  return (
    <div className="table-wrap">
      <table>
        <caption>The five main aspects, with the margin Chart match allows for each.</caption>
        <thead><tr><th scope="col">Aspect</th><th scope="col">Angle</th><th scope="col">Symbol</th><th scope="col">Counted when</th><th scope="col">How it tends to feel</th></tr></thead>
        <tbody>{rows.map(([name, angle, symbol, orb, feel]) => <tr key={name}><th scope="row">{name}</th><td>{angle}</td><td className="glyph">{symbol}</td><td>{orb}</td><td>{feel}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
const Checklist = ({ title, items, note }) => (
  <aside className="card blog-card" aria-label={title}>
    <strong>{title}</strong>
    <ol>{items.map(([head, text]) => <li key={head}><strong>{head}</strong><span>{text}</span></li>)}</ol>
    {note ? <p className="hint">{note}</p> : null}
  </aside>
);
const FirstFive = () => (
  <Checklist title="Look at these five first" items={[
    ['Sun to Moon', 'One person\'s drive meeting the other\'s needs. Read as the classic sign of feeling at home.'],
    ['Moon to Moon', 'How your two emotional defaults sit together day to day.'],
    ['Venus to Mars', 'Affection meeting desire. Read as attraction.'],
    ['Rising to their Sun or Moon', 'Whether the first impression matches what is underneath.'],
    ['Saturn to a personal planet', 'Read as commitment and staying power, and sometimes as weight.'],
  ]} />
);

// ---------- post 5: Manglik ----------
// A North Indian kundli: house 1 is the top-centre diamond and the houses run anticlockwise from it.
const HOUSE_SHAPES = [
  '150,0 225,75 150,150 75,75', '0,0 150,0 75,75', '0,0 75,75 0,150', '0,150 75,75 150,150 75,225', '0,150 75,225 0,300', '0,300 75,225 150,300',
  '150,300 75,225 150,150 225,225', '150,300 225,225 300,300', '300,300 225,225 300,150', '300,150 225,225 150,150 225,75', '300,150 225,75 300,0', '300,0 225,75 150,0',
];
const HOUSE_LABELS = [[150, 80], [75, 36], [30, 80], [75, 155], [30, 230], [75, 276], [150, 230], [225, 276], [270, 230], [225, 155], [270, 80], [225, 36]];
function KundliHouses() {
  const list = `${MANGLIK_HOUSES.slice(0, -1).join(', ')} and ${MANGLIK_HOUSES.at(-1)}`;
  return (
    <Figure caption={`A kundli with houses ${list} shaded: the six where vibesettinz counts Mars as Manglik. House 1 is the top-centre diamond.`}>
      <svg viewBox="-4 -4 308 308" className="kundli-mini" role="img" aria-label={`A North Indian kundli with houses ${list} shaded.`}>
        {HOUSE_SHAPES.map((points, i) => <polygon key={points} points={points} fill={MANGLIK_HOUSES.includes(i + 1) ? '#fbe3d6' : '#ffffff'} stroke="#6a48c6" strokeWidth="1.5" />)}
        {HOUSE_LABELS.map(([x, y], i) => <text key={i} x={x} y={y} textAnchor="middle" className={MANGLIK_HOUSES.includes(i + 1) ? 'svg-label' : 'svg-small'}>{i + 1}</text>)}
      </svg>
    </Figure>
  );
}
function SixOfTwelve() {
  return (
    <Figure caption={`Mars is always in one of twelve houses. ${MANGLIK_HOUSES.length} of the 12 count, so about half of all kundlis come out as Manglik by this rule.`}>
      <ol className="house-row" aria-label={`${MANGLIK_HOUSES.length} of 12 houses count as Manglik`}>
        {Array.from({ length: 12 }, (_, i) => <li key={i} className={MANGLIK_HOUSES.includes(i + 1) ? 'on' : undefined}>{i + 1}</li>)}
      </ol>
    </Figure>
  );
}
const ManglikChecks = () => (
  <Checklist title="What a vibesettinz match says about Manglik" items={[
    ['Both are Manglik', 'Traditionally considered balanced.'],
    ['Neither is Manglik', 'Nothing to balance.'],
    ['One is and one is not', 'Said plainly, with which house each Mars is in. The decision stays with you and your family.'],
  ]} note="The 36-point score is not changed by any of these." />
);

export const ASSETS = {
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
    <div className="blog-hero" role="img" aria-label={`${title}. A drawing in the vibesettinz colours.`}>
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
