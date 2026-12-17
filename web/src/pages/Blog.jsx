'use client';
import { useEffect, useState } from 'react';
import { Link, useParams, useLocation } from '../lib/router.jsx';
import { supabase } from '../lib/supabase.js';
import { useAuth, NotFound } from '../shell/Shell.jsx';
import { useT, useLanguage } from '../lib/language.jsx';
import { isEnglishBased } from '../../../config/languages.mjs';
import { POSTS } from '../lib/blog/posts.mjs';
import { AUDIENCES } from '../lib/blog/schedule.mjs';
import { ASSETS, Hero } from '../components/blog/assets.jsx';
import { ListSkeleton } from '../components/Skeleton.jsx';

// The blog: /blog lists the posts that are out, /blog/<slug> is one post.
// PROTOTYPE ONLY for now: these pages are in the clickable prototype and not on the live site.
// Which posts are out is decided by the backend from each post's publish time (see lib/blog/schedule.mjs),
// so a post appears on its Friday by itself. The pages are in English for now, like the guide pages.

export const STANDARD_LINE = 'Readings and answers are for reflection and guidance, not predictions or professional advice.';
const fullDate = (iso) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(iso));
const anchor = (heading) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const wordsIn = (post) => [post.answer, ...post.sections.flatMap((s) => [s.h, ...s.blocks.flatMap((b) => (typeof b === 'string' ? [b] : b.list ?? []))]), ...post.faq.flat()].join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;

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

/** A paragraph's words, with **bold** and [links](/path). A link to another post shows as a link only once that post is out. */
function Rich({ text, live }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    const [, words, target] = link;
    if (!target.startsWith('post:')) return <Link key={i} to={target}>{words}</Link>;
    const other = live.find((p) => p.n === Number(target.slice(5)));
    return other ? <Link key={i} to={`/blog/${other.slug}`}>{words}</Link> : words;
  });
}

function Block({ block, live }) {
  if (typeof block === 'string') return <p><Rich text={block} live={live} /></p>;
  if (block.list) return <ul>{block.list.map((item) => <li key={item}><Rich text={item} live={live} /></li>)}</ul>;
  const Asset = ASSETS[block.asset];
  return Asset ? <Asset /> : null;
}

// The call-to-action block: one of five, chosen by the tool the post is about. A visitor with no account
// is taken to the form or to sign-up; a member goes straight to the tool.
const TOOLS = {
  draw: { title: 'Draw your chart', text: 'Add your date, time and place of birth. It takes under a minute, and nothing is saved unless you create an account.', open: '/#draw', member: '/charts/new' },
  match: { title: 'Chart match', text: 'Save both sets of birth details and see the full comparison, row by row. Other people never see your birth details.', open: null, member: '/match' },
  check: { title: 'Vibe check', text: 'Send someone a link. They add their birth details and you both see your score. They do not need an account to see it.', open: null, member: '/invite' },
  ask: { title: 'Ask your chart', text: 'Ask a question in your own words and get an answer drawn from your own chart. Timing comes as ranges of months, never as a date or a promise.', open: null, member: '/ask' },
  vibe: { title: 'Vibe match', text: 'Make a profile and see people whose charts fit yours, best match first, with a score and what to talk about.', open: null, member: '/discover' },
};
function CallToAction({ post, label }) {
  const { session } = useAuth();
  const tool = TOOLS[post.tool] ?? TOOLS.draw;
  const to = session ? tool.member : tool.open ?? '/sign-in';
  return (
    <aside className="banner save blog-cta" aria-label={tool.title} data-post={post.slug}>
      <p><strong>{tool.title}.</strong> {tool.text}</p>
      <Link className="btn" to={to} state={!session && !tool.open ? { mode: 'sign-up' } : undefined}>{label}</Link>
    </aside>
  );
}

function PostCard({ post }) {
  return (
    <Link className="card blog-card-link" to={`/blog/${post.slug}`}>
      <Hero title={post.title} motif={post.motif} />
      <span className="blog-card-meta"><span className="tag plain">{AUDIENCES[post.audience]}</span><span className="hint">{fullDate(post.publish_at)}</span></span>
      <strong>{post.title}</strong>
      <span className="hint">{post.meta}</span>
    </Link>
  );
}

