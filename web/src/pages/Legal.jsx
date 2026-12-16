'use client';
import { useState } from 'react';
import { Link } from '../lib/router.jsx';
import { useT, useLanguage } from '../lib/language.jsx';
import { isEnglishBased } from '../../../config/languages.mjs';
import { LEGAL } from '../../../config/legal.mjs';
import { clearDevice } from '../lib/consent.js';

// Terms, Privacy Policy and the Cookie page. They are written in English and are not machine-translated:
// a legal text has to say one thing, so every language reads the same wording.

/** How to reach the people behind the service: the same two ways everywhere they are named. */
function Contact() {
  return <><a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> or <a href={`tel:${LEGAL.phone.replace(/\s/g, '')}`}>{LEGAL.phone}</a></>;
}

function Page({ title, children }) {
  const t = useT();
  const [language] = useLanguage();
  return (
    <div className="prose legal" lang="en">
      <h1>{title}</h1>
      <p className="muted">Version {LEGAL.version}. In effect from {LEGAL.effective}.</p>
      {isEnglishBased(language) ? null : <p className="notice" lang={language}>{t('This page is available in English only.')}</p>}
      {children}
      <nav className="legal-nav" aria-label="Legal pages">
        <Link to="/terms">Terms</Link><Link to="/privacy">Privacy Policy</Link><Link to="/cookies">Cookies</Link><Link to="/about">About vibesettinz</Link>
      </nav>
    </div>
  );
}

export function Terms() {
  return (
    <Page title="Terms of use">
      <p className="lede">These terms are the agreement between you and the operator of vibesettinz. By creating an account or using the service you accept them.</p>

      <h2>1. Who we are</h2>
      <p>The service is run under the name {LEGAL.operator} and is represented by {LEGAL.representative}. You can reach us at <Contact />.</p>

      <h2>2. Who can use vibesettinz</h2>
      <ul>
        <li>You must be at least 18 years old.</li>
        <li>You may hold one account, and the details you give about yourself must be true.</li>
        <li>You must be allowed to use a service like this under the law where you live.</li>
      </ul>

      <h2>3. What the service is, and what it is not</h2>
      <p>vibesettinz draws birth charts in Western and Vedic astrology, explains them in plain words, and shows you people whose charts fit yours.</p>
      <ul>
        <li>Astrology is a tradition. Readings, scores and answers describe tendencies for reflection. They are not predictions, and they are not medical, legal, financial or psychological advice.</li>
        <li>The app calculates the charts. An AI model writes the explanations from those calculations, and its wording can contain mistakes.</li>
        <li>We do not promise that you will meet anyone, or that a person you meet is right for you. A score is a starting point for a conversation, not a judgement of a person.</li>
      </ul>

      <h2>4. Your account</h2>
      <p>Keep your sign-in details to yourself. You are responsible for what is done through your account, including by a family helper you invite. Tell us if you think someone else is using it.</p>

      <h2>5. How to behave</h2>
      <p>You agree not to:</p>
      <ul>
        <li>harass, threaten, insult or pressure anyone, or send sexual content that was not asked for;</li>
        <li>pretend to be someone else, or use photos that are not of you;</li>
        <li>ask other members for money, or advertise or sell anything;</li>
        <li>post anything unlawful, hateful, or that involves a person under 18;</li>
        <li>collect other members' information, or use it outside vibesettinz without their agreement;</li>
        <li>add another person's birth details unless they are happy for you to do so;</li>
        <li>try to break, overload or get around the service or its safety checks.</li>
      </ul>

      <h2>6. Your profile, photos and messages</h2>
      <p>What you write and upload stays yours. You allow us to store it and show it to other signed-in members, as far as needed to run the service. A person on our team checks every photo before others see it, and we may refuse or remove content that breaks these terms.</p>

      <h2>7. Family mode</h2>
      <p>You may invite a family member to help. You choose what they may do, you can see what they did, and you can pause or remove them at any time. A helper acts for you with your permission, and must follow these terms too.</p>

      <h2>8. Meeting people safely</h2>
      <p>We do not run identity or background checks on members. Take the care you would with anyone you meet online: do not send money, keep early meetings in public places, and tell someone you trust. You can block or report a member from any profile or chat.</p>

      <h2>9. Suspending and ending</h2>
      <p>You can delete your account, and everything in it, from your account page at any time. We may suspend or close an account that breaks these terms or puts other members at risk. Where we reasonably can, we tell you why.</p>

      <h2>10. Price and changes to the service</h2>
      <p>vibesettinz is free to use. We may change, add or remove features, and we may stop the service. If we ever introduce paid features, you will be told the price before you are asked to pay.</p>

      <h2>11. Our responsibility</h2>
      <p>We provide the service with reasonable care, but it is offered as it is: we cannot promise it will always be available or free of errors. As far as the law allows, we are not responsible for what members say or do, or for decisions you take because of a reading or a score. Nothing in these terms takes away rights that the law of your country gives you as a consumer.</p>

      <h2>12. Credits</h2>
      <p>Planet positions are calculated with <a href="https://www.astro.com/swisseph/">Swiss Ephemeris</a>. Place names and coordinates come from <a href="https://www.geonames.org/">GeoNames</a> (CC BY 4.0).</p>

      <h2>13. The law that applies</h2>
      <p>If you live in the European Union or the United Kingdom, you keep the protection of the consumer laws of your own country, and you may bring a claim in its courts.</p>

      <h2>14. Changes to these terms</h2>
      <p>When we change these terms in a way that matters, we change the version date above and tell you in the app. If you keep using vibesettinz after that, you accept the new terms. If you do not agree, you can delete your account.</p>
    </Page>
  );
}

