'use client';
import { Link } from '../lib/router.jsx';
import { useT, useLanguage } from '../lib/language.jsx';
import { useAuth } from '../shell/Shell.jsx';
import { isEnglishBased } from '../../../config/languages.mjs';
import { SIGNS } from '../lib/format.js';
import { matchSigns, SIGN_PAIRINGS, SIGN_FIT, WESTERN_BANDS, VEDIC_BANDS, MANGLIK_HOUSES } from '../../../engine/src/match.mjs';
import { PAIRS } from '../lib/pairs.mjs';
import { signFacts } from '../lib/signFacts.mjs';
import { useContent, useHasContent, Rich, cm } from '../lib/content.jsx';

// The pages that explain how vibesettinz works: kundli matching, the birth chart, and the vibe score.
// They are sent in English and change to the reader's language in place, at the same address, like the
// rest of the site. Their translations are the "pages" file of each language (see lib/content.jsx).
//
// Every number on these pages is read from the engine (engine/src/match.mjs), not typed here, so a
// page cannot say one thing while the app does another. web/test/guides.test.mjs checks the rest.

/** The frame the guide pages share. */
export function Guide({ title, lede, children }) {
  const t = useT();
  const [language] = useLanguage();
  const c = useContent('pages');
  const translated = useHasContent('pages');
  const { session } = useAuth();
  return (
    <article className="prose guide" lang={translated && !isEnglishBased(language) ? language : 'en'}>
      <h1>{title}</h1>
      {translated ? null : <p className="notice" lang={language}>{t('This page is available in English only.')}</p>}
      <p className="lede">{lede}</p>
      {children}
      <div className="banner save">
        <p><Rich text={c('**See it for your own chart.** It is free, and your birth details are never shown to anyone else.')} /></p>
        {session
          ? <Link className="btn" to="/discover">{c('Open Vibe match')}</Link>
          : <Link className="btn" to="/sign-in" state={{ mode: 'sign-up' }}>{c('Create a free account')}</Link>}
      </div>
      <nav className="guide-nav" aria-label={c('More to read')}>
        <Link to="/kundli-matching">{c('Kundli matching')}</Link>
        <Link to="/birth-chart">{c('Birth chart')}</Link>
        <Link to="/vibe-score">{c('How the vibe score works')}</Link>
        <Link to="/compatibility">{c('Compatibility by sign')}</Link>
        <Link to="/horoscope">{c('Today\'s horoscope')}</Link>
      </nav>
    </article>
  );
}

// What each of the eight tests looks at, in the order tradition gives them. The names and the points
// come from the engine's own result, so only the plain-words meaning is written here.
const KOOTAS = [
  ['Varna', 1, cm('Outlook and way of working, read from the Moon sign.')],
  ['Vashya', 2, cm('The pull between the two, and who tends to lead, read from the Moon sign.')],
  ['Tara', 3, cm('How the two birth stars (nakshatras) sit with each other, counted both ways.')],
  ['Yoni', 4, cm('Physical and instinctive ease, read from the animal sign of each birth star.')],
  ['Graha Maitri', 5, cm('Friendship between the planets that rule the two Moon signs: how alike the two think.')],
  ['Gana', 6, cm('Temperament. Each birth star is Deva, Manushya or Rakshasa.')],
  ['Bhakoot', 7, cm('How many signs apart the two Moon signs are. Tradition ties it to the family\'s well-being.')],
  ['Nadi', 8, cm('Each birth star belongs to one of three nadis. Tradition ties it to health and children.')],
];
const bandRange = (c, bands, i, top) => (i === 0 ? c('{0} to {1}', [bands[0][0], top]) : bands[i][0] === 0 ? c('Below {0}', [bands[i - 1][0]]) : c('{0} to {1}', [bands[i][0], bands[i - 1][0] - 1]));
/** "Aries and Leo compatibility", in the reader's language. */
export const pairName = (c, pair) => c('{0} and {1} compatibility', [c(signFacts(pair.a).name), c(signFacts(pair.b).name)]);

