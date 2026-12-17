'use client';
import { Link } from '../lib/router.jsx';
import { useT, useLanguage } from '../lib/language.jsx';
import { useAuth } from '../shell/Shell.jsx';
import { isEnglishBased } from '../../../config/languages.mjs';
import { SIGNS } from '../lib/format.js';
import { matchSigns, SIGN_PAIRINGS, SIGN_FIT, WESTERN_BANDS, VEDIC_BANDS, MANGLIK_HOUSES } from '../../../engine/src/match.mjs';
import { PAIRS, pairTitle } from '../lib/pairs.mjs';

// The pages that explain how vibesettinz works: kundli matching, the birth chart, and the vibe score.
// They are written in English for now and are not passed through the translator: each will get its
// own address per language (/hi/kundli-matching and so on) so search engines can find the translated
// page. Until then a reader in another language is told so, as on the legal pages.
//
// Every number on these pages is read from the engine (engine/src/match.mjs), not typed here, so a
// page cannot say one thing while the app does another. web/test/guides.test.mjs checks the rest.

/** The frame the guide pages share. */
export function Guide({ title, lede, children }) {
  const t = useT();
  const [language] = useLanguage();
  const { session } = useAuth();
  return (
    <article className="prose guide" lang="en">
      <h1>{title}</h1>
      {isEnglishBased(language) ? null : <p className="notice" lang={language}>{t('This page is available in English only.')}</p>}
      <p className="lede">{lede}</p>
      {children}
      <div className="banner save">
        <p><strong>See it for your own chart.</strong> It is free, and your birth details are never shown to anyone else.</p>
        {session
          ? <Link className="btn" to="/discover">Open Vibe match</Link>
          : <Link className="btn" to="/sign-in" state={{ mode: 'sign-up' }}>Create a free account</Link>}
      </div>
      <nav className="guide-nav" aria-label="More to read">
        <Link to="/kundli-matching">Kundli matching</Link>
        <Link to="/birth-chart">Birth chart</Link>
        <Link to="/vibe-score">How the vibe score works</Link>
        <Link to="/compatibility">Compatibility by sign</Link>
        <Link to="/horoscope">Today's horoscope</Link>
      </nav>
    </article>
  );
}

// What each of the eight tests looks at, in the order tradition gives them. The names and the points
// come from the engine's own result, so only the plain-words meaning is written here.
const KOOTAS = [
  ['Varna', 1, 'Outlook and way of working, read from the Moon sign.'],
  ['Vashya', 2, 'The pull between the two, and who tends to lead, read from the Moon sign.'],
  ['Tara', 3, 'How the two birth stars (nakshatras) sit with each other, counted both ways.'],
  ['Yoni', 4, 'Physical and instinctive ease, read from the animal sign of each birth star.'],
  ['Graha Maitri', 5, 'Friendship between the planets that rule the two Moon signs: how alike the two think.'],
  ['Gana', 6, 'Temperament. Each birth star is Deva, Manushya or Rakshasa.'],
  ['Bhakoot', 7, 'How many signs apart the two Moon signs are. Tradition ties it to the family\'s well-being.'],
  ['Nadi', 8, 'Each birth star belongs to one of three nadis. Tradition ties it to health and children.'],
];
const bandRange = (bands, i, top) => (i === 0 ? `${bands[0][0]} to ${top}` : bands[i][0] === 0 ? `Below ${bands[i - 1][0]}` : `${bands[i][0]} to ${bands[i - 1][0] - 1}`);

