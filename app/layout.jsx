import '../web/src/fonts.css';
import '../web/src/styles.css';
// '#app-root' is ClientRoot on the real site and the stand-in version in a DEMO build (next.config.mjs).
import Root from '#app-root';
import { SITE_URL, SITE_NAME, TAGLINE, DESCRIPTION, SHARE_LINE, SHARE_IMAGES, ORGANIZATION, jsonLd } from '../web/src/lib/seo.mjs';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: read your birth chart, meet people who fit it`, template: `%s | ${SITE_NAME}` },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  manifest: '/manifest.webmanifest',
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }], apple: '/apple-touch-icon.png' },
  // The card a link gets when it is shared. Public pages give their own (pageMeta in seo.mjs); every other page falls back to this one.
  openGraph: { type: 'website', siteName: SITE_NAME, title: TAGLINE, description: SHARE_LINE, images: [SHARE_IMAGES.home] },
  twitter: { card: 'summary_large_image', title: TAGLINE, description: SHARE_LINE, images: [{ url: SHARE_IMAGES.home.url, alt: SHARE_IMAGES.home.alt }] },
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#E9DBF8' };

// Pages are written on the server in English and Western-first. A returning visitor whose saved
// language or system differs would see that version for a moment before their own takes over, so for
// them the page is kept out of sight until it has (see ClientRoot). Nothing here is sent anywhere.
const BOOT = "try{var d=document.documentElement,l=localStorage.getItem('reading.language'),s=localStorage.getItem('astro.system'),z=Intl.DateTimeFormat().resolvedOptions().timeZone;if((l&&l!=='en')||s==='vedic'||(!s&&(z==='Asia/Kolkata'||z==='Asia/Calcutta'))){d.classList.add('boot');setTimeout(function(){d.classList.remove('boot')},4000)}}catch(e){}";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        {/* Tells an AI assistant reading any page where the site's guide for it is (llmstxt.org). */}
        <link rel="describedby" href="/llms.txt" />
        {/* Who the site is, for search engines. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ORGANIZATION) }} />
      </head>
      <body><Root>{children}</Root></body>
    </html>
  );
}