export function KundliMatching() {
  const c = useContent('pages');
  return (
    <Guide title={c('Kundli matching: how the 36 points work')} lede={c('Kundli matching, also called kundali milan or guna milan, compares two birth charts before a marriage. This page shows exactly what is compared, how the 36 points are given, and what a dosha is.')}>
      <h2>{c('What kundli matching is')}</h2>
      <p>{c('The method is called Ashtakoot, which means eight tests. Each test compares one thing about the two people\'s Moon: the sign it was in at birth (the rashi) or the birth star within that sign (the nakshatra). Each test gives a set number of points, called gunas, and the points add up to 36.')}</p>
      <p>{c('It is a Vedic method, so the Moon\'s place is measured against the stars (the sidereal zodiac). vibesettinz calculates it with Swiss Ephemeris and the Lahiri ayanamsa, which is the standard used for kundlis in India.')}</p>

      <h2>{c('What you need')}</h2>
      <p>{c('The date, time and place of birth of both people. If a birth time is not known, the match is still made from the Moon\'s place on that day, and the result says that it may differ if the Moon was near the edge of a sign or a birth star.')}</p>

      <h2>{c('The eight tests')}</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">{c('Test')}</th><th scope="col">{c('Points')}</th><th scope="col">{c('What it looks at')}</th></tr></thead>
          <tbody>
            {KOOTAS.map(([name, max, text]) => <tr key={name}><th scope="row">{c(name)}</th><td>{max}</td><td>{c(text)}</td></tr>)}
            <tr><th scope="row">{c('Total')}</th><td>{KOOTAS.reduce((sum, k) => sum + k[1], 0)}</td><td /></tr>
          </tbody>
        </table>
      </div>
      <p>{c('On vibesettinz you see all eight rows for your own match, with what each of you has (your Moon sign, birth star, gana, nadi) and the points that row gave. You are not shown a bare total.')}</p>

      <h2>{c('How to read the total')}</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">{c('Points out of 36')}</th><th scope="col">{c('How it is read')}</th></tr></thead>
          <tbody>{VEDIC_BANDS.map(([, words], i) => <tr key={words}><th scope="row">{bandRange(c, VEDIC_BANDS, i, 36)}</th><td>{c(words)}</td></tr>)}</tbody>
        </table>
      </div>
      <p>{c('18 is the traditional pass mark: half of the points. A total is a summary, though. Two matches with the same total can be very different underneath, which is why the rows matter more than the number.')}</p>

      <h2>{c('Doshas, and when they are cancelled')}</h2>
      <p>{c('A dosha is a flaw that tradition treats as serious enough to name on its own, whatever the total is. Three come from the eight tests:')}</p>
      <ul>
        <li><Rich text={c('**Nadi dosha:** both people have the same nadi, so the Nadi test gives 0 of 8.')} /></li>
        <li><Rich text={c('**Bhakoot dosha:** the two Moon signs are 2 and 12, 5 and 9, or 6 and 8 signs apart, so the Bhakoot test gives 0 of 7.')} /></li>
        <li><Rich text={c('**Gana dosha:** the two temperaments clash, so the Gana test gives 1 point or none out of 6.')} /></li>
      </ul>
      <p>{c('Tradition also gives rules under which a dosha is cancelled (a parihara). vibesettinz applies the widely used ones and tells you the reason:')}</p>
      <ul>
        <li>{c('Nadi dosha is cancelled when the two share a Moon sign but not a birth star, share a birth star but not a Moon sign, or share a birth star but not the same quarter (pada) of it.')}</li>
        <li>{c('Bhakoot dosha and Gana dosha are cancelled when both Moon signs are ruled by the same planet, or when the two ruling planets are friends of each other.')}</li>
      </ul>
      <p>{c('A cancelled dosha is still shown, marked as cancelled. The 36-point total is not changed by a cancellation, so you can always see the plain score and the exception side by side.')}</p>

      <h2>{c('The Manglik check')}</h2>
      <p>{c('Manglik (also called Mangal dosha or Kuja dosha) is separate from the 36 points. A person is Manglik when Mars is in house {0} or {1} of their chart, counted from the rising sign. When the birth time is unknown there is no rising sign, so the houses are counted from the Moon and the result says so.', [MANGLIK_HOUSES.slice(0, -1).join(', '), MANGLIK_HOUSES.at(-1)])}</p>
      <p>{c('Tradition treats two Manglik people, or two who are not, as balanced. When one is Manglik and the other is not, vibesettinz says so plainly and leaves the decision to you and your family.')}</p>

      <h2>{c('What a match cannot tell you')}</h2>
      <p>{c('Kundli matching describes tendencies that tradition reads from two charts. It does not predict how a marriage will go, and it knows nothing about the two people\'s values, families or plans. Use it as one thing to talk about, not as a verdict.')}</p>

      <h2>{c('Not from India?')}</h2>
      <p><Rich text={c('Western astrology compares charts differently. See [how a Western birth chart is read](/birth-chart) and [how the vibe score is worked out](/vibe-score) in both systems.')} /></p>
    </Guide>
  );
}

