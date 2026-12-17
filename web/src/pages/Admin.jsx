'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { useRemembered, forget } from '../lib/cache.js';
import { useAuth } from '../shell/Shell.jsx';
import { formatDate } from '../lib/format.js';
import AdminPhotos from './AdminPhotos.jsx';
import { deleteAccount } from '../lib/photos.js';
import { api } from '../lib/api.js';
import { makePushKeys, sendCityPush } from '../lib/push.js';
import { ListSkeleton } from '../components/Skeleton.jsx';
import { Segmented } from '../components/controls.jsx';
import { Link } from '../lib/router.jsx';

// The admin portal is a staff tool, so its own text is in English only.
// Access is decided by the database (the meet_admins table), not by this page.

/** The signed-in person's admin role: 'owner', 'reviewer', or false. Null while loading. */
export function useAdminRole(userId) {
  return useRemembered(userId ? `adminRole:${userId}` : null, async () => (await supabase.rpc('meet_admin_role')).data ?? false, { maxAge: 5 * 60 * 1000 }).data;
}
const call = async (name, args) => {
  const { data, error } = await supabase.rpc(name, args);
  if (error) throw new Error(error.message || 'That did not work. Try again.');
  return data;
};

function Overview() {
  const { data, error } = useRemembered('admin:overview', () => call('admin_overview'), { maxAge: 0 });
  if (error) return <p className="error" role="alert">{error}</p>;
  if (!data) return <ListSkeleton label="Loading…" />;
  const stats = [
    ['Accounts', data.accounts, `${data.new_this_week} new this week`], ['Vibe match profiles', data.profiles, `${data.discoverable} visible in Discover`],
    ['Photos to review', data.photos_pending, `${data.photos_approved} approved, ${data.photos_rejected} rejected`], ['Likes', data.likes, `${data.matches} mutual matches`],
    ['Suspended profiles', data.suspended, 'Hidden from Vibe match by an admin'], ['Charts saved', data.charts_saved, `${data.questions_asked} questions asked`],
  ];
  return <ul className="stats">{stats.map(([label, value, note]) => <li key={label} className="card"><p className="note-label">{label}</p><p className="stat">{value}</p><p className="hint">{note}</p></li>)}</ul>;
}

const DELETE_ERRORS = { 'delete:admin': 'This person is on the admin team. Remove them from the team first, then delete the account.', 'delete:self': 'To delete your own account, use your profile page.' };

