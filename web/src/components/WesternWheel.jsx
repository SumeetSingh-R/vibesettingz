import { SIGN_GLYPHS, PLANET_GLYPHS, SIGNS } from '../lib/format.js';
import { useT } from '../lib/language.jsx';
import { HOUSE_NAMES } from '../lib/kundli.js';
import { spreadSymbols } from '../lib/wheel.js';

const C = 200;
const rad = Math.PI / 180;
const SYMBOL_RING = 128;

/**
 * The Western chart wheel. With `onSelect`, each house is a button: choosing one calls onSelect(house)
 * and `selected` marks it, so a panel beside the wheel can explain it.
 */
export default function WesternWheel({ western, label, selected = null, onSelect = null }) {
  const t = useT();
  const asc = western.ascendant ? western.ascendant.longitude : 0;
  // The ascendant sits at 9 o'clock and the zodiac runs anticlockwise.
  const point = (lon, r) => {
    const a = (180 + (lon - asc)) * rad;
    return [C + r * Math.cos(a), C - r * Math.sin(a)];
  };
  const line = (lon, r1, r2) => {
    const [x1, y1] = point(lon, r1);
    const [x2, y2] = point(lon, r2);
    return `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };

  // One slice of the wheel per house, from its cusp to the next, for choosing and highlighting.
  const span = (h) => (((western.houses[h.house % 12].cusp - h.cusp) % 360) + 360) % 360;
  const slice = (h) => {
    const end = h.cusp + span(h);
    const [ax, ay] = point(h.cusp, 158); const [bx, by] = point(end, 158);
    const [cx, cy] = point(end, 62); const [dx, dy] = point(h.cusp, 62);
    const f = (n) => n.toFixed(1);
    return `M${f(ax)} ${f(ay)}A158 158 0 0 0 ${f(bx)} ${f(by)}L${f(cx)} ${f(cy)}A62 62 0 0 1 ${f(dx)} ${f(dy)}Z`;
  };
  const pick = onSelect && western.houses ? onSelect : null;

  // Symbols are fanned out where planets sit close together, so they never overlap.
  const sorted = [...western.planets].sort((a, b) => a.longitude - b.longitude);
  const drawn = spreadSymbols(sorted.map((p) => p.longitude));

  const summary = western.planets.map((p) => t('{0} in {1}', [t(p.name), t(p.sign)])).join(', ');

  return (
    <figure className="wheel">
      <svg viewBox="0 0 400 400" role={pick ? 'group' : 'img'} aria-label={`${label ?? t('Birth chart wheel')}. ${summary}`} className={pick ? 'pickable' : undefined}>
        <circle cx={C} cy={C} r="192" className="wheel-outer" />
        <circle cx={C} cy={C} r="158" className="wheel-ring" />
        <circle cx={C} cy={C} r="62" className="wheel-core" />
        {SIGNS.map((name, i) => {
          const [x, y] = point(i * 30 + 15, 175);
          return (
            <g key={name}>
              <path d={line(i * 30, 158, 192)} className="wheel-sign-line" />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className="wheel-sign">{SIGN_GLYPHS[i]}</text>
            </g>
          );
        })}
        {western.houses && (pick || selected) ? western.houses.map((h) => (
          <path key={`s${h.house}`} d={slice(h)} className={h.house === selected ? 'wheel-slice on' : 'wheel-slice'}
            {...(pick ? { role: 'button', tabIndex: 0, 'aria-pressed': h.house === selected, 'aria-label': t(HOUSE_NAMES[h.house - 1]),
              onClick: () => pick(h.house), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(h.house); } } } : {})} />
        )) : null}
        {western.houses?.map((h) => {
          const next = western.houses[h.house % 12].cusp;
          const mid = h.cusp + ((((next - h.cusp) % 360) + 360) % 360) / 2;
          const [x, y] = point(mid, 76);
          const angular = [1, 4, 7, 10].includes(h.house);
          return (
            <g key={h.house}>
              <path d={line(h.cusp, 62, 158)} className={angular ? 'wheel-cusp angular' : 'wheel-cusp'} />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className="wheel-house">{h.house}</text>
            </g>
          );
        })}
        {sorted.map((p, i) => {
          const [x, y] = point(drawn[i], SYMBOL_RING);
          const [tx, ty] = point(p.longitude, 151);
          const [lx, ly] = point(drawn[i], SYMBOL_RING + 13);
          const moved = Math.abs(((drawn[i] - p.longitude + 540) % 360) - 180) > 0.5;
          return (
            <g key={p.name}>
              <path d={line(p.longitude, 151, 158)} className="wheel-tick" />
              {moved ? <path d={`M${tx.toFixed(1)} ${ty.toFixed(1)}L${lx.toFixed(1)} ${ly.toFixed(1)}`} className="wheel-leader" /> : null}
              {p.name === 'Sun' ? (
                // The Sun is drawn, not typed: a ring with a dot is the one symbol the symbol font lacks.
                <g className="wheel-sun">
                  <title>{t('{0} in {1}', [t(p.name), t(p.sign)])}</title>
                  <circle cx={x} cy={y} r="8" /><circle cx={x} cy={y} r="7" /><circle cx={x} cy={y} r="1.8" />
                </g>
              ) : (
                <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className="wheel-planet">
                  {PLANET_GLYPHS[p.name]}{'︎'}
                  <title>{t('{0} in {1}', [t(p.name), t(p.sign)])}{p.retrograde ? ` (${t('retrograde')})` : ''}</title>
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <figcaption>
        {western.ascendant ? <>{t('The ascendant is on the left. Inner numbers are houses (Placidus).')}{pick ? ` ${t('Choose a house to read what it means.')}` : ''}</> : t('Birth time unknown, so houses and the ascendant are left out and Aries starts on the left.')}
      </figcaption>
    </figure>
  );
}
