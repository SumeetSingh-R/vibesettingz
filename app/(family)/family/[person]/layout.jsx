import { FamilyHelper } from '../../../../web/src/shell/guards.jsx';

// Pages a family helper sees while acting for the person named in the address.
export const metadata = { robots: { index: false } };
export default function Layout({ children }) { return <FamilyHelper>{children}</FamilyHelper>; }
