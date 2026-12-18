'use client';
import { useEffect, useState } from 'react';
import { Link, useParams } from '../lib/router.jsx';
import { supabase } from '../lib/supabase.js';
import { useAuth, NotFound } from '../shell/Shell.jsx';
import { useT, useLanguage } from '../lib/language.jsx';
import { isEnglishBased, languageInfo } from '../../../config/languages.mjs';
import { useContent, useHasContent, Rich, cm } from '../lib/content.jsx';
import { AUDIENCES } from '../lib/blog/schedule.mjs';
// The posts' text is not brought in here: it is 25,000 words. The server hands a page the one post it
// shows; without a server the page fetches the text when it needs it (see lib/blog/live.mjs).
const liveBlog = () => import('../lib/blog/live.mjs');
import { ASSETS, Hero, Checklist } from '../components/blog/assets.jsx';
import { ListSkeleton } from '../components/Skeleton.jsx';
import { SITE_URL } from '../lib/seo.mjs';
import { TableWrap } from '../components/TableWrap.jsx';

// The blog: /blog lists the posts that are out, /blog/<slug> is one post.
// Which posts are out is decided by the database from each post's publish time (see lib/blog/schedule.mjs
// and the blog_posts table), so a post appears on its Friday by itself with nothing built or deployed.
// On the live site the server works that out and hands these pages what to show (`initial`); in the
// clickable prototype, and for a staff preview, the page asks for itself.
// The pages are sent in English and change to the reader's language in place. Each post's translation is
// its own small file per language ("post-07"), the blog's own words and the posts' titles are in "blog",
// the words inside the drawings are in "drawings" and the items of checklist cards in "cards" (see lib/content.jsx).

export const STANDARD_LINE = cm('Readings and answers are for reflection and guidance, not predictions or professional advice.');
const postUnit = (n) => `post-${String(n).padStart(2, '0')}`;
const fullDate = (iso, locale = 'en-GB') => new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(iso));
/** Dates in the reader's language once the page has that language's words; in English until then, as the page was sent. */
function useDate(unit) {
  const [language] = useLanguage();
  const translated = useHasContent(unit);
  const locale = translated && !isEnglishBased(language) ? languageInfo(language).locale : 'en-GB';
  return (iso) => fullDate(iso, locale);
}
const anchor = (heading) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Counts up each time the prototype's strip changes the blog's day, so a page that is already open asks again. The live site never sends this. */
function useBlogDay() {
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    const again = () => setTurn((n) => n + 1);
    window.addEventListener('astro:blogday', again);
    return () => window.removeEventListener('astro:blogday', again);
  }, []);
  return turn;
}

/** One block of a post. `c` gives the post's lines in the reader's language, `d` the drawings' lines, `k` the checklist cards' items. */
function Block({ block, live, today, c, d, k }) {
  // A link to another post shows as a link only once that post is out.
  const postLink = (n) => { const other = live.find((p) => p.n === n); return other ? `/blog/${other.slug}` : null; };
  const rich = (text) => <Rich text={c(text)} postLink={postLink} />;
  if (typeof block === 'string') return <p>{rich(block)}</p>;
  if (block.list) return <ul>{block.list.map((item) => <li key={item}>{rich(item)}</li>)}</ul>;
  if (block.table) {
    return (
      <TableWrap>
        <table>
          <caption>{c(block.table.caption)}</caption>
          <thead><tr>{block.table.head.map((cell) => <th key={cell} scope="col">{c(cell)}</th>)}</tr></thead>
          <tbody>{block.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{rich(cell)}</th> : <td key={i}>{rich(cell)}</td>))}</tr>)}</tbody>
        </table>
      </TableWrap>
    );
  }
  if (block.card) return <Checklist title={c(block.card.title)} items={block.card.items.map(([head, text]) => [k(head), text])} note={block.card.note ? c(block.card.note) : null} rich={(text) => <Rich text={k(text)} postLink={postLink} />} />;
  if (block.cards) return <ul className={`blog-strip count-${Math.min(block.cards.length, 4)}`}>{block.cards.map(([head, text]) => <li key={head} className="card"><strong>{c(head)}</strong><span>{rich(text)}</span></li>)}</ul>;
  // A dated note: gone from the page once its day has passed, so the post stays right all year.
  if (block.callout) return today < block.callout.until ? <aside className="notice blog-callout"><strong>{c(block.callout.title)}.</strong> {rich(block.callout.text)}</aside> : null;
  const Asset = ASSETS[block.asset];
  return Asset ? <Asset c={d} /> : null;
}

