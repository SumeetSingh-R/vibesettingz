import '../web/src/fonts.css';
import '../web/src/styles.css';
import ClientRoot from '../web/src/shell/ClientRoot.jsx';
import { SITE_URL, SITE_NAME, TAGLINE, DESCRIPTION } from '../web/src/lib/seo.mjs';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: read your birth chart, meet people who fit it`, template: `%s | ${SITE_NAME}` },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  manifest: '/manifest.webmanifest',
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }], apple: '/apple-touch-icon.png' },
  openGraph: { type: 'website', siteName: SITE_NAME, title: SITE_NAME, description: TAGLINE, images: ['/share.png'] },
  twitter: { card: 'summary_large_image' },
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#E9DBF8' };

// Pages are written on the server in English and Western-first. A returning visitor whose saved
// language or system differs would see that version for a moment before their own takes over, so for
// them the page is kept out of sight until it has (see ClientRoot). Nothing here is sent anywhere.
const BOOT = "try{var d=document.documentElement,l=localStorage.getItem('reading.language'),s=localStorage.getItem('astro.system'),z=Intl.DateTimeFormat().resolvedOptions().timeZone;if((l&&l!=='en')||s==='vedic'||(!s&&(z==='Asia/Kolkata'||z==='Asia/Calcutta'))){d.classList.add('boot');setTimeout(function(){d.classList.remove('boot')},4000)}}catch(e){}";

export default async function RootLayout({ children }) {
  // DEMO=1 builds the same site on the prototype's stand-in backend, for testing every screen without accounts.
  const Root = process.env.DEMO === '1' ? (await import('../web/src/demo/NextDemoRoot.jsx')).default : ClientRoot;
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: BOOT }} /></head>
      <body><Root>{children}</Root></body>
    </html>
  );
}
