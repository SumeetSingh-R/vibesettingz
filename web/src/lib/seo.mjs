// Words the public pages show to search engines and in link previews.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || 'https://astro-book-app.netlify.app';
export const SITE_NAME = 'vibesettinz';
export const TAGLINE = 'Read your birth chart. Meet people who fit it.';
export const DESCRIPTION = 'vibesettinz draws your birth chart, explains it in plain words, gives you a reading for each day, and shows you people whose charts fit yours. Western and Vedic astrology. Free to use.';
export const SIGN_NAMES = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
export const signSlug = (name) => name.toLowerCase();
