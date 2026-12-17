// Pages whose address carries a name (a sign, a pair of signs). On the live site the server reads the
// name and hands the page what it needs (see /app); in the prototype these two do the same job.
import { useParams } from '../lib/router.jsx';
import Horoscope from '../pages/Horoscope.jsx';
import Compatibility from '../pages/Compatibility.jsx';
import { NotFound } from '../shell/Shell.jsx';
import { SIGNS } from '../lib/format.js';
import { pairBySlug } from '../lib/pairs.mjs';
import generated from './generated.json';

export function SignPage() {
  const n = SIGNS.findIndex((name) => name.toLowerCase() === useParams().sign) + 1;
  if (!n) return <NotFound />;
  return <Horoscope sign={n} more={generated.week?.[n] ?? null} />;
}

export function PairPage() {
  return <Compatibility pair={pairBySlug(useParams().pair)} />;
}