function People({ owner }) {
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [reasonFor, setReasonFor] = useState(null);
  const [reason, setReason] = useState('');
  const [error, setError] = useState(null);
  const [deleteFor, setDeleteFor] = useState(null);
  const [busy, setBusy] = useState(false);
  const people = useRemembered(`admin:people:${query}`, () => call('admin_people', { p_search: query }), { maxAge: 0 });

  async function suspend(person, on) {
    setError(null);
    try {
      await call('admin_set_suspended', { p_user: person.user_id, p_on: on, p_reason: on ? reason : '' });
      people.set((list) => list.map((p) => (p.user_id === person.user_id ? { ...p, suspended: on, reason: on ? reason : '' } : p)));
      setReasonFor(null);
      setReason('');
    } catch (e) { setError(e.message); }
  }

  // Owners only. Removes the sign-in and everything that belongs to it; the database checks the role again.
  async function remove(person) {
    setError(null);
    setBusy(true);
    try {
      await deleteAccount('admin_delete_account', { p_user: person.user_id }, person.user_id);
      people.set((list) => list.filter((p) => p.user_id !== person.user_id));
      setDeleteFor(null);
    } catch (e) { setError(DELETE_ERRORS[e.message] ?? 'The account could not be deleted. Try again.'); } finally { setBusy(false); }
  }

  return (
    <>
      <form className="admin-search" onSubmit={(e) => { e.preventDefault(); setQuery(search.trim()); }}>
        <label className="visually-hidden" htmlFor="admin-search">Search people</label>
        <input id="admin-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={owner ? 'Search by name, city or email' : 'Search by name or city'} />
        <button type="submit" className="btn small">Search</button>
      </form>
      {error || people.error ? <p className="error" role="alert">{error ?? people.error}</p> : null}
      {!people.data && !people.error ? <ListSkeleton label="Loading…" /> : null}
      {people.data?.length === 0 ? <p className="notice">No profiles found.</p> : null}
      <ul className="meet-list">
        {(people.data ?? []).map((p) => (
          <li key={p.user_id} className="card admin-row">
            <div>
              <p><strong>{p.display_name}, {p.age}</strong> <span className="hint">{[p.gender, p.city, p.looking_for.replace('_', ' ')].filter(Boolean).join(' · ')}</span></p>
              <p className="hint">{owner && p.email ? `${p.email} · ` : ''}Joined {formatDate(p.created_at)} · {p.photos} {p.photos === 1 ? 'photo' : 'photos'}{p.photos_pending ? `, ${p.photos_pending} to review` : ''}</p>
              <p className="pills">
                {p.suspended ? <span className="tag">Suspended{p.reason ? `: ${p.reason}` : ''}</span> : null}
                {!p.discoverable ? <span className="tag plain">Paused by the person</span> : null}
              </p>
              {reasonFor === p.user_id ? (
                <form className="admin-search" onSubmit={(e) => { e.preventDefault(); suspend(p, true); }}>
                  <label className="visually-hidden" htmlFor={`reason-${p.user_id}`}>Reason, shown to the person</label>
                  <input id={`reason-${p.user_id}`} value={reason} onChange={(e) => setReason(e.target.value)} maxLength={300} placeholder="Reason, shown to the person" />
                  <button type="submit" className="btn small danger">Suspend</button>
                  <button type="button" className="link" onClick={() => setReasonFor(null)}>Cancel</button>
                </form>
              ) : null}
              {owner && deleteFor === p.user_id ? (
                <div className="admin-confirm" role="group" aria-label={`Delete ${p.display_name}'s account`}>
                  <p><strong>Delete {p.display_name}'s account for good?</strong> Their profile, photos, matches, chats, charts and sign-in are removed. This cannot be undone.</p>
                  <div className="admin-actions">
                    <button type="button" className="btn small danger" disabled={busy} onClick={() => remove(p)}>{busy ? 'Deleting…' : 'Delete for good'}</button>
                    <button type="button" className="link" onClick={() => setDeleteFor(null)}>Cancel</button>
                  </div>
                </div>
              ) : owner && reasonFor !== p.user_id ? <button type="button" className="link quiet" onClick={() => { setDeleteFor(p.user_id); setError(null); }}>Delete account</button> : null}
            </div>
            {p.suspended ? <button type="button" className="btn small outline" onClick={() => suspend(p, false)}>Restore</button>
              : reasonFor === p.user_id ? null : <button type="button" className="btn small danger" onClick={() => { setReasonFor(p.user_id); setReason(''); }}>Suspend</button>}
          </li>
        ))}
      </ul>
    </>
  );
}

const REPORT_REASONS = { fake: 'Fake profile', photos: 'Unsuitable photos', abusive: 'Rude or abusive messages', money: 'Asking for money', other: 'Something else' };
function Reports() {
  const reports = useRemembered('admin:reports', () => call('admin_reports'), { maxAge: 0 });
  const [error, setError] = useState(null);
  async function act(report, suspend) {
    setError(null);
    try {
      if (suspend) await call('admin_set_suspended', { p_user: report.reported_id, p_on: true, p_reason: `Reported: ${REPORT_REASONS[report.reason].toLowerCase()}` });
      await call('admin_close_report', { p_id: report.id });
      reports.set((list) => list.filter((r) => r.id !== report.id));
    } catch (e) { setError(e.message); }
  }
  if (reports.error) return <p className="error" role="alert">{reports.error}</p>;
  if (!reports.data) return <ListSkeleton label="Loading…" />;
  return (
    <>
      <p className="muted">You see what the reporter wrote. Conversations are never shown here.</p>
      {error ? <p className="error" role="alert">{error}</p> : null}
      {reports.data.length === 0 ? <p className="notice">No open reports.</p> : null}
      <ul className="meet-list">
        {reports.data.map((r) => (
          <li key={r.id} className="card admin-row">
            <div>
              <p><strong>{r.reported}</strong> <span className="hint">{r.reported_city ? `${r.reported_city} · ` : ''}reported by {r.reporter} on {formatDate(r.created_at)}</span></p>
              <p className="pills"><span className="tag">{REPORT_REASONS[r.reason]}</span> {r.reports_against > 1 ? <span className="tag plain">{r.reports_against} reports in all</span> : null} {r.suspended ? <span className="tag plain">Already suspended</span> : null}</p>
              {r.details ? <p>{r.details}</p> : <p className="hint">No details given.</p>}
            </div>
            <div className="admin-actions">{r.suspended ? null : <button type="button" className="btn small danger" onClick={() => act(r, true)}>Suspend and close</button>}<button type="button" className="btn small outline" onClick={() => act(r, false)}>Close</button></div>
          </li>
        ))}
      </ul>
    </>
  );
}