const HOUSES = [
  cm('You: how you come across, your body and your start in life'),
  cm('Money, possessions and what you value'),
  cm('Talking, learning, siblings and short trips'),
  cm('Home, family and where you come from'),
  cm('Romance, play, creativity and children'),
  cm('Daily work, routines and health'),
  cm('Partnership and marriage'),
  cm('Shared money, trust and deep change'),
  cm('Travel, study and what you believe'),
  cm('Career and public standing'),
  cm('Friends, groups and hopes'),
  cm('Rest, solitude and what you keep to yourself'),
];

export function BirthChart() {
  const c = useContent('pages');
  return (
    <Guide title={c('Your birth chart: what it shows and how to read it')} lede={c('A birth chart, also called a natal chart, is a map of where the Sun, Moon and planets were at the moment and place you were born. This page explains what is on it, and how two charts are compared (synastry).')}>
      <h2>{c('What a birth chart is')}</h2>
      <p>{c('Seen from Earth, the Sun, Moon and planets move through a band of sky divided into twelve signs. Your chart records which sign each one was in when you were born, and where each sat in relation to your horizon. No two charts are the same unless two people were born at the same minute in the same place.')}</p>

      <h2>{c('What you need')}</h2>
      <p>{c('Your date, time and place of birth. The time matters for two things: your rising sign and your twelve houses. If you do not know it, vibesettinz still draws your chart, and leaves out the parts that depend on the exact time.')}</p>

      <h2>{c('Sun, Moon and rising')}</h2>
      <ul>
        <li><Rich text={c('**Sun sign:** the sign the Sun was in. It is what most people mean by "my sign", and it changes about once a month. It describes what drives you.')} /></li>
        <li><Rich text={c('**Moon sign:** the sign the Moon was in. It changes about every two and a half days, and describes what you need to feel settled.')} /></li>
        <li><Rich text={c('**Rising sign:** the sign coming up on the eastern horizon. It changes about every two hours, which is why the birth time matters. It describes how you meet the world.')} /></li>
      </ul>

      <h2>{c('The planets')}</h2>
      <p>{c('Mercury (how you think and talk), Venus (what you like and how you love) and Mars (how you go after things) move quickly and differ from person to person. Jupiter and Saturn move slowly, and Uranus, Neptune and Pluto so slowly that everyone born within a few years of you shares their signs.')}</p>

      <h2>{c('The twelve houses')}</h2>
      <p>{c('The houses divide the chart into twelve areas of life, starting from your rising sign. A planet in a house brings its nature to that area.')}</p>
      <ol>{HOUSES.map((text) => <li key={text}>{c(text)}</li>)}</ol>
      <p>{c('On vibesettinz you can tap any house or planet on your chart to see what it stands for, and your chart is explained area by area in plain words.')}</p>

      <h2>{c('Comparing two charts: synastry')}</h2>
      <p>{c('Synastry lays one chart over another and looks at the angles between one person\'s planets and the other\'s. vibesettinz does this in two ways.')}</p>
      <ul>
        <li><Rich text={c('**Chart match**, for two charts you have saved, lists the exact angles (aspects) between the two sets of planets: conjunction, sextile, square, trine and opposition. It shows which are harmonious and which are challenging, with the closest first. It leaves out pairs where neither planet is one of the five personal ones (Sun, Moon, Mercury, Venus, Mars), because those say little about two individuals.')} /></li>
        <li><Rich text={c('**The vibe score**, for people you meet in Vibe match, works from signs only. People there never see each other\'s birth details, so the score compares the signs of five placements and gives a total out of 100. [Here is exactly how it is worked out](/vibe-score).')} /></li>
      </ul>

      <h2>{c('Why your Vedic sign may be different')}</h2>
      <p><Rich text={c('Western astrology measures the zodiac against the seasons, and Vedic astrology against the stars. The two are about 24 degrees apart today, so many people have a different sign in each. vibesettinz draws both charts, and you can switch at any time. If you grew up with kundlis, see [how kundli matching works](/kundli-matching).')} /></p>

      <h2>{c('What a chart cannot tell you')}</h2>
      <p>{c('A chart describes tendencies as astrology reads them. It does not fix what you will do, and it is no substitute for a doctor, a lawyer or a financial adviser.')}</p>
    </Guide>
  );
}

