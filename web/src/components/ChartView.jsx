import { useState } from 'react';
import Kundli from './Kundli.jsx';
import WesternWheel from './WesternWheel.jsx';
import { useSystem } from '../lib/system.jsx';
import Icon from './Icon.jsx';
import { dms, formatDate, PLANET_GLYPHS, SIGNS } from '../lib/format.js';
import { HOUSE_NAMES, HOUSE_MEANINGS, PLANET_MEANINGS, SIGN_STYLES, ASPECT_MEANINGS } from '../lib/kundli.js';
import { useT } from '../lib/language.jsx';

function Fold({ title, children, open: initial = false }) {
  const [open, setOpen] = useState(initial);
  return (
    <div className="fold">
      <button type="button" className="fold-head" aria-expanded={open} onClick={() => setOpen(!open)}>{title}<Icon name="plus" size={20} /></button>
      {open ? <div className="fold-body msg">{children}</div> : null}
    </div>
  );
}

function Dasha({ dasha }) {
  const t = useT();
  const now = Date.now();
  const current = dasha.mahadashas.find((m) => Date.parse(m.start) <= now && now < Date.parse(m.end));
  const [open, setOpen] = useState(current?.lord ?? null);
  const month = (iso) => formatDate(iso, { month: 'short', year: 'numeric' });
  return (
    <>
      <p className="hint">{t('Counted from the Moon in {0} at birth. Choose a period to see its sub-periods.', [t(dasha.moonNakshatra)])}</p>
      <ol className="dasha">
        {dasha.mahadashas.map((m) => {
          const isCurrent = m === current;
          const isOpen = open === m.lord;
          return (
            <li key={m.lord} className={isCurrent ? 'current' : undefined}>
              <button type="button" className="dasha-row" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : m.lord)}>
                <span className="dasha-lord">{t(m.lord)}</span>
                <span className="dasha-dates">{month(m.start)}{' '}{t('to')}{' '}{month(m.end)}</span>
                {isCurrent ? <span className="tag focus">{t('Now')}</span> : null}
              </button>
              {isOpen ? (
                <ol className="antardasha msg">
                  {m.antardashas.map((a) => {
                    const subNow = Date.parse(a.start) <= now && now < Date.parse(a.end);
                    return (
                      <li key={a.lord} className={subNow ? 'current' : undefined}>
                        <span>{t(m.lord)} / {t(a.lord)}</span>
                        <span className="dasha-dates">{month(a.start)}{' '}{t('to')}{' '}{month(a.end)}</span>
                        {subNow ? <strong>{t('Now')}</strong> : null}
                      </li>
                    );
                  })}
                </ol>
              ) : null}
            </li>
          );
        })}
      </ol>
    </>
  );
}

