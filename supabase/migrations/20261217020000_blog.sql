-- The blog: when each post goes out, and how often its buttons are clicked.
--
-- The text of a post is in the code (web/src/lib/blog). This table holds only what staff may change
-- without a build: the time a post goes out and whether it has been taken down. A post is out when its
-- status is 'scheduled' and its time has passed, so it appears on its day by itself.
-- Nobody reads these tables directly: everything goes through the functions below.

create table if not exists public.blog_posts (
  slug text primary key,
  publish_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('scheduled', 'unpublished')),
  updated_at timestamptz not null default now()
);
alter table public.blog_posts enable row level security;
revoke all on public.blog_posts from anon, authenticated;

-- One row per post, per place in the post, per day. No person is recorded.
create table if not exists public.blog_clicks (
  slug text not null references public.blog_posts(slug) on delete cascade,
  place text not null check (place in ('middle', 'end')),
  day date not null default (now() at time zone 'utc')::date,
  clicks integer not null default 0,
  primary key (slug, place, day)
);
alter table public.blog_clicks enable row level security;
revoke all on public.blog_clicks from anon, authenticated;

-- The posts that are out, newest first. Open to everyone.
create or replace function public.blog_list() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('slug', slug, 'publish_at', publish_at) order by publish_at desc), '[]'::jsonb)
  from public.blog_posts
  where status = 'scheduled' and publish_at <= now();
$$;

-- One post, if it is out. Staff can also be given one that is still waiting, to read it before its day.
create or replace function public.blog_post(p_slug text, p_preview boolean default false) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  r public.blog_posts%rowtype;
  v_out boolean;
begin
  select * into r from public.blog_posts where slug = p_slug;
  if not found then return null; end if;
  v_out := r.status = 'scheduled' and r.publish_at <= now();
  if not v_out and not (coalesce(p_preview, false) and auth.uid() is not null and public.is_meet_admin()) then
    return null;
  end if;
  return jsonb_build_object(
    'post', jsonb_build_object('slug', r.slug, 'publish_at', r.publish_at, 'status', r.status, 'out', v_out),
    'live', public.blog_list());
end;
$$;

-- One click on a call-to-action block of a post that is out. Anything else is ignored.
create or replace function public.blog_click(p_slug text, p_place text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_place not in ('middle', 'end') then return; end if;
  if not exists (select 1 from public.blog_posts where slug = p_slug and status = 'scheduled' and publish_at <= now()) then return; end if;
  insert into public.blog_clicks (slug, place, day, clicks) values (p_slug, p_place, (now() at time zone 'utc')::date, 1)
  on conflict (slug, place, day) do update set clicks = public.blog_clicks.clicks + 1;
end;
$$;

-- Staff only: every post with where it stands and how many clicks its buttons have had.
create or replace function public.admin_blog() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null or not public.is_meet_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  return jsonb_build_object('now', now(), 'posts', (
    select coalesce(jsonb_agg(jsonb_build_object('slug', p.slug, 'publish_at', p.publish_at, 'status', p.status,
      'clicks', (select coalesce(sum(c.clicks), 0) from public.blog_clicks c where c.slug = p.slug)) order by p.publish_at), '[]'::jsonb)
    from public.blog_posts p));
end;
$$;

-- Staff only: move a post to another time, take it down, or put it back.
create or replace function public.admin_blog_set(p_slug text, p_publish_at timestamptz default null, p_status text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or not public.is_meet_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  if p_status is not null and p_status not in ('scheduled', 'unpublished') then raise exception 'unknown status' using errcode = '22023'; end if;
  update public.blog_posts
    set publish_at = coalesce(p_publish_at, publish_at), status = coalesce(p_status, status), updated_at = now()
    where slug = p_slug;
  if not found then raise exception 'no such post' using errcode = 'P0002'; end if;
end;
$$;

revoke all on function public.blog_list() from public;
revoke all on function public.blog_post(text, boolean) from public;
revoke all on function public.blog_click(text, text) from public;
revoke all on function public.admin_blog() from public, anon;
revoke all on function public.admin_blog_set(text, timestamptz, text) from public, anon;
grant execute on function public.blog_list() to anon, authenticated;
grant execute on function public.blog_post(text, boolean) to anon, authenticated;
grant execute on function public.blog_click(text, text) to anon, authenticated;
grant execute on function public.admin_blog() to authenticated;
grant execute on function public.admin_blog_set(text, timestamptz, text) to authenticated;

-- The plan: twenty posts, one every Friday from 11 December 2026, at 9:00 in the morning, India time.
-- (web/src/lib/blog/schedule.mjs is the same list.) A post already in the table keeps its own time.
insert into public.blog_posts (slug, publish_at) values
  ('sun-moon-rising-signs', '2026-12-11 09:00:00+05:30'),
  ('kundli-matching-36-gunas-explained', '2026-12-18 09:00:00+05:30'),
  ('vedic-vs-western-astrology', '2026-12-25 09:00:00+05:30'),
  ('synastry-chart-explained', '2027-01-01 09:00:00+05:30'),
  ('manglik-dosha-meaning-cancellation', '2027-01-08 09:00:00+05:30'),
  ('birth-chart-without-birth-time', '2027-01-15 09:00:00+05:30'),
  ('12-houses-astrology-explained', '2027-01-22 09:00:00+05:30'),
  ('venus-and-mars-signs', '2027-01-29 09:00:00+05:30'),
  ('how-many-gunas-should-match', '2027-02-05 09:00:00+05:30'),
  ('zodiac-compatibility-beyond-sun-signs', '2027-02-12 09:00:00+05:30'),
  ('nakshatra-meaning', '2027-02-19 09:00:00+05:30'),
  ('what-is-a-vibe-score', '2027-02-26 09:00:00+05:30'),
  ('nadi-dosha-bhakoot-dosha', '2027-03-05 09:00:00+05:30'),
  ('moon-sign-compatibility', '2027-03-12 09:00:00+05:30'),
  ('does-astrology-compatibility-work', '2027-03-19 09:00:00+05:30'),
  ('love-or-arranged-marriage-kundli', '2027-03-26 09:00:00+05:30'),
  ('saturn-return-meaning', '2027-04-02 09:00:00+05:30'),
  ('mahadasha-explained', '2027-04-09 09:00:00+05:30'),
  ('first-date-ideas-zodiac-sign', '2027-04-16 09:00:00+05:30'),
  ('kundli-vs-birth-chart-couples', '2027-04-23 09:00:00+05:30')
on conflict (slug) do nothing;
