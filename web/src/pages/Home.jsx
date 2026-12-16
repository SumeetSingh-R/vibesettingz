'use client';
import { useEffect, useRef, useState } from 'react';
import { Link } from '../lib/router.jsx';
import { api } from '../lib/api.js';
import { remember } from '../lib/cache.js';
import { useAuth } from '../shell/Shell.jsx';
import { useAccount } from '../lib/account.jsx';
import BirthForm from '../components/BirthForm.jsx';
import ChartView from '../components/ChartView.jsx';
import Kundli from '../components/Kundli.jsx';
import WesternWheel from '../components/WesternWheel.jsx';
import { useSystem, SystemSwitch } from '../lib/system.jsx';
import HoroscopeReader from '../components/HoroscopeReader.jsx';
import Icon from '../components/Icon.jsx';
import { useT, msg } from '../lib/language.jsx';
import { Swap } from '../components/controls.jsx';

// Ujjain: the traditional prime meridian of Indian astronomy.
const UJJAIN = { latitude: 23.1765, longitude: 75.7885, timezone: 'Asia/Kolkata' };

function nowInIndia() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).map((x) => [x.type, x.value]),
  );
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}

const FEATURES = [
  ['heart', msg('Vibe match: meet people who fit your kundli'), msg('Swipe or browse profiles, best match first. Each one shows a vibe score out of 36 kundli points, your green flags, and what to talk about.')],
  ['match', msg('Vibe check with someone you know'), msg('Send them a link. When they add their birth details, you both see how your charts fit. No profile needed.')],
  ['people', msg('Family mode: your family, on your terms'), msg('Invite a parent to look with you. You choose what they can do, and you can stop it at any time.')],
  ['chart', msg('Your chart, in plain words'), msg('Your kundli explained area by area: work, money, marriage, family. In your own language.')],
  ['sun', msg('Today\'s vibe: a reading for your day'), msg('Each morning, a reading made from your own chart, not only your sign.')],
  ['chat', msg('Ask your chart'), msg('Ask when a good period for marriage or a job change is, and get an answer drawn from your own chart.')],
];

const STEPS = [
  [msg('Add your birth details once'), msg('Your chart is drawn from them. Other people never see your date, time or place of birth.')],
  [msg('Set up your profile and filters'), msg('Photos, a few lines about you, and what you are looking for: marriage, something long-term, or still figuring it out.')],
  [msg('See who fits, and why'), msg('Every profile shows a vibe score out of 36 kundli points, your green flags, and how it meets your filters.')],
  [msg('Chat when you both say yes'), msg('A chat opens only after you have both liked each other.')],
];

const FAMILY = [
  msg('They can always suggest people to you'),
  msg('You choose whether they can like or reply for you'),
  msg('Their messages are marked "Sent by family"'),
  msg('You see everything they did'),
  msg('Pause or remove them at any time'),
];

const SAFETY = [
  msg('A person checks every photo before others see it'),
  msg('Chat only with people who liked you back'),
  msg('Block or report from any profile or chat'),
  msg('For adults aged 18 and over'),
  msg('Delete your account and everything in it at any time'),
];

const FAQS = [
  [msg('What do I need to get started?'), msg('Your date, time and place of birth. You enter them once in your profile and vibesettinz uses them for everything: your chart, your daily reading and your questions.')],
  [msg('How is the vibe score worked out?'), msg('The vibe score is the traditional 36-point kundli match: eight tests that compare the two Moon positions, plus a Manglik check. You see each test and its score, not only the total. 18 is the traditional pass mark.')],
  [msg('Is it for marriage or for dating?'), msg('You choose. Your profile says whether you are looking for marriage, something long-term, or are still figuring it out, and you can filter other people by the same.')],
  [msg('Can my parents use it for me?'), msg('Yes, if you invite them. You make your profile yourself, then send a parent a link and choose what they can do. You can change that, or remove them, at any time.')],
  [msg('Who can see my profile and photos?'), msg('A Vibe match profile is optional. If you make one, signed-in people see what you put on it, and your photos once a person on our team has checked them. Nobody else sees your date, time or place of birth, or your saved charts.')],
  [msg('What if I don\'t know my birth time?'), msg('Tick "I don\'t know my birth time". Your chart is still drawn from your Moon sign. A few details that depend on the exact time are left out.')],
  [msg('How does "Ask your chart" work?'), msg('The app first works out the facts of your chart. An AI model then writes the answer in plain words from those facts only. Timing is given as ranges of months, never as a date or a promise.')],
  [msg('Why is my Vedic sign different from my Western sign?'), msg('Vedic astrology measures the zodiac against the stars and Western astrology against the seasons. The two are about 24 degrees apart today, so many people have a different sign in each.')],
  [msg('Is it free?'), msg('Yes. vibesettinz is free to use.')],
];

