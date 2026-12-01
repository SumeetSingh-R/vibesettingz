'use client';
// The live site's frame running on the prototype's stand-in backend. Only used when the site is built
// with DEMO=1, to click through every screen under Next.js without real accounts. The order of the
// first two lines matters: the stand-in backend goes in before anything that talks to a server.
import './boot.js';
import './patch.js';
import ClientRoot from '../shell/ClientRoot.jsx';
import DemoBar from './DemoBar.jsx';
import { useHydrated } from '../lib/hydration.js';

/** The strip reads this device's sample world, so it only appears once the page is running in the browser. */
function Strip() { return useHydrated() ? <DemoBar /> : null; }

export default function NextDemoRoot({ children }) {
  return <ClientRoot overlay={<Strip />}>{children}</ClientRoot>;
}