export function KundliMatching() {
  return (
    <Guide title="Kundli matching: how the 36 points work" lede="Kundli matching, also called kundali milan or guna milan, compares two birth charts before a marriage. This page shows exactly what is compared, how the 36 points are given, and what a dosha is.">
      <h2>What kundli matching is</h2>
      <p>The method is called Ashtakoot, which means eight tests. Each test compares one thing about the two people's Moon: the sign it was in at birth (the rashi) or the birth star within that sign (the nakshatra). Each test gives a set number of points, called gunas, and the points add up to 36.</p>
      <p>It is a Vedic method, so the Moon's place is measured against the stars (the sidereal zodiac). vibesettinz calculates it with Swiss Ephemeris and the Lahiri ayanamsa, which is the standard used for kundlis in India.</p>

      <h2>What you need</h2>
      <p>The date, time and place of birth of both people. If a birth time is not known, the match is still made from the Moon's place on that day, and the result says that it may differ if the Moon was near the edge of a sign or a birth star.</p>

      <h2>The eight tests</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">Test</th><th scope="col">Points</th><th scope="col">What it looks at</th></tr></thead>
          <tbody>
            {KOOTAS.map(([name, max, text]) => <tr key={name}><th scope="row">{name}</th><td>{max}</td><td>{text}</td></tr>)}
            <tr><th scope="row">Total</th><td>{KOOTAS.reduce((sum, k) => sum + k[1], 0)}</td><td /></tr>
          </tbody>
        </table>
      </div>
      <p>On vibesettinz you see all eight rows for your own match, with what each of you has (your Moon sign, birth star, gana, nadi) and the points that row gave. You are not shown a bare total.</p>

      <h2>How to read the total</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">Points out of 36</th><th scope="col">How it is read</th></tr></thead>
          <tbody>{VEDIC_BANDS.map(([, words], i) => <tr key={words}><th scope="row">{bandRange(VEDIC_BANDS, i, 36)}</th><td>{words}</td></tr>)}</tbody>
        </table>
      </div>
      <p>18 is the traditional pass mark: half of the points. A total is a summary, though. Two matches with the same total can be very different underneath, which is why the rows matter more than the number.</p>

      <h2>Doshas, and when they are cancelled</h2>
      <p>A dosha is a flaw that tradition treats as serious enough to name on its own, whatever the total is. Three come from the eight tests:</p>
      <ul>
        <li><strong>Nadi dosha:</strong> both people have the same nadi, so the Nadi test gives 0 of 8.</li>
        <li><strong>Bhakoot dosha:</strong> the two Moon signs are 2 and 12, 5 and 9, or 6 and 8 signs apart, so the Bhakoot test gives 0 of 7.</li>
        <li><strong>Gana dosha:</strong> the two temperaments clash, so the Gana test gives 1 point or none out of 6.</li>
      </ul>
      <p>Tradition also gives rules under which a dosha is cancelled (a parihara). vibesettinz applies the widely used ones and tells you the reason:</p>
      <ul>
        <li>Nadi dosha is cancelled when the two share a Moon sign but not a birth star, share a birth star but not a Moon sign, or share a birth star but not the same quarter (pada) of it.</li>
        <li>Bhakoot dosha and Gana dosha are cancelled when both Moon signs are ruled by the same planet, or when the two ruling planets are friends of each other.</li>
      </ul>
      <p>A cancelled dosha is still shown, marked as cancelled. The 36-point total is not changed by a cancellation, so you can always see the plain score and the exception side by side.</p>

      <h2>The Manglik check</h2>
      <p>Manglik (also called Mangal dosha or Kuja dosha) is separate from the 36 points. A person is Manglik when Mars is in house {MANGLIK_HOUSES.slice(0, -1).join(', ')} or {MANGLIK_HOUSES.at(-1)} of their chart, counted from the rising sign. When the birth time is unknown there is no rising sign, so the houses are counted from the Moon and the result says so.</p>
      <p>Tradition treats two Manglik people, or two who are not, as balanced. When one is Manglik and the other is not, vibesettinz says so plainly and leaves the decision to you and your family.</p>

      <h2>What a match cannot tell you</h2>
      <p>Kundli matching describes tendencies that tradition reads from two charts. It does not predict how a marriage will go, and it knows nothing about the two people's values, families or plans. Use it as one thing to talk about, not as a verdict.</p>

      <h2>Not from India?</h2>
      <p>Western astrology compares charts differently. See <Link to="/birth-chart">how a Western birth chart is read</Link> and <Link to="/vibe-score">how the vibe score is worked out</Link> in both systems.</p>
    </Guide>
  );
}

const HOUSES = [
  'You: how you come across, your body and your start in life',
  'Money, possessions and what you value',
  'Talking, learning, siblings and short trips',
  'Home, family and where you come from',
  'Romance, play, creativity and children',
  'Daily work, routines and health',
  'Partnership and marriage',
  'Shared money, trust and deep change',
  'Travel, study and what you believe',
  'Career and public standing',
  'Friends, groups and hopes',
  'Rest, solitude and what you keep to yourself',
];