export function Privacy() {
  return (
    <Page title="Privacy Policy">
      <p className="lede">This page says what vibesettinz knows about you, why, who can see it, and what you can do about it.</p>

      <h2>1. Who is responsible</h2>
      <p>The service is run under the name {LEGAL.operator} and is represented by {LEGAL.representative}, who decides how your information is used. Contact: <Contact />.</p>

      <h2>2. What we hold</h2>
      <ul>
        <li><strong>Your account.</strong> Your email address, and a password that is stored only in scrambled form. If you sign in with Google, we receive your email address from Google.</li>
        <li><strong>Birth details.</strong> The name, date, time and place of birth for your own chart and for any other chart you save.</li>
        <li><strong>Charts, readings and questions.</strong> The charts worked out from those details, the readings written for you, and the questions you ask with their answers.</li>
        <li><strong>Your Vibe match profile, if you make one.</strong> Your first name, year of birth, gender, who you are interested in, what you are looking for, city, and whatever else you choose to add, such as height, education, work, interests, diet, religion, community, mother tongue, family details and income range. Also your photos.</li>
        <li><strong>What you do.</strong> Likes and passes, matches, messages, blocks and reports, vibe-check links, your filters, and any family helpers with what they did for you.</li>
        <li><strong>If you open a vibe check link without an account.</strong> The birth details you type are used once to work out your score and are not stored. They are saved only if you go on to create an account.</li>
        <li><strong>Settings.</strong> Your language, whether you see Western or Vedic astrology first, and, if you turn alerts on, the address your browser gives us for sending them.</li>
        <li><strong>Technical data.</strong> Our hosting providers process your IP address and basic request data to deliver the site and keep it secure.</li>
      </ul>
      <p>We do not use advertising or tracking, and we do not sell your information.</p>

      <h2>3. Sensitive information</h2>
      <p>Who you are interested in can show your sexual orientation, and a religion or community you add shows your beliefs or background. We hold these only because you choose to give them, and we use them only to show your profile and to find people who fit. You can remove them from your profile, or delete your profile or account, at any time.</p>

      <h2>4. Why we use it</h2>
      <ul>
        <li><strong>To provide the service you asked for:</strong> drawing charts, writing readings, showing and scoring profiles, chat, family help.</li>
        <li><strong>With your consent:</strong> the sensitive information above, and alerts.</li>
        <li><strong>To keep members safe,</strong> which is in everyone's legitimate interest: checking photos, handling reports, limiting abuse.</li>
        <li><strong>To meet legal duties</strong> that apply to us.</li>
      </ul>

      <h2>5. How the AI model is used</h2>
      <p>The app does the astrological calculations itself. To put a reading or an answer into plain words it sends your question, your age and your chart's planet positions to an AI model (Claude, made by Anthropic). It does not send your name, email address, birth date or birth place. The same model puts the daily reading text the app writes into some languages; the app's own menus and labels are written in each language in advance and sent nowhere. Messages between members are not sent to the AI model.</p>

      <h2>6. Who can see what</h2>
      <ul>
        <li><strong>Other signed-in members</strong> see your Vibe match profile and your approved photos. To work out a score, the app also shares the signs of your Sun, Moon, Venus, Mars and rising sign and a few similar chart facts. They never see your date, time or place of birth. Taken together with your age, those signs can let someone who knows astrology estimate your birthday to within a day or two.</li>
        <li><strong>A person you match with</strong> sees the messages you send them.</li>
        <li><strong>Someone you send a vibe check to</strong> sees your first name and your score together, and can see that score before they have an account. The same few chart facts are used to work it out, so send the link only to people you are happy to share that with.</li>
        <li><strong>Members in your city</strong> see how many members live there, as a number only.</li>
        <li><strong>A family helper you invite</strong> sees the people you can meet. They can like or chat for you only if you allow it.</li>
        <li><strong>Our moderators</strong> see profiles, photos and reports. They do not see your birth details, charts, readings or conversations.</li>
      </ul>

      <h2>7. Companies that help us run the service</h2>
      <ul>
        <li><strong>Supabase</strong> holds the database, sign-in and photos, in its Mumbai (India) region.</li>
        <li><strong>Netlify</strong> hosts the website and runs its server code, in the United States.</li>
        <li><strong>Anthropic</strong> provides the AI model described above.</li>
        <li><strong>Google</strong>, only if you sign in with Google, or choose a language whose letters are loaded from Google Fonts (see the Cookies page).</li>
        <li><strong>Your browser's notification service</strong> (run by Apple, Google or Mozilla), only if you turn alerts on.</li>
      </ul>
      <p>This means your information is stored in India and handled in the United States. If you live in the European Union or the United Kingdom, you can ask us for details of the safeguards used when your information is moved: write to <Contact />.</p>

      <h2>8. How long we keep it</h2>
      <p>We keep your information while you have an account. Deleting your account removes your profile, charts, readings, photos, likes and messages. Copies in our providers' backups can take some further time to clear.</p>

      <h2>9. Your rights</h2>
      <p>You can see and correct most of your information in the app, and delete your account from your account page. You can also ask us for a copy of your information, ask us to correct or delete it, ask us to stop or limit a use of it, and withdraw a consent you gave. Write to <Contact />. If you are unhappy with our answer, you can complain to the data protection authority where you live.</p>

      <h2>10. Age</h2>
      <p>vibesettinz is for adults aged 18 and over. We remove accounts that we learn belong to someone younger.</p>

      <h2>11. Security</h2>
      <p>The database is set up so that each person's account can read only what that person is allowed to see, and connections are encrypted. No service can promise perfect security; tell us straight away if you think your account has been misused.</p>

      <h2>12. Changes</h2>
      <p>When this policy changes in a way that matters, we change the version date above and tell you in the app.</p>
    </Page>
  );
}

