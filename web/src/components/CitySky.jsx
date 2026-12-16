'use client';
import { useMemo } from 'react';

// The picture on the locked-city screen: the sky over the city, with one star for every member the city
// needs. A star lights when a member joins, so the picture is the count itself, not decoration, and it
// always shows the real number. The viewer's own star wears a ring. Each city gets its own sky and
// skyline, drawn the same way every time from its name.

const W = 480;
const SKY = 168; // the stars sit above this line, the rooftops below it
const H = 236;

/** Numbers that look random but are always the same for the same word. */
function seeded(word) {
  let h = 1779033703 ^ word.length;
  for (const ch of word) { h = Math.imul(h ^ ch.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n1 = (x) => Math.round(x * 10) / 10;

/** A four-pointed star with drawn-in sides, centred on a point. */
const sparkle = (x, y, s) => `M${n1(x)} ${n1(y - s)}Q${n1(x)} ${n1(y)} ${n1(x + s)} ${n1(y)}Q${n1(x)} ${n1(y)} ${n1(x)} ${n1(y + s)}Q${n1(x)} ${n1(y)} ${n1(x - s)} ${n1(y)}Q${n1(x)} ${n1(y)} ${n1(x)} ${n1(y - s)}Z`;

function build(city, needed) {
  const rand = seeded(String(city).toLowerCase());
  // Stars: one per place, spread over a loose grid so the sky fills evenly, in the order members join.
  const cols = Math.max(4, Math.ceil(Math.sqrt(needed * 2)));
  const rows = Math.ceil(needed / cols);
  const cw = (W - 32) / cols;
  const ch = (SKY - 28) / rows;
  const cells = Array.from({ length: cols * rows }, (_, i) => i);
  for (let i = cells.length - 1; i > 0; i -= 1) { const j = Math.floor(rand() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
  const stars = cells.slice(0, needed).map((cell) => ({
    x: 16 + (cell % cols) * cw + cw / 2 + (rand() - 0.5) * cw * 0.6,
    y: 16 + Math.floor(cell / cols) * ch + ch / 2 + (rand() - 0.5) * ch * 0.6,
    s: 4.6 + rand() * 2.2,
  }));
  // Rooftops: two rows of plain blocks, a few with a dome or a stepped top. No real building is drawn.
  const row = (base, low, high) => {
    const parts = [];
    for (let x = -6; x < W;) {
      const w = 20 + rand() * 30;
      const h = low + rand() * (high - low);
      const top = base - h;
      const kind = rand();
      let d = `M${n1(x)} ${H}V${n1(top)}`;
      if (kind < 0.18) d += `A${n1(w / 2)} ${n1(w / 2.4)} 0 0 1 ${n1(x + w)} ${n1(top)}`; // a dome
      else if (kind < 0.36) d += `H${n1(x + w * 0.3)}V${n1(top - 9)}H${n1(x + w * 0.7)}V${n1(top)}H${n1(x + w)}`; // a stepped top
      else d += `H${n1(x + w)}`;
      parts.push(`${d}V${H}Z`);
      x += w + rand() * 5;
    }
    return parts.join('');
  };
  return { stars, far: row(H, 34, 66), near: row(H, 14, 40) };
}

export default function CitySky({ city, count, needed, rank = null, label }) {
  const sky = useMemo(() => build(city, needed), [city, needed]);
  const lit = Math.min(count, needed);
  const mine = rank && rank <= lit ? rank - 1 : -1;
  return (
    <svg className="city-sky" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} preserveAspectRatio="xMidYMax slice">
      <g className="sky-off">{sky.stars.slice(lit).map((s, i) => <circle key={i} cx={n1(s.x)} cy={n1(s.y)} r="2.1" />)}</g>
      <g className="sky-on">
        {sky.stars.slice(0, lit).map((s, i) => (i === mine ? null : <path key={i} d={sparkle(s.x, s.y, s.s)} style={{ animationDelay: `${Math.min(i * 9, 1300)}ms` }} />))}
      </g>
      {mine >= 0 ? (
        <g className="sky-you">
          <circle cx={n1(sky.stars[mine].x)} cy={n1(sky.stars[mine].y)} r="11.5" />
          <path d={sparkle(sky.stars[mine].x, sky.stars[mine].y, 7.5)} />
        </g>
      ) : null}
      <path className="sky-far" d={sky.far} />
      <path className="sky-near" d={sky.near} />
    </svg>
  );
}