export function BirthChart() {
  return (
    <Guide title="Your birth chart: what it shows and how to read it" lede="A birth chart, also called a natal chart, is a map of where the Sun, Moon and planets were at the moment and place you were born. This page explains what is on it, and how two charts are compared (synastry).">
      <h2>What a birth chart is</h2>
      <p>Seen from Earth, the Sun, Moon and planets move through a band of sky divided into twelve signs. Your chart records which sign each one was in when you were born, and where each sat in relation to your horizon. No two charts are the same unless two people were born at the same minute in the same place.</p>

      <h2>What you need</h2>
      <p>Your date, time and place of birth. The time matters for two things: your rising sign and your twelve houses. If you do not know it, vibesettinz still draws your chart, and leaves out the parts that depend on the exact time.</p>

      <h2>Sun, Moon and rising</h2>
      <ul>
        <li><strong>Sun sign:</strong> the sign the Sun was in. It is what most people mean by "my sign", and it changes about once a month. It describes what drives you.</li>
        <li><strong>Moon sign:</strong> the sign the Moon was in. It changes about every two and a half days, and describes what you need to feel settled.</li>
        <li><strong>Rising sign:</strong> the sign coming up on the eastern horizon. It changes about every two hours, which is why the birth time matters. It describes how you meet the world.</li>
      </ul>

      <h2>The planets</h2>
      <p>Mercury (how you think and talk), Venus (what you like and how you love) and Mars (how you go after things) move quickly and differ from person to person. Jupiter and Saturn move slowly, and Uranus, Neptune and Pluto so slowly that everyone born within a few years of you shares their signs.</p>

      <h2>The twelve houses</h2>
      <p>The houses divide the chart into twelve areas of life, starting from your rising sign. A planet in a house brings its nature to that area.</p>
      <ol>{HOUSES.map((text) => <li key={text}>{text}</li>)}</ol>
      <p>On vibesettinz you can tap any house or planet on your chart to see what it stands for, and your chart is explained area by area in plain words.</p>

      <h2>Comparing two charts: synastry</h2>
      <p>Synastry lays one chart over another and looks at the angles between one person's planets and the other's. vibesettinz does this in two ways.</p>
      <ul>
        <li><strong>Chart match</strong>, for two charts you have saved, lists the exact angles (aspects) between the two sets of planets: conjunction, sextile, square, trine and opposition. It shows which are harmonious and which are challenging, with the closest first. It leaves out pairs where neither planet is one of the five personal ones (Sun, Moon, Mercury, Venus, Mars), because those say little about two individuals.</li>
        <li><strong>The vibe score</strong>, for people you meet in Vibe match, works from signs only. People there never see each other's birth details, so the score compares the signs of five placements and gives a total out of 100. <Link to="/vibe-score">Here is exactly how it is worked out</Link>.</li>
      </ul>

      <h2>Why your Vedic sign may be different</h2>
      <p>Western astrology measures the zodiac against the seasons, and Vedic astrology against the stars. The two are about 24 degrees apart today, so many people have a different sign in each. vibesettinz draws both charts, and you can switch at any time. If you grew up with kundlis, see <Link to="/kundli-matching">how kundli matching works</Link>.</p>

      <h2>What a chart cannot tell you</h2>
      <p>A chart describes tendencies as astrology reads them. It does not fix what you will do, and it is no substitute for a doctor, a lawyer or a financial adviser.</p>
    </Guide>
  );
}

// A worked example for the vibe score page: two made-up sets of signs, scored by the engine itself.
const EXAMPLE = [
  { sun: 1, moon: 4, venus: 2, mars: 3, rising: 5 },
  { sun: 5, moon: 12, venus: 3, mars: 1, rising: 11 },
];
const PLACEMENTS = [['sun', 'Sun'], ['moon', 'Moon'], ['venus', 'Venus'], ['mars', 'Mars'], ['rising', 'Rising']];
const GAP_NAMES = ['The same sign', 'One sign apart', 'Two signs apart (sextile)', 'Three signs apart (square)', 'Four signs apart (trine)', 'Five signs apart', 'Opposite signs (opposition)'];