function Team({ userId }) {
  const team = useRemembered('admin:team', () => call('admin_team'), { maxAge: 0 });
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('reviewer');
  const [note, setNote] = useState(null);

  async function add(e) {
    e.preventDefault();
    setNote(null);
    try {
      const found = await call('admin_grant', { p_email: email, p_role: role });
      if (!found) { setNote('No account uses that email yet. Ask them to create a vibesettinz account first, then add them here.'); return; }
      setEmail('');
      team.refresh();
    } catch (err) { setNote(err.message); }
  }
  async function remove(member) {
    setNote(null);
    try { await call('admin_revoke', { p_user: member.user_id }); team.set((list) => list.filter((m) => m.user_id !== member.user_id)); } catch (err) { setNote(err.message); }
  }

  return (
    <>
      <p className="muted">Owners can do everything, including changing this list. Reviewers can review photos and suspend profiles, and cannot see emails.</p>
      {team.error ? <p className="error" role="alert">{team.error}</p> : null}
      <ul className="meet-list">
        {(team.data ?? []).map((m) => (
          <li key={m.user_id} className="card admin-row">
            <div><p><strong>{m.email}</strong></p><p className="hint">{m.role === 'owner' ? 'Owner' : 'Reviewer'} · added {formatDate(m.created_at)}</p></div>
            {m.user_id === userId ? <span className="tag plain">You</span> : <button type="button" className="btn small danger" onClick={() => remove(m)}>Remove</button>}
          </li>
        ))}
      </ul>
      <form className="card admin-add" onSubmit={add}>
        <h2>Add someone to the team</h2>
        <p className="hint">They need a vibesettinz account first. They keep signing in the way they already do.</p>
        <div className="admin-search">
          <label className="visually-hidden" htmlFor="admin-email">Their email</label>
          <input id="admin-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Their email" />
          <Segmented label="Role" options={[['reviewer', 'Reviewer'], ['owner', 'Owner']]} value={role} onChange={setRole} />
          <button type="submit" className="btn small">Add</button>
        </div>
        {note ? <p className="error" role="alert">{note}</p> : null}
      </form>
    </>
  );
}

/** Owners only: whether phone and desktop alerts are switched on for the site, and the one-time setup. */
function Alerts() {
  const status = useRemembered('admin:push', () => api('/api/push'), { maxAge: 0 });
  const [keys, setKeys] = useState(null);
  const [error, setError] = useState(null);
  async function make() {
    setError(null);
    try { setKeys(await makePushKeys()); } catch { setError('This browser could not make the keys. Try a recent version of Chrome, Edge, Firefox or Safari.'); }
  }
  return (
    <>
      {status.error ? <p className="error" role="alert">The alert service could not be reached. Alerts need the site to be deployed with its server functions.</p> : null}
      {status.data ? <p className="notice" role="status">{status.data.configured ? 'Alerts are switched on. People can turn them on for their own device from the Notifications page.' : 'Alerts are switched off. The site has no push keys yet.'}</p> : null}
      <div className="card admin-row">
        <div>
          <p><strong>Set up alerts (once)</strong></p>
          <p className="hint">Alerts are signed with a pair of keys. The public one is handed to browsers. The private one must stay secret: it lets anyone who has it send alerts in vibesettinz's name.</p>
          <ol className="steps">
            <li><strong>Make a pair of keys</strong><span className="hint">They are made on this device and shown once. Nothing is sent or saved.</span></li>
            <li><strong>Paste both into Netlify</strong><span className="hint">Site configuration, then Environment variables. Add VAPID_PUBLIC_KEY and VAPID_PRIVATE_KEY with the values below.</span></li>
            <li><strong>Deploy the site once</strong><span className="hint">This page then shows that alerts are switched on.</span></li>
          </ol>
          {keys ? (
            <>
              <div className="key-box"><span className="hint">VAPID_PUBLIC_KEY</span><code>{keys.publicKey}</code></div>
              <div className="key-box"><span className="hint">VAPID_PRIVATE_KEY (keep secret; do not share it in chat or email)</span><code>{keys.privateKey}</code></div>
              <p className="hint">Copy both now. If you leave this page they are gone, and you would make a new pair.</p>
            </>
          ) : null}
          {error ? <p className="error" role="alert">{error}</p> : null}
          {status.data?.configured ? <p className="hint">Making and installing a new pair turns alerts off on every device until each person turns them on again.</p> : null}
        </div>
        <button type="button" className="btn small" onClick={make}>{keys ? 'Make a different pair' : 'Make a pair of keys'}</button>
      </div>
    </>
  );
}

