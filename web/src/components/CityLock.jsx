'use client';
import { useState } from 'react';
import { Link } from '../lib/router.jsx';
import { useT } from '../lib/language.jsx';
import { useSystem } from '../lib/system.jsx';
import { siteOrigin } from '../lib/site.js';
import Icon from './Icon.jsx';

/**
 * Vibe match is not open where this person lives yet. Matching needs enough people in one place to be
 * worth opening, so each city opens once a set number of members live there. This screen shows how far
 * along the city is (the real count, never a rounded-up one), how to help it get there, and what is
 * open in the meantime. Only finding new people waits: chats and existing matches are untouched.
 */
export default function CityLock({ status, actingName = null }) {
  const t = useT();
  const [system] = useSystem();
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const { city, count, needed, rank } = status;

  if (!city) {
    return (
      <div className="sheet">
        <h1>{t('Vibe match opens city by city')}</h1>
        <p className="muted">{actingName ? t('{0} has not said where they live yet. Once they add it to their profile, you can see how close their city is to opening.', [actingName]) : t('Add where you live to your profile to see how close your city is to opening.')}</p>
        {actingName ? <Link className="btn" to="/family">{t('Back to family')}</Link> : <Link className="btn" to="/me">{t('Add where I live')}<Icon name="go" size={20} /></Link>}
      </div>
    );
  }

  const left = Math.max(0, needed - count);
  const share = async () => {
    setCopyError(false);
    try { await navigator.clipboard.writeText(siteOrigin()); setCopied(true); } catch { setCopyError(true); }
  };
  const open = [
    ['/today', 'sun', t('Today\'s vibe'), t('A reading for today, made from your own chart.')],
    ['/ask', 'chat', t('Ask your chart'), t('Questions about your life, answered from your chart.')],
    ['/match', 'match', system === 'vedic' ? t('Kundli match') : t('Chart match'), t('Compare any two charts you have saved.')],
    ['/invite', 'heart', t('Vibe check'), t('See how your chart fits with someone you already know.')],
  ];

  return (
    <div className="sheet meet city-lock">
      <div>
        <p className="step">{t('Vibe match')}</p>
        <h1>{t('{0} opens at {1} members', [city, needed])}</h1>
        <p className="muted">{t('Matching is only worth opening when enough people near you have joined. When {0} reaches {1} members, Vibe match opens for everyone there.', [city, needed])}</p>
      </div>

      <div className="card city-count">
        <p className="city-number"><strong>{count}</strong><span>{t('of {0} members in {1}', [needed, city])}</span></p>
        <span className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={needed} aria-valuenow={Math.min(count, needed)} aria-label={t('{0} of {1} members in {2}', [count, needed, city])}>
          <span style={{ width: `${Math.min(100, (count / needed) * 100)}%` }} />
        </span>
        <p className="hint">{left === 1 ? t('1 more to go.') : t('{0} more to go.', [left])} {t('This is the real number of members, and it moves as people join.')}</p>
        {rank && !actingName ? <p className="city-rank"><span className="tag">{t('Founding member')}</span><span>{t('You are member number {0} in {1}.', [rank, city])}</span></p> : null}
      </div>

      {actingName ? (
        <p className="notice">{t('{0} can bring this closer by inviting people they know in {1}.', [actingName, city])}</p>
      ) : (
        <div className="city-actions">
          <p><strong>{t('Know someone in {0}? Each person who joins brings it closer.', [city])}</strong></p>
          <Link className="btn" to="/invite"><Icon name="heart" size={20} />{t('Invite someone with a vibe check')}</Link>
          <button type="button" className="btn outline" onClick={share}>{copied ? t('Link copied') : t('Copy a link to vibesettinz')}</button>
          {copyError ? <p className="error" role="alert">{t('Copying did not work. Select the link and copy it yourself.')} {siteOrigin()}</p> : null}
        </div>
      )}

      {actingName ? null : (
        <section aria-labelledby="open-now-title">
          <h2 id="open-now-title">{t('Open to you now')}</h2>
          <ul className="open-now">
            {open.map(([to, icon, title, about]) => (
              <li key={to}><Link to={to}><span className="open-icon" aria-hidden="true"><Icon name={icon} size={22} /></span><span><strong>{title}</strong><span className="hint">{about}</span></span><Icon name="go" size={20} /></Link></li>
            ))}
          </ul>
        </section>
      )}

      <p className="private"><Icon name="lock" size={18} />{actingName ? t('Chats and matches {0} already has stay open.', [actingName]) : t('Your chats and the matches you already have stay open.')}</p>
    </div>
  );
}
