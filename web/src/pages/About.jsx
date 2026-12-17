'use client';
import { Link } from '../lib/router.jsx';
import { useT } from '../lib/language.jsx';
import { LEGAL } from '../../../config/legal.mjs';

export default function About() {
  const t = useT();
  return (
    <div className="prose">
      <h1>{t('About vibesettinz')}</h1>
      <p className="lede">{t('Read your own birth chart, and meet people whose charts fit yours.')}</p>
      <h2>{t('How your readings are made')}</h2>
      <p>{t('vibesettinz first calculates your chart from your birth details: where each planet stood, your houses, and the periods of your life. An AI model then turns those facts into plain words. It only explains; it never does the calculating.')}</p>
      <h2>{t('What to expect from it')}</h2>
      <p>{t('Readings and answers describe tendencies, not certainties. Timing is given as ranges of months that tradition reads as supportive, never as a date or a promise. For health, legal or money decisions, please speak to a qualified professional.')}</p>
      <h2>{t('Your privacy')}</h2>
      <p>{t('Your profile and saved charts are visible only to you. When you ask a question, your question, your age and your chart positions are sent to the AI model. Your name, email, birth date and birth place are not.')}</p>
      <p>{t('If you set up a Vibe match profile, other signed-in people see what you put on it and your approved photos. They never see your date, time or place of birth.')}</p>
      <p>{t('If you invite a family member to help, they see the people you can meet. They can like or chat for you only if you allow it, you see everything they do, and you can stop it at any time.')}</p>
      <p>{t('You can delete your account, and everything in it, from your profile page at any time.')}</p>
      <h2>{t('Who runs vibesettinz')}</h2>
      {/* The same name and email as the Terms give. Nothing more is published here. */}
      <p>{t('vibesettinz is run under its own name and is represented by {0}.', [LEGAL.representative])} {t('For any question about the service or your details, write to:')} <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a></p>
      <h2>{t('Credits')}</h2>
      <p>{t('Planet positions are calculated with Swiss Ephemeris, using the Lahiri ayanamsa for Vedic charts. Place names and coordinates come from GeoNames (CC BY 4.0).')}</p>
      <p><Link to="/terms">{t('Terms')}</Link>{' · '}<Link to="/privacy">{t('Privacy')}</Link>{' · '}<Link to="/cookies">{t('Cookies')}</Link></p>
      <p><Link className="btn outline" to="/">{t('Back to the home page')}</Link></p>
    </div>
  );
}