/**
 * Owners only: the cities where members live. With the city-by-city rule on, Vibe match opens in a city
 * by itself once enough members live there; an owner can open one sooner, and take that back. Opening a
 * city tells its members. With the rule off, Vibe match is open everywhere and the numbers are only a count.
 */
// Every post in the publishing plan: which are out, which are waiting for their Friday, and which are
// not written yet. A post goes out by itself when its time comes. From here staff can read one early,
// move it to another day, or take it down.
const BLOG_AUDIENCE = { both: 'For everyone', india: 'India', international: 'International' };
const blogDay = (iso) => new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(iso));
const blogInput = (iso) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date(iso));
function Blog() {
  // The plan (title, audience, keyword) is put beside each post's row from the database. The plan's file brings the
  // posts' text with it, so it is fetched only when this tab is opened.
  const load = async () => { const [answer, { planWithRows }] = await Promise.all([call('admin_blog'), import('../lib/blog/live.mjs')]); return { now: answer.now, plan: planWithRows(answer.posts) }; };
  const board = useRemembered('admin:blog', load, { maxAge: 0 });
  const [moving, setMoving] = useState(null);
  const [day, setDay] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  async function change(post, args, next) {
    setBusy(true);
    setError(null);
    try {
      await call('admin_blog_set', { p_slug: post.slug, ...args });
      board.set(await load());
      setMoving(null);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
    return next;
  }

  // The prototype's strip can change the blog's day while this tab is open.
  useEffect(() => {
    const again = () => { load().then((fresh) => board.set(fresh)).catch(() => {}); };
    window.addEventListener('astro:blogday', again);
    return () => window.removeEventListener('astro:blogday', again);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (board.error) return <p className="error" role="alert">{board.error}</p>;
  if (!board.data) return <ListSkeleton label="Loading…" />;
  const { now } = board.data;
  const posts = board.data.plan.filter((p) => p.row).map((p) => ({ ...p, publish_at: p.row.publish_at, status: p.row.status, clicks: p.row.clicks ?? 0, out: p.written && p.row.status === 'scheduled' && Date.parse(p.row.publish_at) <= Date.parse(now) }));
  const out = posts.filter((p) => p.out).length;
  const waiting = posts.filter((p) => p.written && !p.out && p.status === 'scheduled').length;
  const unwritten = posts.filter((p) => !p.written).length;
  const state = (p) => (!p.written ? ['Not written yet', 'plain'] : p.status === 'unpublished' ? ['Taken down', 'plain'] : p.out ? ['Out', 'good-tag'] : ['Scheduled', '']);
  return (
    <>
      <div className="card admin-city">
        <p><strong>{out} out, {waiting} waiting for their day{unwritten ? `, ${unwritten} not written yet` : ''}</strong></p>
        <p className="hint">A post goes out by itself at 9:00 in the morning, India time, on its day. Nothing needs to be built or deployed. Clicks are counted on the two buttons in each post. Today, for the blog, is {blogDay(now)}.</p>
      </div>
      {error ? <p className="error" role="alert">{error}</p> : null}
      <ul className="meet-list">
        {posts.map((p) => {
          const [label, tone] = state(p);
          return (
            <li key={p.slug} className="card admin-city">
              <div className="admin-row">
                <div>
                  <p><strong>{p.n}. {p.title}</strong></p>
                  <p className="hint">{blogDay(p.publish_at)} · {BLOG_AUDIENCE[p.audience]} · keyword: {p.keyword}{p.out ? ` · ${p.clicks} ${p.clicks === 1 ? 'click' : 'clicks'} on its buttons` : ''}</p>
                </div>
                <span className={`tag ${tone}`}>{label}</span>
              </div>
              <div className="admin-actions">
                {p.written ? <Link className="btn small outline" to={p.out ? `/blog/${p.slug}` : `/admin/blog/${p.slug}`}>{p.out ? 'Open' : 'Preview'}</Link> : null}
                <button type="button" className="link" disabled={busy} onClick={() => { setMoving(p.slug); setDay(blogInput(p.publish_at)); setError(null); }}>Change the day</button>
                {p.written && p.status === 'scheduled' ? <button type="button" className="link" disabled={busy} onClick={() => change(p, { p_status: 'unpublished' })}>{p.out ? 'Take down' : 'Hold back'}</button> : null}
                {p.status === 'unpublished' ? <button type="button" className="link" disabled={busy} onClick={() => change(p, { p_status: 'scheduled' })}>Put back</button> : null}
              </div>
              {moving === p.slug ? (
                <div className="admin-confirm" role="group" aria-label={`Change the day for post ${p.n}`}>
                  <label className="field"><span>Goes out on (9:00 in the morning, India time)</span><input type="date" value={day} onChange={(e) => setDay(e.target.value)} /></label>
                  <div className="admin-actions">
                    <button type="button" className="btn small" disabled={busy || !day} onClick={() => change(p, { p_publish_at: `${day}T09:00:00+05:30` })}>{busy ? 'Saving…' : 'Save the day'}</button>
                    <button type="button" className="link" onClick={() => setMoving(null)}>Cancel</button>
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Cities() {
  const board = useRemembered('admin:cities', () => call('admin_cities'), { maxAge: 0 });
  const [asking, setAsking] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  async function put(city, on) {
    setBusy(true);
    setError(null);
    try {
      await call('admin_open_city', { p_city: city.key, p_on: on });
      board.set((old) => ({ ...old, cities: old.cities.map((c) => (c.key === city.key ? { ...c, early: on, opened_at: on ? new Date().toISOString() : null } : c)) }));
      setAsking(null);
      forget('cityStatus', 'discover'); // an owner who lives there sees the change on their own Vibe match at once
      if (on) sendCityPush(city.key);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function rule(on) {
    setBusy(true);
    setError(null);
    try {
      await call('admin_city_gate', { p_on: on });
      board.set((old) => ({ ...old, gate_on: on }));
      setAsking(null);
      forget('cityStatus', 'discover');
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }

  if (board.error) return <p className="error" role="alert">{board.error}</p>;
  if (!board.data) return <ListSkeleton label="Loading…" />;
  const { gate_on: ruleOn, needed, cities } = board.data;
  const open = cities.filter((c) => c.reached || c.early).length;
  return (
    <>
      <div className="card admin-city">
        <div className="admin-row">
          <div>
            <p><strong>{ruleOn ? 'City by city is on' : 'City by city is off'}</strong></p>
            <p className="hint">{ruleOn
              ? `Vibe match opens in a city by itself when ${needed} members live there. Members in a locked city see how close it is and are asked to invite people.`
              : `Vibe match is open everywhere, whatever the numbers below. Turn this on to make each city wait for ${needed} members.`}</p>
          </div>
          {ruleOn ? <button type="button" className="btn small outline" disabled={busy} onClick={() => { setAsking('rule:off'); setError(null); }}>Turn off</button>
            : <button type="button" className="btn small" disabled={busy} onClick={() => { setAsking('rule:on'); setError(null); }}>Turn on</button>}
        </div>
        {asking === 'rule:on' ? (
          <div className="admin-confirm" role="group" aria-label="Turn city by city on">
            <p><strong>Turn city by city on?</strong> Members in every city below {needed} stop seeing new people until their city opens. {cities.length - open} of {cities.length} cities would be locked. Chats and matches stay. Open any city first if you want it ready.</p>
            <div className="admin-actions">
              <button type="button" className="btn small" disabled={busy} onClick={() => rule(true)}>{busy ? 'Turning on…' : 'Turn on'}</button>
              <button type="button" className="link" onClick={() => setAsking(null)}>Cancel</button>
            </div>
          </div>
        ) : null}
        {asking === 'rule:off' ? (
          <div className="admin-confirm" role="group" aria-label="Turn city by city off">
            <p><strong>Turn city by city off?</strong> Vibe match opens for everyone, everywhere. No alert is sent.</p>
            <div className="admin-actions">
              <button type="button" className="btn small danger" disabled={busy} onClick={() => rule(false)}>{busy ? 'Turning off…' : 'Turn off'}</button>
              <button type="button" className="link" onClick={() => setAsking(null)}>Cancel</button>
            </div>
          </div>
        ) : null}
      </div>
      <p className="muted">{ruleOn ? `You can open a city sooner. Its members get an alert the moment it opens. ${open} of ${cities.length} cities are open.` : 'You can open cities ahead of time, so they are ready when you turn the rule on. No alert is sent while it is off.'}</p>
      {error ? <p className="error" role="alert">{error}</p> : null}
      {cities.length === 0 ? <div className="empty card"><p>No member has said where they live yet.</p></div> : null}
      <ul className="meet-list">
        {cities.map((c) => {
          const left = Math.max(0, c.needed - c.count);
          const members = `${c.count} ${c.count === 1 ? 'member' : 'members'}`;
          return (
            <li key={c.key} className="card admin-city">
              <div className="admin-row">
                <div>
                  <p><strong>{c.city}</strong> <span className="hint">{members}</span></p>
                  <p className="hint">{c.reached ? `Reached ${c.needed}, so it opened by itself.` : c.early ? `Opened by an owner on ${formatDate(c.opened_at)}, ${left} short of ${c.needed}.` : `${ruleOn ? 'Locked' : 'Not opened'}. ${left} more to reach ${c.needed}.`}</p>
                </div>
                {c.reached ? <span className="tag good-tag">Open</span>
                  : c.early ? <button type="button" className="btn small outline" disabled={busy} onClick={() => { setAsking(`lock:${c.key}`); setError(null); }}>Lock again</button>
                    : <button type="button" className="btn small outline" disabled={busy} onClick={() => { setAsking(`open:${c.key}`); setError(null); }}>Open now</button>}
              </div>
              <span className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={c.needed} aria-valuenow={Math.min(c.count, c.needed)} aria-label={`${c.count} of ${c.needed} members in ${c.city}`}><span style={{ width: `${Math.min(100, (c.count / c.needed) * 100)}%` }} /></span>
              {asking === `open:${c.key}` ? (
                <div className="admin-confirm" role="group" aria-label={`Open ${c.city}`}>
                  <p><strong>Open Vibe match in {c.city} now?</strong> It has {members}, {left} short of {c.needed}. {ruleOn ? 'Everyone there gets an alert and can start matching straight away.' : 'It will be open from the moment you turn the rule on. No alert is sent now.'}</p>
                  <div className="admin-actions">
                    <button type="button" className="btn small" disabled={busy} onClick={() => put(c, true)}>{busy ? 'Opening…' : `Open ${c.city}`}</button>
                    <button type="button" className="link" onClick={() => setAsking(null)}>Cancel</button>
                  </div>
                </div>
              ) : null}
              {asking === `lock:${c.key}` ? (
                <div className="admin-confirm" role="group" aria-label={`Lock ${c.city} again`}>
                  <p><strong>Lock Vibe match in {c.city} again?</strong> {ruleOn ? `Members there stop seeing new people until it reaches ${c.needed}.` : `It will wait for ${c.needed} members once the rule is on.`} Their chats and matches stay. No alert is sent.</p>
                  <div className="admin-actions">
                    <button type="button" className="btn small danger" disabled={busy} onClick={() => put(c, false)}>{busy ? 'Locking…' : `Lock ${c.city}`}</button>
                    <button type="button" className="link" onClick={() => setAsking(null)}>Cancel</button>
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** The admin portal: overview, photo review, people, cities, and the admin team. */
export default function Admin() {
  const { session } = useAuth();
  const userId = session.user.id;
  const role = useAdminRole(userId);
  const [tab, setTab] = useState('overview');
  if (role === null) return <ListSkeleton label="Loading…" />;
  if (!role) return <div className="sheet"><h1>Page not found</h1></div>;
  const tabs = [['overview', 'Overview'], ['photos', 'Photos'], ['reports', 'Reports'], ['people', 'People'], ['blog', 'Blog'], ...(role === 'owner' ? [['cities', 'Cities'], ['team', 'Team'], ['alerts', 'Alerts']] : [])];
  return (
    <>
      <div className="title-row">
        <div><h1>Admin</h1><p className="muted">Signed in as {session.user.email} · {role === 'owner' ? 'Owner' : 'Reviewer'}</p></div>
        <div className="pills" role="group" aria-label="Admin sections">
          {tabs.map(([key, name]) => <button key={key} type="button" aria-pressed={tab === key} className={tab === key ? 'pill on' : 'pill'} onClick={() => setTab(key)}>{name}</button>)}
        </div>
      </div>
      {tab === 'overview' ? <Overview /> : null}
      {tab === 'photos' ? <AdminPhotos embedded /> : null}
      {tab === 'reports' ? <Reports /> : null}
      {tab === 'people' ? <People owner={role === 'owner'} /> : null}
      {tab === 'blog' ? <Blog /> : null}
      {tab === 'cities' && role === 'owner' ? <Cities /> : null}
      {tab === 'team' && role === 'owner' ? <Team userId={userId} /> : null}
      {tab === 'alerts' && role === 'owner' ? <Alerts /> : null}
    </>
  );
}