export function VibeScore() {
  const example = matchSigns(EXAMPLE[0], EXAMPLE[1]);
  return (
    <Guide title="How the vibe score works" lede="The vibe score says how well two charts fit. Many apps keep their scoring to themselves. This page shows ours in full: what is compared, how many points each part is worth, and how the total is reached.">
      <h2>Two systems, two scores</h2>
      <p>vibesettinz reads charts in Western and in Vedic astrology, and each has its own score. You see the one for the system you have chosen, and the other is one switch away.</p>
      <ul>
        <li><strong>Western:</strong> a score out of 100, from the signs of five placements in each chart.</li>
        <li><strong>Vedic:</strong> the traditional 36-point kundli match (guna milan), with its doshas and a Manglik check.</li>
      </ul>

      <h2>The Western score, out of 100</h2>
      <p>Five placements are used from each chart: the signs of the Sun, Moon, Venus, Mars and the rising sign. They are compared in seven pairings, and each pairing is worth a set number of points.</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">Pairing</th><th scope="col">Points</th></tr></thead>
          <tbody>
            {SIGN_PAIRINGS.map(({ name, points }) => <tr key={name}><th scope="row">{name}</th><td>{points}</td></tr>)}
            <tr><th scope="row">Total</th><td>{SIGN_PAIRINGS.reduce((sum, p) => sum + p.points, 0)}</td></tr>
          </tbody>
        </table>
      </div>
      <p>Sun with Moon and Venus with Mars are each checked both ways: your Sun with their Moon and your Moon with their Sun. The two results are averaged.</p>

      <h3>How much of the points a pairing earns</h3>
      <p>It depends on how far apart the two signs sit around the zodiac. This is the same rule astrology uses for aspects, applied to whole signs.</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">The two signs are</th><th scope="col">Share of the points</th></tr></thead>
          <tbody>{SIGN_FIT.map((fit, gap) => <tr key={GAP_NAMES[gap]}><th scope="row">{GAP_NAMES[gap]}</th><td>{Math.round(fit * 100)}%</td></tr>)}</tbody>
        </table>
      </div>
      <p>So signs four apart, which share an element, earn the full points for a pairing, and signs three apart earn the least. Each pairing's points are rounded to a whole number and added up.</p>

      <h3>A worked example</h3>
      <p>Two made-up people. The first has {PLACEMENTS.map(([key, name]) => `${name} in ${SIGNS[EXAMPLE[0][key] - 1]}`).join(', ')}. The second has {PLACEMENTS.map(([key, name]) => `${name} in ${SIGNS[EXAMPLE[1][key] - 1]}`).join(', ')}.</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">Pairing</th><th scope="col">Points earned</th><th scope="col">Out of</th></tr></thead>
          <tbody>
            {example.kootas.map((row) => <tr key={row.name}><th scope="row">{row.name}</th><td>{row.score}</td><td>{row.max}</td></tr>)}
            <tr><th scope="row">Vibe score</th><td>{example.total}</td><td>{example.max}</td></tr>
          </tbody>
        </table>
      </div>
      <p>That total reads as "{example.band}". This table was worked out by the same code that scores real profiles, when this page was made.</p>

      <h3>How the total is described</h3>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">Score out of 100</th><th scope="col">How it is read</th></tr></thead>
          <tbody>{WESTERN_BANDS.map(([, words], i) => <tr key={words}><th scope="row">{bandRange(WESTERN_BANDS, i, 100)}</th><td>{words}</td></tr>)}</tbody>
        </table>
      </div>

      <h3>If a birth time is not known</h3>
      <p>Without a birth time there is no rising sign. The Rising with Rising pairing is then left out, and the total is worked out of the points that remain and shown out of 100, so nobody is marked down for a missing birth time.</p>

      <h3>Why signs, and not exact degrees</h3>
      <p>In Vibe match you are compared with people you have not met, and nobody there ever sees anyone else's date, time or place of birth. So the Western score uses only the signs of the five placements, never exact positions. This scoring is our own: Western astrology has no single traditional score to follow, which is why it is laid out here in full.</p>

      <h2>The Vedic score, out of 36</h2>
      <p>This is the traditional method, unchanged: eight tests on the two Moon positions that add up to 36 points, with 18 as the traditional pass mark. Nadi, Bhakoot and Gana doshas are named when they occur, with the traditional reasons for cancelling them, and a Manglik check is shown beside the score. <Link to="/kundli-matching">Kundli matching, test by test</Link>.</p>
      <p>The traditional method is defined for a groom and a bride, and a few tests depend on which is which. For a man and a woman that order is used. For any other pair, the order is set by the two charts themselves, so both people always see the same score.</p>

      <h2>What you see on a profile</h2>
      <p>Not only the number. Every profile shows each pairing or test with its own points, your green flags (the rows that scored best), and anything to go gently with. A score is a place to start a conversation, not a prediction about two people.</p>
    </Guide>
  );
}

/** /compatibility: the pair pages, listed. */
export function CompatibilityIndex() {
  return (
    <Guide title="Compatibility by sign" lede="How two signs sit with each other: what astrology says about the pairing, and the points it earns in the vibe score. Sun signs are only one part of a chart, so read these as a first look.">
      <h2>Pairs to read</h2>
      <nav className="sign-links" aria-label="Sign pairs">
        {PAIRS.map((pair) => <Link key={pair.slug} to={`/compatibility/${pair.slug}`}>{pairTitle(pair)}</Link>)}
      </nav>
      <p>More pairs are being added. For any two people, the full comparison uses five placements from each chart: <Link to="/vibe-score">how the vibe score works</Link>.</p>
    </Guide>
  );
}
