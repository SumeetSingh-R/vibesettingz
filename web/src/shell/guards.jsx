'use client';
// The checks a group of pages shares, as layouts: see the (account), (member) and (family) folders in /app.
import { Private, NeedsProfile } from './Shell.jsx';
import { Acting } from '../lib/acting.jsx';

/** Signed-in visitors only. */
export function AccountOnly({ children }) { return <Private>{children}</Private>; }
/** Signed in, with their own birth details saved. */
export function MemberOnly({ children }) { return <Private><NeedsProfile>{children}</NeedsProfile></Private>; }
/** A family helper acting for the person named in the address. */
export function FamilyHelper({ children }) { return <Private><Acting>{children}</Acting></Private>; }
