'use client';
import { Link } from '../lib/router.jsx';
import { Guide, pairName } from './Guides.jsx';
import { pairFacts, pairsWith } from '../lib/pairs.mjs';
import { NotFound } from '../shell/Shell.jsx';
import { useContent, Rich } from '../lib/content.jsx';
import { TableWrap } from '../components/TableWrap.jsx';

// One page for a pair of signs, such as /compatibility/aries-leo. See lib/pairs.mjs for where each
// part of the page comes from. Like the guide pages it is sent in English and changes to the reader's
// language in place; every sentence here is whole, with {0} and {1} for the names and numbers.

const share = (fit) => `${Math.round(fit * 100)}%`;
/** Why the engine says a Bhakoot dosha is cancelled, as a sentence that can be translated. */
function cancelledBecause(c, reason) {
  const same = reason.match(/^both Moon signs are ruled by (.+)$/);
  if (same) return c('Tradition treats it as cancelled here, because both Moon signs are ruled by {0}.', [c(same[1])]);
  const friends = reason.match(/^the Moon sign lords, (.+) and (.+), are mutual friends$/);
  if (friends) return c('Tradition treats it as cancelled here, because the planets that rule the two Moon signs, {0} and {1}, are friends of each other.', [c(friends[1]), c(friends[2])]);
  return c('Tradition treats it as cancelled here.');
}

export default function Compatibility({ pair }) {
  const c = useContent('pages');
  if (!pair) return <NotFound />;
  const f = pairFacts(pair);
  const { a, b, moon } = f;
  const [A, B] = [c(a.name), c(b.name)];
  const others = [...pairsWith(a.n), ...pairsWith(b.n)].filter((p) => p.slug !== pair.slug);
  const sunRow = f.points.find((row) => row.name === 'Sun with Sun');
  const ruler = (s) => (s.modernRuler ? c('{0} (and, in modern astrology, {1})', [c(s.ruler), c(s.modernRuler)]) : c(s.ruler));
  const dosha = moon.bhakootDosha;
  // "2/12", "5/9" or "6/8": how far apart the two Moon signs are, counted each way.
  const apart = dosha?.reason.match(/\d+\/\d+/)?.[0];
  return (
    <Guide title={pairName(c, pair)} lede={`${c(f.kind.lede, [A, B])} ${c('Here is what that means, and what it earns in the vibe score.')}`}>
      <h2>{c('The two signs')}</h2>
      <TableWrap>
        <table>
          <thead><tr><th scope="col" /><th scope="col">{A}</th><th scope="col">{B}</th></tr></thead>
          <tbody>
            <tr><th scope="row">{c('Sun in this sign, about')}</th><td>{c(a.dates)}</td><td>{c(b.dates)}</td></tr>
            <tr><th scope="row">{c('Element')}</th><td>{c(a.element)}</td><td>{c(b.element)}</td></tr>
            <tr><th scope="row">{c('Quality')}</th><td>{c(a.qualityNote)}</td><td>{c(b.qualityNote)}</td></tr>
            <tr><th scope="row">{c('Ruled by')}</th><td>{ruler(a)}</td><td>{ruler(b)}</td></tr>
            <tr><th scope="row">{c('Vedic name')}</th><td>{c(a.rashi)}</td><td>{c(b.rashi)}</td></tr>
          </tbody>
        </table>
      </TableWrap>
      <p>{c('Astrology describes {0} as {1}.', [A, c(a.nature)])} {c('Astrology describes {0} as {1}.', [B, c(b.nature)])}</p>

      <h2>{c('How {0} and {1} sit together', [A, B])}</h2>
      <p>{c(f.kind.text)}</p>
      <p>{c(pair.note)}</p>

      <h2>{c('What it earns in the vibe score')}</h2>
      <p>{c('The Western vibe score gives each pairing of placements a share of its points by how far apart the two signs are.')} {c(f.kind.earns, [share(f.fit)])} {c('So if these are your two Sun signs, Sun with Sun gives {0} of {1} points.', [sunRow.score, sunRow.max])}</p>
      <TableWrap>
        <table>
          <thead><tr><th scope="col">{c('If both placements are in these two signs')}</th><th scope="col">{c('Points')}</th><th scope="col">{c('Out of')}</th></tr></thead>
          <tbody>{f.points.map((row) => <tr key={row.name}><th scope="row">{c(row.name)}</th><td>{row.score}</td><td>{row.max}</td></tr>)}</tbody>
        </table>
      </TableWrap>
      <p><Rich text={c('Sun signs alone are worth 10 of the 100 points. The rest comes from the Moon, Venus, Mars and rising signs, which this page cannot know. [How the vibe score works](/vibe-score).')} /></p>

      <h2>{c('If these are your Moon signs: the kundli view')}</h2>
      <p>{c('Kundli matching goes by the Moon sign (rashi), counted against the stars, so check your rashi on your kundli first: it is often different from your Western sign. With the Moon in {0} for one person and {1} for the other, two of the eight tests are already decided:', [c(a.rashi), c(b.rashi)])}</p>
      <ul>
        <li>
          <strong>{c('Bhakoot')}:</strong> {c('{0} of {1}.', [moon.bhakoot.score, moon.bhakoot.max])}{' '}
          {dosha ? c('This is a Bhakoot dosha, because the Moon signs are {0} apart.', [apart]) : c('There is no Bhakoot dosha.')}{' '}
          {dosha ? (dosha.cancelled ? dosha.cancellations.map((reason) => cancelledBecause(c, reason)).join(' ') : c('None of the usual reasons for cancelling it applies to these two signs.')) : null}
        </li>
        <li>
          <strong>{c('Graha Maitri')}:</strong> {c('{0} of {1}.', [moon.grahaMaitri.score, moon.grahaMaitri.max])}{' '}
          {moon.lords[0] === moon.lords[1] ? c('Both signs are ruled by {0}.', [c(moon.lords[0])]) : c('The signs are ruled by {0} and {1}.', [c(moon.lords[0]), c(moon.lords[1])])}
        </li>
      </ul>
      <p><Rich text={c('The other six tests depend on each person\'s birth star, so the full score out of 36 needs both kundlis. [Kundli matching, test by test](/kundli-matching).')} /></p>

      <h2>{c('Today for each sign')}</h2>
      <p className="sign-links">
        <Link to={`/horoscope/${a.slug}`}>{c('{0} horoscope today', [A])}</Link>
        <Link to={`/horoscope/${b.slug}`}>{c('{0} horoscope today', [B])}</Link>
      </p>

      {others.length ? (
        <>
          <h2>{c('Other pairs with {0} or {1}', [A, B])}</h2>
          <nav className="sign-links" aria-label={c('Other pairs')}>
            {others.map((p) => <Link key={p.slug} to={`/compatibility/${p.slug}`}>{pairName(c, p)}</Link>)}
          </nav>
        </>
      ) : null}
    </Guide>
  );
}