// The same page for a reader who sees Western astrology first: these lines replace the Vedic ones
// above. Everything not listed here is shared.
const WESTERN = {
  'Read your kundli. Meet people who fit it.': msg('Read your birth chart. Meet people who fit it.'),
  'Vibe match: meet people who fit your kundli': msg('Vibe match: meet people whose charts fit yours'),
  'Swipe or browse profiles, best match first. Each one shows a vibe score out of 36 kundli points, your green flags, and what to talk about.': msg('Swipe or browse profiles, best match first. Each one shows a vibe score out of 100, your green flags, and what to talk about.'),
  'Your kundli explained area by area: work, money, marriage, family. In your own language.': msg('Your birth chart explained area by area: work, money, relationships, family. In your own language.'),
  'Every profile shows a vibe score out of 36 kundli points, your green flags, and how it meets your filters.': msg('Every profile shows a vibe score out of 100, your green flags, and how it meets your filters.'),
  'The vibe score is the traditional 36-point kundli match: eight tests that compare the two Moon positions, plus a Manglik check. You see each test and its score, not only the total. 18 is the traditional pass mark.': msg('The vibe score compares the signs of the Sun, Moon, Venus, Mars and rising sign in your two charts. Signs that sit easily together add the most points; signs at odds add the fewest. You see each pairing, not only the total. The traditional Vedic score out of 36 is one switch away.'),
};
// Family help is part of the app everywhere, but the page for Western-first readers does not lead with
// it: these lines and sections are left out there, and a chart-match card takes the family card's place.
Object.assign(WESTERN, {
  'vibesettinz draws your birth chart, explains it in plain words, and shows you people whose charts fit yours. Your family can join in when you say so.': msg('vibesettinz draws your birth chart, explains it in plain words, and shows you people whose charts fit yours.'),
});
const FAMILY_CARD = 'Family mode: your family, on your terms';
const CHART_MATCH_CARD = ['match', msg('Chart match: compare any two charts'), msg('Save a chart for a friend or a partner and see how the two of you fit, in Western or Vedic astrology.')];
const PARENTS_FAQ = 'Can my parents use it for me?';
const SWITCH_FAQ = [msg('Can I switch between Western and Vedic astrology?'), msg('Yes. The app opens in the system most people use where you are: Vedic in India, Western elsewhere. Switch at any time: your charts, horoscope and vibe score follow your choice.')];

