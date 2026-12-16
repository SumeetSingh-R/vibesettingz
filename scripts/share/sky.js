// Stars and two chart wheels for the edges of a share picture. The middle is left clear for the words.
(function () {
  let a = 20261216;
  const rand = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const n = (x) => Math.round(x * 10) / 10;
  const spark = (x, y, s) => `M${n(x)} ${n(y - s)}Q${n(x)} ${n(y)} ${n(x + s)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y + s)}Q${n(x)} ${n(y)} ${n(x - s)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y - s)}Z`;
  const svg = document.querySelector('svg.sky');
  let out = '<circle class="wheel" cx="-70" cy="330" r="300" stroke-width="3"/><circle class="wheel" cx="-70" cy="330" r="236" stroke-width="2"/><circle class="wheel" cx="1270" cy="300" r="300" stroke-width="3"/><circle class="wheel" cx="1270" cy="300" r="236" stroke-width="2"/>';
  // A loose grid over the two side strips, so the stars are spread evenly and never bunch up.
  for (const [x0, x1] of [[24, 268], [932, 1176]]) {
    for (let row = 0; row < 7; row += 1) for (let col = 0; col < 3; col += 1) {
      const x = x0 + ((x1 - x0) / 3) * (col + 0.5) + (rand() - 0.5) * 56;
      const y = 40 + (550 / 7) * (row + 0.5) + (rand() - 0.5) * 52;
      const kind = rand();
      if (kind < 0.34) out += `<path class="spark${rand() < 0.3 ? ' warm' : ''}" d="${spark(x, y, 9 + rand() * 9)}"/>`;
      else if (kind < 0.86) out += `<circle class="dot" cx="${n(x)}" cy="${n(y)}" r="${n(3 + rand() * 2.5)}"/>`;
    }
  }
  svg.innerHTML = out;
})();