// The call-to-action block: one of five, chosen by the tool the post is about. A visitor with no account
// is taken to the form or to sign-up; a member goes straight to the tool. Each click is counted with the
// post it was on and where in the post the block sat, and nothing about the person.
const TOOLS = {
  draw: { title: cm('Draw your chart'), text: cm('Add your date, time and place of birth. It takes under a minute, and nothing is saved unless you create an account.'), open: '/#draw', member: '/charts/new' },
  match: { title: cm('Chart match'), text: cm('Save both sets of birth details and see the full comparison, row by row. Other people never see your birth details.'), open: null, member: '/match' },
  check: { title: cm('Vibe check'), text: cm('Send someone a link. They add their birth details and you both see your score. They do not need an account to see it.'), open: null, member: '/invite' },
  ask: { title: cm('Ask your chart'), text: cm('Ask a question in your own words and get an answer drawn from your own chart. Timing comes as ranges of months, never as a date or a promise.'), open: null, member: '/ask' },
  vibe: { title: cm('Vibe match'), text: cm('Make a profile and see people whose charts fit yours, best match first, with a score and what to talk about.'), open: null, member: '/discover' },
};
function CallToAction({ post, label, place }) {
  const { session } = useAuth();
  const b = useContent('blog');
  const tool = TOOLS[post.tool] ?? TOOLS.draw;
  const to = session ? tool.member : tool.open ?? '/sign-in';
  const count = () => { try { supabase.rpc('blog_click', { p_slug: post.slug, p_place: place }).then(() => {}, () => {}); } catch { /* counting never gets in the way of the link */ } };
  return (
    <aside className="banner save blog-cta" aria-label={b(tool.title)}>
      <p><strong>{b(tool.title)}.</strong> {b(tool.text)}</p>
      <Link className="btn" to={to} state={!session && !tool.open ? { mode: 'sign-up' } : undefined} onClick={count}>{label}</Link>
    </aside>
  );
}

function PostCard({ post }) {
  const b = useContent('blog');
  const date = useDate('blog');
  return (
    <Link className="card blog-card-link" to={`/blog/${post.slug}`}>
      <Hero title={b(post.title)} motif={post.motif} />
      <span className="blog-card-meta"><span className="tag plain">{b(AUDIENCES[post.audience])}</span><span className="hint">{date(post.publish_at)}</span></span>
      <strong>{b(post.title)}</strong>
      <span className="hint">{b(post.meta)}</span>
    </Link>
  );
}

/** Shown only to a reader whose language has no translation of this page. */
function EnglishOnly({ unit }) {
  const t = useT();
  const [language] = useLanguage();
  return useHasContent(unit) ? null : <p className="notice" lang={language}>{t('This page is available in English only.')}</p>;
}
/** The language a page's words are in, for its `lang` attribute. */
function useLang(unit) {
  const [language] = useLanguage();
  return useHasContent(unit) && !isEnglishBased(language) ? language : 'en';
}

/** /blog. `initial` is the list of posts that are out, from the server. */
export function BlogIndex({ initial = null }) {
  const [posts, setPosts] = useState(initial);
  const [show, setShow] = useState('all');
  const b = useContent('blog');
  const lang = useLang('blog');
  const day = useBlogDay();
  useEffect(() => {
    if (initial && !day) return undefined;
    let live = true;
    Promise.all([supabase.rpc('blog_list'), liveBlog()]).then(([{ data }, { blogCards }]) => { if (live) setPosts(blogCards(data)); });
    return () => { live = false; };
  }, [day]); // eslint-disable-line react-hooks/exhaustive-deps
  const shown = (posts ?? []).filter((p) => show === 'all' || p.audience === show || p.audience === 'both');
  return (
    <div className="blog-page" lang={lang}>
      <h1>{b('Blog')}</h1>
      <p className="lede">{b('Plain-words guides to birth charts, kundli matching, and what a score can and cannot tell you. A new one every Friday.')}</p>
      <EnglishOnly unit="blog" />
      <div className="pills" role="group" aria-label={b('Show posts for')}>
        {[['all', cm('All posts')], ['india', cm('India')], ['international', cm('International')]].map(([key, name]) => <button key={key} type="button" aria-pressed={show === key} className={show === key ? 'pill on' : 'pill'} onClick={() => setShow(key)}>{b(name)}</button>)}
      </div>
      {!posts ? <ListSkeleton label={b('Loading the posts…')} /> : null}
      {posts && !shown.length ? <p className="notice">{b('No posts are out yet. A new one goes out every Friday.')}</p> : null}
      <div className="blog-grid">{shown.map((post) => <PostCard key={post.slug} post={post} />)}</div>
    </div>
  );
}

function Share({ post }) {
  const b = useContent('blog');
  const [copied, setCopied] = useState(false);
  const url = `${globalThis.ASTRO_BOOK_SITE?.origin ?? SITE_URL}/blog/${post.slug}`;
  const copy = async () => { try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* the address is shown below, to copy by hand */ } };
  return (
    <div className="blog-share">
      <strong>{b('Share this post')}</strong>
      <div className="actions">
        <button type="button" className="btn outline small" onClick={copy}>{copied ? b('Link copied') : b('Copy link')}</button>
        <a className="btn outline small" href={`https://wa.me/?text=${encodeURIComponent(`${b(post.title)} ${url}`)}`} target="_blank" rel="noreferrer">WhatsApp</a>
        <a className="btn outline small" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(b(post.title))}&url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">X</a>
      </div>
      <span className="hint" role="status">{url}</span>
    </div>
  );
}

