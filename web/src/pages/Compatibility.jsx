'use client';
import { Link } from '../lib/router.jsx';
import { Guide } from './Guides.jsx';
import { pairFacts, pairsWith, pairTitle } from '../lib/pairs.mjs';
import { NotFound } from '../shell/Shell.jsx';

// One page for a pair of signs, such as /compatibility/aries-leo. See lib/pairs.mjs for where each
// part of the page comes from. Written in English for now, like the other guide pages.

const share = (fit) => `${Math.round(fit * 100)}%`;
const rulerLine = (s) => `${s.ruler}${s.modernRuler ? ` (and, in modern astrology, ${s.modernRuler})` : ''}`;

export default function Compatibility({ pair }) {
  if (!pair) return <NotFound />;
  const f = pairFacts(pair);
  const { a, b, moon } = f;
  const others = [...pairsWith(a.n), ...pairsWith(b.n)].filter((p) => p.slug !== pair.slug);
  const sunRow = f.points.find((row) => row.name === 'Sun with Sun');
  return (
    <Guide title={pairTitle(pair)} lede={`${a.name} and ${b.name} are ${f.kind.name}${f.kind.aspect ? `, which astrology calls ${f.kind.aspect}` : ''}. Here is what that means, and what it earns in the vibe score.`}>
      <h2>The two signs</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col" /><th scope="col">{a.name}</th><th scope="col">{b.name}</th></tr></thead>
          <tbody>
            <tr><th scope="row">Sun in this sign, about</th><td>{a.dates}</td><td>{b.dates}</td></tr>
            <tr><th scope="row">Element</th><td>{a.element}</td><td>{b.element}</td></tr>
            <tr><th scope="row">Quality</th><td>{a.quality} ({a.qualityMeans})</td><td>{b.quality} ({b.qualityMeans})</td></tr>
            <tr><th scope="row">Ruled by</th><td>{rulerLine(a)}</td><td>{rulerLine(b)}</td></tr>
            <tr><th scope="row">Vedic name</th><td>{a.rashi}</td><td>{b.rashi}</td></tr>
          </tbody>
        </table>
      </div>
      <p>Astrology describes {a.name} as {a.nature}, and {b.name} as {b.nature}.</p>

      <h2>How {a.name} and {b.name} sit together</h2>
      <p>{f.kind.text}</p>
      <p>{pair.note}</p>

      <h2>What it earns in the vibe score</h2>
      <p>The Western vibe score gives each pairing of placements a share of its points by how far apart the two signs are. {f.kind.name.charAt(0).toUpperCase() + f.kind.name.slice(1)} earn {share(f.fit)}. So if these are your two Sun signs, Sun with Sun gives {sunRow.score} of {sunRow.max} points.</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">If both placements are in these two signs</th><th scope="col">Points</th><th scope="col">Out of</th></tr></thead>
          <tbody>{f.points.map((row) => <tr key={row.name}><th scope="row">{row.name}</th><td>{row.score}</td><td>{row.max}</td></tr>)}</tbody>
        </table>
      </div>
      <p>Sun signs alone are worth 10 of the 100 points. The rest comes from the Moon, Venus, Mars and rising signs, which this page cannot know. <Link to="/vibe-score">How the vibe score works</Link>.</p>

      <h2>If these are your Moon signs: the kundli view</h2>
      <p>Kundli matching goes by the Moon sign (rashi), counted against the stars, so check your rashi on your kundli first: it is often different from your Western sign. With the Moon in {a.rashi} for one person and {b.rashi} for the other, two of the eight tests are already decided:</p>
      <ul>
        <li><strong>Bhakoot:</strong> {moon.bhakoot.score} of {moon.bhakoot.max}. {moon.bhakootDosha ? `This is a Bhakoot dosha, because ${moon.bhakootDosha.reason}.` : 'There is no Bhakoot dosha.'}{moon.bhakootDosha ? (moon.bhakootDosha.cancelled ? ` Tradition treats it as cancelled here, because ${moon.bhakootDosha.cancellations.join(' and ')}.` : ' None of the usual reasons for cancelling it applies to these two signs.') : ''}</li>
        <li><strong>Graha Maitri:</strong> {moon.grahaMaitri.score} of {moon.grahaMaitri.max}. {moon.lords[0] === moon.lords[1] ? `Both signs are ruled by ${moon.lords[0]}.` : `The signs are ruled by ${moon.lords[0]} and ${moon.lords[1]}.`}</li>
      </ul>
      <p>The other six tests depend on each person's birth star, so the full score out of 36 needs both kundlis. <Link to="/kundli-matching">Kundli matching, test by test</Link>.</p>

      <h2>Today for each sign</h2>
      <p><Link to={`/horoscope/${a.slug}`}>{a.name} horoscope today</Link> and <Link to={`/horoscope/${b.slug}`}>{b.name} horoscope today</Link>.</p>

      {others.length ? (
        <>
          <h2>Other pairs with {a.name} or {b.name}</h2>
          <nav className="sign-links" aria-label="Other pairs">
            {others.map((p) => <Link key={p.slug} to={`/compatibility/${p.slug}`}>{pairTitle(p)}</Link>)}
          </nav>
        </>
      ) : null}
    </Guide>
  );
}