function VedicPanel({ chart, compact, whose }) {
  const t = useT();
  const v = chart.vedic;
  // The chart and the table are linked: selecting a house marks its grahas in the table,
  // and choosing a graha in the table selects its house in the chart.
  const [inHouse, setInHouse] = useState([]);
  const [focusPlanet, setFocusPlanet] = useState(null);
  const table = (
    <div className="table-wrap">
      <table>
        <thead><tr><th>{t('Graha')}</th><th>{t('Rashi')}</th><th>{t('Degree')}</th><th>{t('Nakshatra')}</th><th>{t('House')}</th><th>{t('Navamsa')}</th></tr></thead>
        <tbody>
          {v.planets.map((p) => (
            <tr key={p.name} className={inHouse.includes(p.name) ? 'hl' : undefined}>
              <th scope="row">
                <button type="button" className="rowlink" onClick={() => setFocusPlanet({ name: p.name, t: Date.now() })}>{t(p.name)}</button>
                {p.retrograde && p.name !== 'Rahu' && p.name !== 'Ketu' ? <span className="retro" title={t('Retrograde')}> R</span> : null}
              </th>
              <td>{t(p.rashi)}</td><td>{dms(p.degreeInRashi)}</td><td>{t('{0}, pada {1}', [t(p.nakshatra), p.pada])}</td><td>{p.house ?? '–'}</td><td>{t(p.navamsaRashi)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="hint">{t('Choose a graha to find it in the chart.')}</p>
    </div>
  );
  return (
    <div className="chart-stack">
      <Kundli vedic={v} views reader="side" whose={whose} label={t('Vedic birth chart (kundli)')} onSelect={(sel) => setInHouse(sel.planets)} focusPlanet={focusPlanet} />
      <div className="chart-details">
        <dl className="facts">
          <div><dt>{t('Rising sign (lagna)')}</dt><dd>{v.lagna ? `${t(v.lagna.rashi)} ${dms(v.lagna.degreeInRashi)}` : t('Needs a birth time')}</dd></div>
          <div><dt>{t('Moon sign')}</dt><dd>{t(v.moonSign)}</dd></div>
          <div><dt>{t('Birth star (nakshatra)')}</dt><dd>{t(v.dasha.moonNakshatra)}</dd></div>
          <div><dt>{t('Ayanamsa')}</dt><dd>{t(v.ayanamsa.name)} {dms(v.ayanamsa.value)}</dd></div>
        </dl>
        {compact ? <Fold title={t('Where every graha sits (for astrologers)')}>{table}</Fold> : <><h3>{t('Where every graha sits')}</h3>{table}</>}
        {compact ? <Fold title={t('The periods of life (dasha timeline)')}><Dasha dasha={v.dasha} /></Fold> : <><h3>{t('The periods of life (dasha timeline)')}</h3><Dasha dasha={v.dasha} /></>}
      </div>
    </div>
  );
}

function WesternPanel({ chart, whose }) {
  const t = useT();
  const w = chart.western;
  // The wheel, the house panel and the table are linked: choosing a house marks its planets in the
  // table, and choosing a planet in the table opens its house.
  const [house, setHouse] = useState(1);
  const sign = (name) => w.planets.find((p) => p.name === name).sign;
  const current = w.houses?.find((h) => h.house === house) ?? null;
  const here = current ? w.planets.filter((p) => p.house === house) : [];
  const cuspSign = current ? Math.floor((((current.cusp % 360) + 360) % 360) / 30) : 0;
  return (
    <div className="chart-stack western">
      <dl className="facts tiles">
        <div><dt>{t('Sun sign')}</dt><dd>{t(sign('Sun'))}</dd></div>
        <div><dt>{t('Moon sign')}</dt><dd>{t(sign('Moon'))}</dd></div>
        <div><dt>{t('Ascendant')}</dt><dd>{w.ascendant ? `${t(w.ascendant.sign)} ${dms(w.ascendant.degreeInSign)}` : t('Needs a birth time')}</dd></div>
        <div><dt>{t('Midheaven')}</dt><dd>{w.midheaven ? `${t(w.midheaven.sign)} ${dms(w.midheaven.degreeInSign)}` : t('Needs a birth time')}</dd></div>
      </dl>
      <div className={current ? 'western-top' : 'western-top alone'}>
        <WesternWheel western={w} label={t('Western birth chart')} selected={current ? house : null} onSelect={setHouse} />
        {current ? (
          <div className="house-reader">
            <div className="house-pills" role="group" aria-label={t('Houses')}>
              {w.houses.map((h) => (
                <button key={h.house} type="button" aria-pressed={h.house === house} className={h.house === house ? 'on' : undefined} onClick={() => setHouse(h.house)}>{h.house}</button>
              ))}
            </div>
            <div className="house-panel" aria-live="polite">
              <div className="house-head"><h3>{t(HOUSE_NAMES[house - 1])}</h3></div>
              <p className="house-sign">{t('This house starts in {0}: {1}.', [t(SIGNS[cuspSign]), t(SIGN_STYLES[cuspSign])])}</p>
              <div className="note">
                <p className="note-label">{t('What this house is about')}</p>
                <p><strong>{t(HOUSE_MEANINGS[house - 1].about)}</strong></p>
              </div>
              <div className="note">
                <p className="note-label">{whose === 'your' ? t('In your chart') : t('In this chart')}</p>
                {here.length ? (
                  <ul>
                    {here.map((p) => (
                      <li key={p.name}>
                        <strong>{t('{0} in {1}', [t(p.name), t(p.sign)])}</strong>{p.retrograde ? <span className="retro"> {t('retrograde')}</span> : null}
                        <span className="muted">: {t(PLANET_MEANINGS[p.name])}</span>
                      </li>
                    ))}
                  </ul>
                ) : <p>{t('No planets sit here. That is common: the sign it starts in sets its style.')}</p>}
              </div>
            </div>
          </div>
        ) : null}
      </div>
      <div className="chart-details wide">
        <h3>{t('Planet positions')}</h3>
        <div className="table-wrap">
          <table className="meanings">
            <thead><tr><th>{t('Planet')}</th><th>{t('Sign')}</th><th>{t('Degree')}</th><th>{t('House')}</th><th>{t('What it shows')}</th></tr></thead>
            <tbody>
              {w.planets.map((p) => (
                <tr key={p.name} className={current && p.house === house ? 'hl' : undefined}>
                  <th scope="row">
                    <span className="glyph" aria-hidden="true">{PLANET_GLYPHS[p.name]}{'︎'}</span>{' '}
                    {p.house ? <button type="button" className="rowlink" onClick={() => setHouse(p.house)}>{t(p.name)}</button> : t(p.name)}
                    {p.retrograde ? <span className="retro" title={t('Retrograde')}> R</span> : null}
                  </th>
                  <td>{t(p.sign)}</td><td>{dms(p.degreeInSign)}</td><td>{p.house ?? '–'}</td>
                  <td className="meaning">{t('Stands for {0}. Here it acts in a way that is {1}.', [t(PLANET_MEANINGS[p.name]), t(SIGN_STYLES[p.signIndex - 1])])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {current ? <p className="hint">{t('Choose a planet to open its house on the wheel.')}</p> : null}
        <h3>{t('Aspects')}</h3>
        <p className="hint">{t('An aspect is the angle between two planets. It shows how the two get along.')}</p>
        {w.aspects.length === 0 ? <p className="muted">{t('No major aspects within orb.')}</p> : (
          <ul className="aspects">
            {w.aspects.map((a) => (
              <li key={`${a.a}-${a.b}`}><span>{t(a.a)} <em>{t(a.type)}</em> {t(a.b)}</span><span className="aspect-meaning">{t(ASPECT_MEANINGS[a.type])}</span><span className="muted">{t('orb')}{' '}{dms(a.orb)}</span></li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/**
 * One calculated chart in both systems.
 * `compact` folds the tables away; `whose` ('your' or 'their') lets the house reading speak about the person's current period.
 */
export default function ChartView({ chart, compact = false, whose = null }) {
  const t = useT();
  const [system, setSystem] = useSystem();
  return (
    <div>
      <div className="pills" role="group" aria-label={t('Astrology system')}>
        {(system === 'vedic' ? [['vedic', t('Vedic')], ['western', t('Western')]] : [['western', t('Western')], ['vedic', t('Vedic')]]).map(([key, name]) => (
          <button key={key} type="button" aria-pressed={system === key} className={system === key ? 'pill on' : 'pill'} onClick={() => setSystem(key)}>{name}</button>
        ))}
      </div>
      {chart.notes?.map((n) => <p key={n} className="notice">{n}</p>)}
      {system === 'vedic' ? <VedicPanel chart={chart} compact={compact} whose={whose} /> : <WesternPanel chart={chart} whose={whose} />}
    </div>
  );
}
