// Words the public pages show to search engines and in link previews.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || 'https://www.vibesettinz.com';
export const SITE_NAME = 'vibesettinz';
export const TAGLINE = 'Read your birth chart. Meet people who fit it.';
export const DESCRIPTION = 'vibesettinz draws your birth chart, explains it in plain words, gives you a reading for each day, and shows you people whose charts fit yours. Western and Vedic astrology. Free to use.';
export const SIGN_NAMES = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
export const signSlug = (name) => name.toLowerCase();

// ---------- link previews ----------
// When a link is pasted into a chat or a post, the app there draws a card from these: a title, a line
// of description and a picture. The pictures are drawn by scripts/build-share-images.mjs, 1200 x 630,
// with everything that matters inside the middle square, because many apps crop to a square.
// A picture that changes gets a new file name: apps keep the old one for a long time otherwise.
export const SHARE_LINE = 'Your birth chart in plain words, a reading for each day, and people whose charts fit yours. Western and Vedic astrology. Free to use.';
export const SHARE_IMAGES = {
  home: { url: '/share-home.jpg', width: 1200, height: 630, type: 'image/jpeg', alt: 'vibesettinz. Read your birth chart. Meet people who fit it.' },
  vibe: { url: '/share-vibe.jpg', width: 1200, height: 630, type: 'image/jpeg', alt: 'Check your vibe. See how your two charts fit.' },
};

/**
 * What one page says about itself, to search engines and to the apps that draw a card for its link.
 *  - title: the page's own title (the site name is added to the browser tab, not to the card)
 *  - path: the page's address, for the canonical link and the card's link
 *  - image: which picture the card shows ('home' or 'vibe')
 *  - index: false for a page that should not be listed by search engines
 * A page's card settings replace the site-wide ones whole, so every part is given here each time.
 */
export function pageMeta({ title, description = DESCRIPTION, path, image = 'home', cardTitle = title ?? TAGLINE, cardLine = title ? description : SHARE_LINE, index = true }) {
  const picture = SHARE_IMAGES[image] ?? SHARE_IMAGES.home;
  return {
    ...(title ? { title } : {}),
    description,
    ...(index ? { alternates: { canonical: path } } : { robots: { index: false } }),
    openGraph: { type: 'website', siteName: SITE_NAME, title: cardTitle, description: cardLine, url: path, images: [picture] },
    twitter: { card: 'summary_large_image', title: cardTitle, description: cardLine, images: [{ url: picture.url, alt: picture.alt }] },
  };
}