// A worked example for the vibe score page: two made-up sets of signs, scored by the engine itself.
const EXAMPLE = [
  { sun: 1, moon: 4, venus: 2, mars: 3, rising: 5 },
  { sun: 5, moon: 12, venus: 3, mars: 1, rising: 11 },
];
const PLACEMENTS = [['sun', 'Sun'], ['moon', 'Moon'], ['venus', 'Venus'], ['mars', 'Mars'], ['rising', cm('Rising')]];
const GAP_NAMES = [cm('The same sign'), cm('One sign apart'), cm('Two signs apart (sextile)'), cm('Three signs apart (square)'), cm('Four signs apart (trine)'), cm('Five signs apart'), cm('Opposite signs (opposition)')];

export function VibeScore() {
  const c = useContent('pages');
  const example = matchSigns(EXAMPLE[0], EXAMPLE[1]);
  return (
    <Guide title={c('How the vibe score works')} lede={c('The vibe score says how well two charts fit. Many apps keep their scoring to themselves. This page shows ours in full: what is compared, how many points each part is worth, and how the total is reached.')}>
      <h2>{c('Two systems, two scores')}</h2>
      <p>{c('vibesettinz reads charts in Western and in Vedic astrology, and each has its own score. You see the one for the system you have chosen, and the other is one switch away.')}</p>
      <ul>
        <li><Rich text={c('**Western:** a score out of 100, from the signs of five placements in each chart.')} /></li>
        <li><Rich text={c('**Vedic:** the traditional 36-point kundli match (guna milan), with its doshas and a Manglik check.')} /></li>
      </ul>

      <h2>{c('The Western score, out of 100')}</h2>
      <p>{c('Five placements are used from each chart: the signs of the Sun, Moon, Venus, Mars and the rising sign. They are compared in seven pairings, and each pairing is worth a set number of points.')}</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">{c('Pairing')}</th><th scope="col">{c('Points')}</th></tr></thead>
          <tbody>
            {SIGN_PAIRINGS.map(({ name, points }) => <tr key={name}><th scope="row">{c(name)}</th><td>{points}</td></tr>)}
            <tr><th scope="row">{c('Total')}</th><td>{SIGN_PAIRINGS.reduce((sum, p) => sum + p.points, 0)}</td></tr>
          </tbody>
        </table>
      </div>
      <p>{c('Sun with Moon and Venus with Mars are each checked both ways: your Sun with their Moon and your Moon with their Sun. The two results are averaged.')}</p>

      <h3>{c('How much of the points a pairing earns')}</h3>
      <p>{c('It depends on how far apart the two signs sit around the zodiac. This is the same rule astrology uses for aspects, applied to whole signs.')}</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">{c('The two signs are')}</th><th scope="col">{c('Share of the points')}</th></tr></thead>
          <tbody>{SIGN_FIT.map((fit, gap) => <tr key={GAP_NAMES[gap]}><th scope="row">{c(GAP_NAMES[gap])}</th><td>{Math.round(fit * 100)}%</td></tr>)}</tbody>
        </table>
      </div>
      <p>{c('So signs four apart, which share an element, earn the full points for a pairing, and signs three apart earn the least. Each pairing\'s points are rounded to a whole number and added up.')}</p>

      <h3>{c('A worked example')}</h3>
      <p>{c('Two made-up people. The first has {0}. The second has {1}.', EXAMPLE.map((person) => PLACEMENTS.map(([key, name]) => c('{0} in {1}', [c(name), c(SIGNS[person[key] - 1])])).join(', ')))}</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">{c('Pairing')}</th><th scope="col">{c('Points earned')}</th><th scope="col">{c('Out of')}</th></tr></thead>
          <tbody>
            {example.kootas.map((row) => <tr key={row.name}><th scope="row">{c(row.name)}</th><td>{row.score}</td><td>{row.max}</td></tr>)}
            <tr><th scope="row">{c('Vibe score')}</th><td>{example.total}</td><td>{example.max}</td></tr>
          </tbody>
        </table>
      </div>
      <p>{c('That total reads as "{0}". This table was worked out by the same code that scores real profiles, when this page was made.', [c(example.band)])}</p>

      <h3>{c('How the total is described')}</h3>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">{c('Score out of 100')}</th><th scope="col">{c('How it is read')}</th></tr></thead>
          <tbody>{WESTERN_BANDS.map(([, words], i) => <tr key={words}><th scope="row">{bandRange(c, WESTERN_BANDS, i, 100)}</th><td>{c(words)}</td></tr>)}</tbody>
        </table>
      </div>

      <h3>{c('If a birth time is not known')}</h3>
      <p>{c('Without a birth time there is no rising sign. The Rising with Rising pairing is then left out, and the total is worked out of the points that remain and shown out of 100, so nobody is marked down for a missing birth time.')}</p>

      <h3>{c('Why signs, and not exact degrees')}</h3>
      <p>{c('In Vibe match you are compared with people you have not met, and nobody there ever sees anyone else\'s date, time or place of birth. So the Western score uses only the signs of the five placements, never exact positions. This scoring is our own: Western astrology has no single traditional score to follow, which is why it is laid out here in full.')}</p>

      <h2>{c('The Vedic score, out of 36')}</h2>
      <p><Rich text={c('This is the traditional method, unchanged: eight tests on the two Moon positions that add up to 36 points, with 18 as the traditional pass mark. Nadi, Bhakoot and Gana doshas are named when they occur, with the traditional reasons for cancelling them, and a Manglik check is shown beside the score. [Kundli matching, test by test](/kundli-matching).')} /></p>
      <p>{c('The traditional method is defined for a groom and a bride, and a few tests depend on which is which. For a man and a woman that order is used. For any other pair, the order is set by the two charts themselves, so both people always see the same score.')}</p>

      <h2>{c('What you see on a profile')}</h2>
      <p>{c('Not only the number. Every profile shows each pairing or test with its own points, your green flags (the rows that scored best), and anything to go gently with. A score is a place to start a conversation, not a prediction about two people.')}</p>
    </Guide>
  );
}

/** /compatibility: the pair pages, listed. */
export function CompatibilityIndex() {
  const c = useContent('pages');
  return (
    <Guide title={c('Compatibility by sign')} lede={c('How two signs sit with each other: what astrology says about the pairing, and the points it earns in the vibe score. Sun signs are only one part of a chart, so read these as a first look.')}>
      <h2>{c('Pairs to read')}</h2>
      <nav className="sign-links" aria-label={c('Sign pairs')}>
        {PAIRS.map((pair) => <Link key={pair.slug} to={`/compatibility/${pair.slug}`}>{pairName(c, pair)}</Link>)}
      </nav>
      <p><Rich text={c('More pairs are being added. For any two people, the full comparison uses five placements from each chart: [how the vibe score works](/vibe-score).')} /></p>
    </Guide>
  );
}