/** /blog */
export function BlogIndex() {
  const [posts, setPosts] = useState(null);
  const [show, setShow] = useState('all');
  const day = useBlogDay();
  useEffect(() => { let live = true; supabase.rpc('blog_list').then(({ data }) => { if (live) setPosts(data ?? []); }); return () => { live = false; }; }, [day]);
  const shown = (posts ?? []).filter((p) => show === 'all' || p.audience === show || p.audience === 'both');
  return (
    <div className="blog-page">
      <h1>Blog</h1>
      <p className="lede">Plain-words guides to birth charts, kundli matching, and what a score can and cannot tell you. A new one every Friday.</p>
      <EnglishOnly />
      <div className="pills" role="group" aria-label="Show posts for">
        {[['all', 'All posts'], ['india', 'India'], ['international', 'International']].map(([key, name]) => <button key={key} type="button" aria-pressed={show === key} className={show === key ? 'pill on' : 'pill'} onClick={() => setShow(key)}>{name}</button>)}
      </div>
      {!posts ? <ListSkeleton label="Loading the posts…" /> : null}
      {posts && !shown.length ? <p className="notice">No posts are out yet. The first one goes out on a Friday.</p> : null}
      <div className="blog-grid">{shown.map((post) => <PostCard key={post.slug} post={post} />)}</div>
    </div>
  );
}

function EnglishOnly() {
  const t = useT();
  const [language] = useLanguage();
  return isEnglishBased(language) ? null : <p className="notice" lang={language}>{t('This page is available in English only.')}</p>;
}

function Share({ post }) {
  const [copied, setCopied] = useState(false);
  const url = `${globalThis.ASTRO_BOOK_SITE?.origin ?? 'https://www.vibesettinz.com'}/blog/${post.slug}`;
  const copy = async () => { try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* the address is shown below, to copy by hand */ } };
  return (
    <div className="blog-share">
      <strong>Share this post</strong>
      <div className="actions">
        <button type="button" className="btn outline small" onClick={copy}>{copied ? 'Link copied' : 'Copy link'}</button>
        <a className="btn outline small" href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`} target="_blank" rel="noreferrer">WhatsApp</a>
        <a className="btn outline small" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">X</a>
      </div>
      <span className="hint" role="status">{url}</span>
    </div>
  );
}

/** /blog/<slug>. `?preview=1` lets staff read a post that is still waiting for its day. */
export function BlogPost() {
  const { slug } = useParams();
  const preview = new URLSearchParams(useLocation().search).get('preview') === '1';
  const [found, setFound] = useState(undefined);
  const day = useBlogDay();
  useEffect(() => {
    let live = true;
    setFound(undefined);
    supabase.rpc('blog_post', { p_slug: slug, p_preview: preview }).then(({ data }) => { if (live) setFound(data ?? null); });
    return () => { live = false; };
  }, [slug, preview, day]);
  if (found === undefined) return <ListSkeleton label="Loading the post…" />;
  const body = found ? POSTS[found.slug] : null;
  if (!found || !body) return <NotFound />;

  const others = found.live.filter((p) => p.slug !== found.slug);
  const related = [...others.filter((p) => p.audience === found.audience), ...others.filter((p) => p.audience !== found.audience)].slice(0, 3);
  const minutes = Math.max(1, Math.round(wordsIn(body) / 200));
  return (
    <article className="prose guide blog-post" lang="en">
      {found.preview ? <p className="notice" role="status"><strong>Preview.</strong> {found.status === 'unpublished' ? 'This post has been taken down. Only staff can see it.' : `This post goes out on ${fullDate(found.publish_at)}. Only staff can see it until then.`}</p> : null}
      <p className="blog-crumb"><Link to="/blog">Blog</Link></p>
      <h1>{found.title}</h1>
      <p className="blog-byline"><span className="tag plain">{AUDIENCES[found.audience]}</span><span>vibesettinz team</span><span>{fullDate(found.publish_at)}</span><span>{minutes} minute read</span></p>
      <EnglishOnly />
      <Hero title={found.title} motif={body.motif} />
      <p className="lede">{body.answer}</p>

      <nav className="blog-toc" aria-label="In this post">
        <strong>In this post</strong>
        <ol>{body.sections.map((s) => <li key={s.h}><a href={`#${anchor(s.h)}`}>{s.h}</a></li>)}<li><a href="#questions">Questions people ask</a></li></ol>
      </nav>

      {body.sections.map((section, i) => (
        <section key={section.h} aria-labelledby={anchor(section.h)}>
          <h2 id={anchor(section.h)}>{section.h}</h2>
          {section.blocks.map((block, j) => <Block key={j} block={block} live={found.live} />)}
          {i === 1 ? <CallToAction post={found} label={body.cta} /> : null}
        </section>
      ))}

      <section aria-labelledby="questions" className="faq blog-faq">
        <h2 id="questions">Questions people ask</h2>
        <div>{body.faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <CallToAction post={found} label={body.cta} />
      <Share post={found} />
      {related.length ? (
        <section aria-labelledby="related">
          <h2 id="related">More to read</h2>
          <div className="blog-grid small">{related.map((post) => <PostCard key={post.slug} post={post} />)}</div>
        </section>
      ) : null}
      <p className="hint blog-standard">{STANDARD_LINE}</p>
    </article>
  );
}
