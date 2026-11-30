import { SIGN_GLYPHS, PLANET_GLYPHS, SIGNS } from '../lib/format.js';
import { useT } from '../lib/language.jsx';
import { HOUSE_NAMES } from '../lib/kundli.js';

const C = 200;
const rad = Math.PI / 180;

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

  // Stagger planets that sit close together so their symbols don't overlap.
  const sorted = [...western.planets].sort((a, b) => a.longitude - b.longitude);
  const radii = [];
  sorted.forEach((p, i) => {
    let level = 0;
    for (let k = i - 1; k >= 0 && k >= i - 3; k--) {
      if (p.longitude - sorted[k].longitude < 9 && radii[k] === level) level = (level + 1) % 3;
    }
    radii.push(level);
  });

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
          const r = 138 - radii[i] * 22;
          const [x, y] = point(p.longitude, r);
          return (
            <g key={p.name}>
              <path d={line(p.longitude, 152, 158)} className="wheel-tick" />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className="wheel-planet">
                {PLANET_GLYPHS[p.name]}{'︎'}
                <title>{t('{0} in {1}', [t(p.name), t(p.sign)])}{p.retrograde ? ` (${t('retrograde')})` : ''}</title>
              </text>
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
