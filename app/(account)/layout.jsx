import { AccountOnly } from '../../web/src/shell/guards.jsx';

// Pages for anyone who is signed in.
export const metadata = { robots: { index: false } };
export default function Layout({ children }) { return <AccountOnly>{children}</AccountOnly>; }
