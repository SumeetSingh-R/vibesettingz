// vibesettinz on Next.js. Pages live in /app; the screens they show live in /web/src.
/** @type {import('next').NextConfig} */
const config = {
  // DEMO=1 builds the site on the prototype's stand-in backend (see app/layout.jsx), into its own folder.
  distDir: process.env.DEMO === '1' ? '.next-demo' : '.next',
  // What wraps every page. The real site gets the real one; the sample people and stand-in backend are
  // only ever part of a DEMO build, so a production build neither needs nor ships them.
  turbopack: { resolveAlias: { '#app-root': process.env.DEMO === '1' ? './web/src/demo/NextDemoRoot.jsx' : './web/src/shell/ClientRoot.jsx' } },
  // Swiss Ephemeris reads its .wasm and .data files from disk next to its own code, and web-push
  // loads its parts at run time, so both stay ordinary Node modules instead of being bundled.
  serverExternalPackages: ['swisseph-wasm', 'web-push'],
  // ...and those ephemeris files must travel with every server route that calculates a chart.
  outputFileTracingIncludes: { '/**': ['./node_modules/swisseph-wasm/wasm/**'] },
  async redirects() {
    return [{ source: '/matches', destination: '/chats', permanent: false }];
  },
  async headers() {
    // The service worker must always be the newest one.
    return [{ source: '/sw.js', headers: [{ key: 'cache-control', value: 'no-cache' }] }];
  },
};
export default config;