export function Cookies() {
  const [cleared, setCleared] = useState(false);
  return (
    <Page title="Cookies and what this device remembers">
      <p className="lede">vibesettinz keeps only what it needs to work on your device. It has no advertising, no analytics and no tracking, so there is nothing optional to switch on or off.</p>

      <h2>What is kept on this device</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>What</th><th>Why</th><th>How long</th></tr></thead>
          <tbody>
            <tr><th scope="row">Your sign-in</th><td>Keeps you signed in between visits.</td><td>Until you sign out.</td></tr>
            <tr><th scope="row">Language, and Western or Vedic first</th><td>Opens the app the way you last chose.</td><td>Until you change it or clear it.</td></tr>
            <tr><th scope="row">Your last horoscope sign</th><td>Opens the horoscope on your sign.</td><td>Until you clear it.</td></tr>
            <tr><th scope="row">Copies of pages you opened, and of translated text</th><td>Makes the app load faster.</td><td>Refreshed as you use the app.</td></tr>
            <tr><th scope="row">That you have seen the first-visit notice</th><td>So it is not shown again.</td><td>Until the terms change.</td></tr>
            <tr><th scope="row">The alerts helper</th><td>Shows alerts when the app is closed. Only if you turn alerts on.</td><td>Until you turn alerts off.</td></tr>
          </tbody>
        </table>
      </div>
      <p>These are kept in your browser's storage for this site. They are needed for things you asked the app to do, which is why the law does not require us to ask permission for them.</p>

      <h2>Other companies</h2>
      <ul>
        <li>If you choose to sign in with Google, Google's own sign-in page sets Google's cookies under Google's policy.</li>
        <li>The app's main fonts are served from our own site. If you choose Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam, Punjabi, Russian, Japanese or Korean, the letters for that script are loaded from Google Fonts, so your browser contacts Google.</li>
      </ul>

      <h2>Clear this device</h2>
      <p>This signs you out here and removes everything listed above from this device. It does not delete your account.</p>
      <p><button type="button" className="btn outline" onClick={() => { clearDevice(); setCleared(true); }}>Clear what this device remembers</button></p>
      {cleared ? <p className="notice" role="status">Cleared. This device now remembers nothing about you.</p> : null}
      <p>If we ever add anything optional, such as usage statistics, it will be off until you turn it on here.</p>
    </Page>
  );
}
