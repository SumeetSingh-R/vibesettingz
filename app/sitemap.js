import { SITE_URL, SIGN_NAMES, signSlug } from '../web/src/lib/seo.mjs';

export default function sitemap() {
  const page = (path, changeFrequency, priority) => ({ url: `${SITE_URL}${path}`, changeFrequency, priority });
  return [
    page('/', 'daily', 1),
    page('/horoscope', 'daily', 0.9),
    ...SIGN_NAMES.map((name) => page(`/horoscope/${signSlug(name)}`, 'daily', 0.8)),
    page('/about', 'monthly', 0.5),
    page('/terms', 'yearly', 0.2),
    page('/privacy', 'yearly', 0.2),
    page('/cookies', 'yearly', 0.2),
  ];
}