/** One post, drawn. `found` is the post's card with `preview` and `status`, `body` is its text, `live` is every post that is out. */
function Post({ found, body, live }) {
  const others = live.filter((p) => p.slug !== found.slug);
  const related = [...others.filter((p) => p.audience === found.audience), ...others.filter((p) => p.audience !== found.audience)].slice(0, 3);
  // The day a dated note is judged against: the post's own day while it is being previewed, today otherwise.
  const today = new Date(Math.max(Date.now(), Date.parse(found.publish_at))).toISOString().slice(0, 10);
  // Four files of words: this post's own, the blog's shared ones, the drawings', and the checklist cards' items.
  const unit = postUnit(found.n);
  const c = useContent(unit);
  const b = useContent('blog');
  const d = useContent('drawings');
  const k = useContent('cards');
  const date = useDate(unit);
  const lang = useLang(unit);
  // Headings keep their English anchors, so a link to a part of a post works in every language.
  return (
    <article className="prose guide blog-post" lang={lang}>
      {found.preview ? <p className="notice" role="status" lang="en"><strong>Preview.</strong> {found.status === 'unpublished' ? 'This post has been taken down. Only staff can see it.' : `This post goes out on ${fullDate(found.publish_at)}. Only staff can see it until then.`}</p> : null}
      <p className="blog-crumb"><Link to="/blog">{b('Blog')}</Link></p>
      <h1>{b(found.title)}</h1>
      <p className="blog-byline"><span className="tag plain">{b(AUDIENCES[found.audience])}</span><span>{b('vibesettinz team')}</span><span>{date(found.publish_at)}</span><span>{b('{0} minute read', [found.minutes])}</span></p>
      <EnglishOnly unit={unit} />
      <Hero title={b(found.title)} motif={body.motif} />
      <p className="lede">{c(body.answer)}</p>

      <nav className="blog-toc" aria-label={b('In this post')}>
        <strong>{b('In this post')}</strong>
        <ol>{body.sections.map((s) => <li key={s.h}><a href={`#${anchor(s.h)}`}>{c(s.h)}</a></li>)}<li><a href="#questions">{b('Questions people ask')}</a></li></ol>
      </nav>

      {body.sections.map((section, i) => (
        <section key={section.h} aria-labelledby={anchor(section.h)}>
          <h2 id={anchor(section.h)}>{c(section.h)}</h2>
          {section.blocks.map((block, j) => <Block key={j} block={block} live={live} today={today} c={c} d={d} k={k} />)}
          {i === 1 ? <CallToAction post={found} label={c(body.cta)} place="middle" /> : null}
        </section>
      ))}

      <section aria-labelledby="questions" className="faq blog-faq">
        <h2 id="questions">{b('Questions people ask')}</h2>
        <div>{body.faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{c(q)}</summary><p>{c(a)}</p></details>)}</div>
      </section>

      <CallToAction post={found} label={c(body.cta)} place="end" />
      <Share post={found} />
      {related.length ? (
        <section aria-labelledby="related">
          <h2 id="related">{b('More to read')}</h2>
          <div className="blog-grid small">{related.map((post) => <PostCard key={post.slug} post={post} />)}</div>
        </section>
      ) : null}
      <p className="hint blog-standard">{b(STANDARD_LINE)}</p>
    </article>
  );
}

/** Asks the database for one post. With `preview`, staff are also given a post that is still waiting. */
function useAskedPost(slug, preview, skip) {
  const [answer, setAnswer] = useState(undefined);
  const day = useBlogDay();
  useEffect(() => {
    if (skip && !day) return undefined;
    let live = true;
    setAnswer(undefined);
    Promise.all([supabase.rpc('blog_post', { p_slug: slug, p_preview: preview }), liveBlog()]).then(([{ data }, { askedPost }]) => { if (live) setAnswer(askedPost(data)); });
    return () => { live = false; };
  }, [slug, preview, day]); // eslint-disable-line react-hooks/exhaustive-deps
  return answer;
}

/** /blog/<slug>. `initial` is { found, body, live } from the server; the prototype has no server and asks for itself. */
export function BlogPost({ slug: given = null, initial = null }) {
  const params = useParams();
  const slug = given ?? params.slug;
  const asked = useAskedPost(slug, false, Boolean(initial));
  const answer = asked === undefined && initial ? initial : asked;
  if (answer === undefined) return <ListSkeleton label="Loading the post…" />;
  return answer ? <Post found={answer.found} body={answer.body} live={answer.live} /> : <NotFound />;
}

/** /admin/blog/<slug>: a post as it will look, for staff, before its day. Anyone else gets "not found". */
export function BlogPreview() {
  const { slug } = useParams();
  const answer = useAskedPost(slug, true, false);
  if (answer === undefined) return <ListSkeleton label="Loading the post…" />;
  return answer ? <Post found={answer.found} body={answer.body} live={answer.live} /> : <NotFound />;
}
