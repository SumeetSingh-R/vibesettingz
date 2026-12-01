import { MemberOnly } from '../../web/src/shell/guards.jsx';

// Pages read from the member's own chart: signed in, with birth details saved.
export const metadata = { robots: { index: false } };
export default function Layout({ children }) { return <MemberOnly>{children}</MemberOnly>; }