/** `horoscope` comes from the server on the live site: today's readings, so the page's HTML carries one. */
export default function Home({ horoscope = null }) {
  const plain = useT();
  const [system] = useSystem();
  const western = system === 'western';
  const t = (text, vars) => plain(western ? WESTERN[text] ?? text : text, vars);
  // The same line as the other system words it, to hold its space (see Swap).
  const other = (text) => plain(western ? text : WESTERN[text] ?? text);
  const both = (text) => <Swap show={t(text)} other={other(text)} />;
  const features = western ? FEATURES.map((f) => (f[1] === FAMILY_CARD ? CHART_MATCH_CARD : f)) : FEATURES;
  const faqs = [...FAQS.slice(0, 2), SWITCH_FAQ, ...FAQS.slice(2)].filter(([q]) => !(western && q === PARENTS_FAQ));
  const { session } = useAuth();
  const { self } = useAccount();
  const [sky, setSky] = useState(null);
  const [skyTime, setSkyTime] = useState(null);
  const [preview, setPreview] = useState(null);
  const resultRef = useRef(null);

  useEffect(() => {
    const now = nowInIndia();
    setSkyTime(now.time);
    remember(`sky:${now.date}:${now.time.slice(0, 2)}`, () => api('/api/chart/preview', { method: 'POST', body: { ...now, ...UJJAIN } }).then((d) => d.chart), { maxAge: 3600 * 1000 })
      .then((chart) => setSky(chart))
      .catch(() => setSky(false));
  }, []);

  async function makeChart(values) {
    const data = await api('/api/chart/preview', {
      method: 'POST',
      body: { date: values.date, time: values.time, timezone: values.place.timezone, latitude: values.place.latitude, longitude: values.place.longitude },
    });
    setPreview({ chart: data.chart, values });
    try { sessionStorage.setItem('pendingBirth', JSON.stringify(values)); } catch { /* storage unavailable */ }
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>{both(msg('Read your kundli. Meet people who fit it.'))}</h1>
          <p className="lede">{both(msg('vibesettinz draws your birth chart, explains it in plain words, and shows you people whose charts fit yours. Your family can join in when you say so.'))}</p>
          <div className="cta-row">
            {session
              ? <Link className="btn" to="/today">{t('Read my day')}<Icon name="go" size={20} /></Link>
              : <Link className="btn" to="/sign-in" state={{ mode: 'sign-up' }}>{t('Get started free')}<Icon name="go" size={20} /></Link>}
            {session && self
              ? <Link className="btn outline" to="/discover"><Icon name="heart" size={20} />{t('Find my matches')}</Link>
              : <a className="btn outline" href="#draw">{t('Try it first: draw a chart')}</a>}
          </div>
          <ul className="trust-row">
            <li><Icon name="check" size={18} />{t('Free to use')}</li>
            <li><Icon name="check" size={18} />{t('Every photo checked by a person')}</li>
            <li><Icon name="lock" size={18} />{t('Birth details never shown to others')}</li>
          </ul>
        </div>
        <div className="hero-arch">
          <div className="hero-chart">
          {!sky ? <div className="kundli-placeholder" aria-hidden="true" />
            : western ? <WesternWheel western={sky.western} label={t('Western chart of the sky right now')} />
              : <Kundli vedic={sky.vedic} reader={false} animate label={t('Kundli of the sky over Ujjain right now')} />}
          </div>
          <p>{sky === false ? t('The live sky chart could not load.') : <Swap show={western ? t('The sky right now. Yours is drawn from your own birth details.') : t('The sky over Ujjain right now. Yours is drawn from your own birth details.')} other={western ? plain(msg('The sky over Ujjain right now. Yours is drawn from your own birth details.')) : plain(msg('The sky right now. Yours is drawn from your own birth details.'))} />}</p>
          <SystemSwitch className="light" />
          <p className="hint">{t('Western or Vedic first: switch at any time. Your charts, horoscope and vibe score follow.')}</p>
        </div>
      </section>

      <section aria-labelledby="features-title">
        <h2 id="features-title">{t('What you can do here')}</h2>
        <ul className="features">
          {features.map(([icon, title, text]) => (
            <li key={title} className="card">
              <span className="arch-badge"><Icon name={icon} /></span>
              <div><h3>{t(title)}</h3><p>{t(text)}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <div className="home-split">
        <section id="draw" aria-labelledby="draw-title">
          <h2 id="draw-title">{t('Draw your chart')}</h2>
          <div className="card form-card">
            <BirthForm submitLabel={t('Draw my chart')} busyLabel={t('Calculating…')} onSubmit={makeChart} />
            <p className="hint">{t('Just looking? Nothing is saved until you create an account.')}</p>
          </div>
        </section>
        <section id="today" aria-labelledby="today-title">
          <h2 id="today-title">{t('Today\'s horoscope, by sign')}</h2>
          <p className="muted">
            {t('A general reading for each sign.')}{' '}{session
              ? <Link to="/today">{t('Your own day is read from your chart.')}</Link>
              : <>{t('With a profile, your day is read from your own chart instead.')}</>}
          </p>
          <HoroscopeReader rotate initial={horoscope} />
        </section>
      </div>

      {preview ? (
        <section ref={resultRef} className="the-chart" aria-live="polite">
          <div>
            <h2>{t('Chart for {0}', [preview.values.place.label])}</h2>
            <p className="muted">{t('Tap any house to see what it stands for.')}</p>
          </div>
          <ChartView chart={preview.chart} compact />
          <div className="banner save">
            <p><strong>{t('This chart isn\'t saved yet.')}</strong>{' '}{t('Save it to get it explained in plain words and to ask it questions.')}</p>
            {session
              ? <Link className="btn" to={self ? '/charts/new' : '/welcome'}>{self ? t('Save it to my charts') : t('Save it as my profile')}</Link>
              : <Link className="btn" to="/sign-in" state={{ from: '/welcome', mode: 'sign-up' }}>{t('Create a free account')}</Link>}
          </div>
        </section>
      ) : null}

      <section className="home-how" aria-labelledby="how-title">
        <h2 id="how-title">{t('How Vibe match works')}</h2>
        <ol className="steps cards">
          {STEPS.map(([title, text]) => <li key={title} className="card"><strong>{t(title)}</strong><span className="hint">{t(text)}</span></li>)}
        </ol>
        <div className="banner save">
          <p><strong>{t('vibesettinz is new, so you may see few people at first.')}</strong>{' '}{t('You can still compare charts today: send your link to someone you know.')}</p>
          {session
            ? <Link className="btn" to={self ? '/invite' : '/welcome'}>{t('Make my link')}</Link>
            : <Link className="btn" to="/sign-in" state={{ mode: 'sign-up' }}>{t('Get started free')}</Link>}
        </div>
      </section>

      <div className={western ? 'home-pair one' : 'home-pair'}>
        {western ? null : (
          <section className="card" aria-labelledby="family-title">
            <h2 id="family-title">{t('Your family can help. You stay in charge.')}</h2>
            <p className="muted">{t('In many homes, finding a match is a family matter. Invite a parent with a link, and decide what they can do for you.')}</p>
            <ul className="checks stack">{FAMILY.map((x) => <li key={x} className="ok"><Icon name="check" size={18} />{t(x)}</li>)}</ul>
          </section>
        )}
        <section className="card" aria-labelledby="safe-title">
          <h2 id="safe-title">{t('Made to be safe')}</h2>
          <p className="muted">{t('Meeting new people should feel safe from the first minute.')}</p>
          <ul className="checks stack">{SAFETY.map((x) => <li key={x} className="ok"><Icon name="check" size={18} />{t(x)}</li>)}</ul>
        </section>
      </div>

      <section className="faq" aria-labelledby="faq-title">
        <div className="faq-head">
          <h2 id="faq-title">{t('Questions people ask first')}</h2>
          <p className="muted">{t('Short answers to what most people want to know before they start.')}</p>
        </div>
        <div>
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{t(q)}<Icon name="plus" size={18} /></summary>
              <p>{t(a)}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
