-- Two ways to grow the member base.
--
-- 1. A vibe check link gives a first look to someone with no account: they type their birth details and
--    see the score with the person who sent the link. The server works the score out and returns the
--    headline only; nothing the visitor typed is stored.
-- 2. Vibe match opens city by city. Finding new people opens in a city once enough members live there
--    (200 to start with). An owner can open a city sooner, and its members are told when it opens.
--    The whole rule sits behind one switch, off until an owner turns it on, so nothing changes for
--    members on the day this is applied.

-- ============================================================ 1. the first look from an invite link

-- How many first looks a link has given. A link is for one person or a few, so a few hundred is plenty;
-- past that it stops answering people without an account.
alter table public.meet_invites add column teaser_looks integer not null default 0;

-- Anyone holding a link may see who sent it: their first name and when the link ends. Nothing else.
create or replace function public.peek_invite(p_code text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('name', public.meet_invite_person(i.inviter)->>'name', 'expires_at', i.expires_at)
  from public.meet_invites i where i.code = lower(btrim(p_code)) and i.expires_at > now();
$$;
revoke all on function public.peek_invite(text) from public;
grant execute on function public.peek_invite(text) to anon, authenticated;

-- What the server needs to score a visitor against the sender: the sender's first name, gender and
-- match keys (signs and one star position; never a date, time or place of birth). A member who opens
-- the link is given the same through open_invite.
create or replace function public.invite_teaser(p_code text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_inviter uuid;
  v_looks integer;
begin
  update public.meet_invites set teaser_looks = teaser_looks + 1
  where code = lower(btrim(p_code)) and expires_at > now()
  returning inviter, teaser_looks into v_inviter, v_looks;
  if v_inviter is null then return null; end if;
  if v_looks > 300 then raise exception 'teaser:limit' using errcode = 'P0001'; end if;
  return public.meet_invite_person(v_inviter) - 'user_id';
end;
$$;
revoke all on function public.invite_teaser(text) from public;
grant execute on function public.invite_teaser(text) to anon, authenticated;

-- ============================================================ 2. Vibe match, city by city

-- One row: whether the rule is in force, and how many members a city needs.
create table public.meet_city_settings (
  one boolean primary key default true check (one),
  gate_on boolean not null default false,
  goal integer not null default 200 check (goal between 2 and 100000)
);
insert into public.meet_city_settings default values;
alter table public.meet_city_settings enable row level security;
revoke all on public.meet_city_settings from anon, authenticated;

-- Cities where Vibe match is open: opened by an owner, or because the city reached the number.
-- A city that has reached the number stays open even if someone later leaves.
create table public.meet_city_openings (
  city_key text primary key,
  city text not null,
  opened_at timestamptz not null default now(),
  opened_by uuid references auth.users(id) on delete set null, -- null when it opened by itself
  reached_at timestamptz,                                        -- when it reached the number, if it has
  pushed_at timestamptz                                          -- when phone and desktop alerts went out
);
alter table public.meet_city_openings enable row level security;
revoke all on public.meet_city_openings from anon, authenticated;

-- "Surat, India" and "surat ,india" are one city; "Birmingham, United Kingdom" and "Birmingham, United States" are two.
create or replace function public.meet_city_key(p_city text) returns text
language sql immutable set search_path = '' as $$
  select nullif(lower(regexp_replace(regexp_replace(btrim(coalesce(p_city, '')), '\s*,\s*', ', ', 'g'), '\s+', ' ', 'g')), '');
$$;
-- The name members read: the town itself, without its country.
create or replace function public.meet_city_name(p_city text) returns text
language sql immutable set search_path = '' as $$
  select nullif(btrim(split_part(coalesce(p_city, ''), ',', 1)), '');
$$;
create index meet_profiles_city_key_idx on public.meet_profiles (public.meet_city_key(city));

-- Members who live in a city: one account counts once, and a suspended account does not count.
create or replace function public.meet_city_count(p_key text) returns integer
language sql stable security definer set search_path = '' as $$
  select count(*)::integer from public.meet_profiles p
  where public.meet_city_key(p.city) = p_key
    and not exists (select 1 from public.meet_suspensions s where s.user_id = p.user_id);
$$;
create or replace function public.meet_city_is_open(p_key text) returns boolean
language sql stable security definer set search_path = '' as $$
  select not s.gate_on
      or exists (select 1 from public.meet_city_openings o where o.city_key = p_key)
      or public.meet_city_count(p_key) >= s.goal
  from public.meet_city_settings s;
$$;
revoke all on function public.meet_city_count(text), public.meet_city_is_open(text) from public, anon, authenticated;

-- ---- the alert

alter table public.meet_notifications add column detail text;
alter table public.meet_notifications drop constraint meet_notifications_kind_check;
alter table public.meet_notifications add constraint meet_notifications_kind_check
  check (kind in ('match', 'photo_approved', 'photo_rejected', 'invite_accepted', 'family_joined', 'family_suggested', 'city_open'));
create unique index meet_notifications_city_idx on public.meet_notifications (user_id, kind, detail) where kind = 'city_open';

-- A city has just opened: everyone who lives there is told, once. Opening it again renews the same alert.
create or replace function public.meet_city_announce(p_key text, p_city text) returns void
language sql security definer set search_path = '' as $$
  insert into public.meet_notifications (user_id, kind, detail)
  select p.user_id, 'city_open', p_city from public.meet_profiles p where public.meet_city_key(p.city) = p_key
  on conflict (user_id, kind, detail) where kind = 'city_open' do update set created_at = now(), read_at = null;
$$;
revoke all on function public.meet_city_announce(text, text) from public, anon, authenticated;

-- When someone sets or changes where they live, see whether their city has just reached the number.
create or replace function public.meet_city_check() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_key text := public.meet_city_key(new.city);
  v_goal integer;
  v_on boolean;
  v_fresh boolean;
begin
  if v_key is null then return new; end if;
  if tg_op = 'UPDATE' and public.meet_city_key(old.city) is not distinct from v_key then return new; end if;
  select goal, gate_on into v_goal, v_on from public.meet_city_settings;
  if public.meet_city_count(v_key) < v_goal then return new; end if;
  insert into public.meet_city_openings (city_key, city, reached_at) values (v_key, public.meet_city_name(new.city), now())
  on conflict (city_key) do update set reached_at = coalesce(public.meet_city_openings.reached_at, now())
  returning (xmax = 0) into v_fresh;
  -- Told only when this is what opened it, and only while the rule is in force.
  if v_fresh and v_on then perform public.meet_city_announce(v_key, public.meet_city_name(new.city)); end if;
  return new;
end;
$$;
revoke all on function public.meet_city_check() from public, anon, authenticated;
create trigger meet_city_check after insert or update of city on public.meet_profiles
  for each row execute function public.meet_city_check();

-- ---- what a member sees

-- Whether Vibe match is open where the person lives, the count, the number needed, and their own place in it.
create or replace function public.city_status(p_as uuid default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  v_user uuid := coalesce(p_as, (select auth.uid()));
  v_city text;
  v_made timestamptz;
  v_key text;
  v_goal integer;
  v_on boolean;
  v_count integer;
begin
  if v_user is null or not public.meet_acts_for(v_user) then return null; end if;
  select city, created_at into v_city, v_made from public.meet_profiles where user_id = v_user;
  if not found then return null; end if;
  select goal, gate_on into v_goal, v_on from public.meet_city_settings;
  v_key := public.meet_city_key(v_city);
  v_count := case when v_key is null then 0 else public.meet_city_count(v_key) end;
  if not v_on then
    return jsonb_build_object('city', public.meet_city_name(v_city), 'count', v_count, 'needed', v_goal, 'open', true, 'rank', null);
  end if;
  if v_key is null then
    return jsonb_build_object('city', null, 'count', 0, 'needed', v_goal, 'open', false, 'rank', null);
  end if;
  return jsonb_build_object('city', public.meet_city_name(v_city), 'count', v_count, 'needed', v_goal,
    'open', v_count >= v_goal or exists (select 1 from public.meet_city_openings o where o.city_key = v_key),
    'rank', (select count(*) from public.meet_profiles p
             where public.meet_city_key(p.city) = v_key and (p.created_at, p.user_id) <= (v_made, v_user)
               and not exists (select 1 from public.meet_suspensions s where s.user_id = p.user_id)));
end;
$$;
revoke all on function public.city_status(uuid) from public, anon;
grant execute on function public.city_status(uuid) to authenticated;

-- ---- what an owner does

-- Every city where members live, the number in each, and whether Vibe match is open there.
create or replace function public.admin_cities() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  v_goal integer;
  v_on boolean;
begin
  if public.meet_admin_role() is distinct from 'owner' then raise exception 'not allowed' using errcode = '42501'; end if;
  select goal, gate_on into v_goal, v_on from public.meet_city_settings;
  return jsonb_build_object('gate_on', v_on, 'needed', v_goal, 'cities', coalesce((
    select jsonb_agg(jsonb_build_object('key', c.key, 'city', c.city, 'count', c.n, 'needed', v_goal,
        'reached', c.n >= v_goal or o.reached_at is not null,
        'early', o.city_key is not null and not (c.n >= v_goal or o.reached_at is not null),
        'opened_at', o.opened_at) order by c.n desc, c.city)
    from (
      select public.meet_city_key(p.city) as key, min(btrim(p.city)) as city, count(*)::integer as n
      from public.meet_profiles p
      where public.meet_city_key(p.city) is not null and not exists (select 1 from public.meet_suspensions s where s.user_id = p.user_id)
      group by 1) c
    left join public.meet_city_openings o on o.city_key = c.key), '[]'::jsonb));
end;
$$;

-- Open Vibe match in a city before it reaches the number, or take that back.
create or replace function public.admin_open_city(p_city text, p_on boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_key text := public.meet_city_key(p_city);
  v_goal integer;
  v_on boolean;
  v_made integer;
begin
  if public.meet_admin_role() is distinct from 'owner' then raise exception 'not allowed' using errcode = '42501'; end if;
  if v_key is null then raise exception 'Choose a city.' using errcode = '22023'; end if;
  select goal, gate_on into v_goal, v_on from public.meet_city_settings;
  if p_on then
    insert into public.meet_city_openings (city_key, city, opened_by) values (v_key, public.meet_city_name(p_city), (select auth.uid()))
    on conflict (city_key) do nothing;
    get diagnostics v_made = row_count;
    if v_made > 0 and v_on then perform public.meet_city_announce(v_key, public.meet_city_name(p_city)); end if;
  else
    -- A city that reached the number stays open.
    delete from public.meet_city_openings where city_key = v_key and reached_at is null and public.meet_city_count(v_key) < v_goal;
  end if;
end;
$$;

-- Put the city-by-city rule in force, or lift it so Vibe match is open everywhere.
create or replace function public.admin_city_gate(p_on boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if public.meet_admin_role() is distinct from 'owner' then raise exception 'not allowed' using errcode = '42501'; end if;
  update public.meet_city_settings set gate_on = coalesce(p_on, false) where one;
end;
$$;
revoke all on function public.admin_cities(), public.admin_open_city(text, boolean), public.admin_city_gate(boolean) from public, anon;
grant execute on function public.admin_cities(), public.admin_open_city(text, boolean), public.admin_city_gate(boolean) to authenticated;

-- ---- alerts on phones and desktops

-- The devices to alert when a city has just opened. It answers once for each opening, in the minutes
-- after it, to whoever asks first: the owner who opened it, or the member whose joining filled it.
create or replace function public.push_targets_city(p_city text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_me uuid := (select auth.uid());
  v_key text := public.meet_city_key(p_city);
  v_city text;
begin
  if v_me is null or v_key is null then return null; end if;
  if not (select gate_on from public.meet_city_settings) then return null; end if;
  update public.meet_city_openings set pushed_at = now()
  where city_key = v_key and pushed_at is null and opened_at > now() - interval '5 minutes'
  returning city into v_city;
  if v_city is null then return null; end if;
  return jsonb_build_object('city', v_city, 'subs', coalesce((
    select jsonb_agg(jsonb_build_object('endpoint', s.endpoint, 'p256dh', s.p256dh, 'auth', s.auth,
        'language', coalesce((select language from public.profiles where id = s.user_id), 'en')))
    from public.push_subscriptions s
    join public.meet_profiles p on p.user_id = s.user_id
    where public.meet_city_key(p.city) = v_key and s.user_id <> v_me), '[]'::jsonb));
end;
$$;
revoke all on function public.push_targets_city(text) from public, anon;
grant execute on function public.push_targets_city(text) to authenticated;

-- ---- the two functions that change

-- The inbox now carries each notification's detail (the city, for "your city is open").
create or replace function public.meet_inbox() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := (select auth.uid());
  v_shows boolean;
begin
  if v_user is null then return null; end if;
  select show_online into v_shows from public.meet_profiles where user_id = v_user;
  insert into public.meet_presence (user_id, seen_at) values (v_user, now())
  on conflict (user_id) do update set seen_at = now();
  return jsonb_build_object(
    'unread_messages', coalesce((select sum(s.n) from (
        select count(*) as n from public.meet_messages m
        where m.recipient = v_user and m.read_at is null
        group by m.sender having public.meet_can_chat(m.sender, v_user)) s), 0),
    'notifications', coalesce((select jsonb_agg(x.item order by x.created_at desc) from (
        select n.created_at, jsonb_build_object('id', n.id, 'kind', n.kind, 'created_at', n.created_at, 'read', n.read_at is not null,
          'actor_id', n.actor, 'detail', n.detail, 'actor_name', case
            when n.actor is null then null
            when n.kind in ('family_joined', 'family_suggested') then (select g.label from public.family_links g where g.person = v_user and g.helper = n.actor)
            else public.meet_invite_person(n.actor)->>'name' end) as item
        from public.meet_notifications n where n.user_id = v_user
        order by n.created_at desc limit 30) x), '[]'::jsonb),
    'review', case when public.is_meet_admin() then jsonb_build_object(
        'photos', (select count(*) from public.meet_photos where status = 'pending'),
        'reports', (select count(*) from public.meet_reports where status = 'open')) end,
    'online', case when coalesce(v_shows, false) then coalesce((
        select jsonb_agg(p.user_id) from public.meet_presence p
        join public.meet_profiles pr on pr.user_id = p.user_id and pr.show_online
        where p.user_id <> v_user and p.seen_at > now() - interval '2 minutes' and public.meet_can_chat(v_user, p.user_id)), '[]'::jsonb)
      else '[]'::jsonb end);
end;
$$;

-- Finding people answers only once the person's own city is open (always, while the rule is off).
create or replace function public.discover_people(p_as uuid default null)
returns setof jsonb language sql stable security definer set search_path = '' as $$
  -- Worked out once for the person, not once for every profile looked at.
  with me as materialized (
    select mp.*, public.meet_city_is_open(public.meet_city_key(mp.city)) as city_open
    from public.meet_profiles mp where mp.user_id = coalesce(p_as, (select auth.uid())) and public.meet_acts_for(mp.user_id))
  select jsonb_build_object(
    'user_id', p.user_id, 'display_name', p.display_name, 'age', extract(year from now())::integer - p.birth_year,
    'gender', p.gender, 'looking_for', p.looking_for, 'about', p.about, 'height_cm', p.height_cm,
    'education', p.education, 'work', p.work, 'city', p.city, 'marital_status', p.marital_status,
    'diet', p.diet, 'drinking', p.drinking, 'smoking', p.smoking, 'interests', p.interests,
    'religion', case when p.show_religion then p.religion else '' end,
    'community', case when p.show_community then p.community else '' end,
    'mother_tongue', p.mother_tongue,
    'income_range', case when p.show_income then p.income_range end,
    'family_type', p.family_type, 'parents', p.parents, 'siblings', p.siblings,
    'favourite_food', p.favourite_food, 'other_info', p.other_info,
    'income_currency', case when p.show_income then p.income_currency end,
    'keys', jsonb_build_object('moon_pada', k.moon_pada, 'mars_rashi', k.mars_rashi, 'mars_house', k.mars_house, 'lagna_rashi', k.lagna_rashi, 'time_known', k.time_known,
                               'sun_sign', k.sun_sign, 'moon_sign', k.moon_sign, 'venus_sign', k.venus_sign, 'mars_sign', k.mars_sign, 'rising_sign', k.rising_sign),
    'photos', coalesce((select jsonb_agg(ph.path order by ph.position) from public.meet_photos ph where ph.user_id = p.user_id and ph.status = 'approved'), '[]'::jsonb),
    'liked_me', exists (select 1 from public.meet_likes l where l.liker = p.user_id and l.liked = me.user_id and l.kind = 'like'),
    'my_kind', (select l.kind from public.meet_likes l where l.liker = me.user_id and l.liked = p.user_id),
    'family_helps', exists (select 1 from public.family_links g where g.person = p.user_id and not g.paused and (g.can_like or g.can_chat)),
    'suggested_by', (select coalesce(g.label, '') from public.family_suggestions s left join public.family_links g on g.person = s.person and g.helper = s.helper
                     where s.person = me.user_id and s.suggested = p.user_id))
  from public.meet_profiles p
  join me on true
  join public.meet_keys k on k.user_id = p.user_id
  where p.user_id <> me.user_id
    and p.user_id <> (select auth.uid())
    and me.city_open
    and (p.discoverable or (exists (select 1 from public.meet_likes l where l.liker = p.user_id and l.liked = me.user_id and l.kind = 'like')
                         and exists (select 1 from public.meet_likes l where l.liker = me.user_id and l.liked = p.user_id and l.kind = 'like')))
    and not exists (select 1 from public.meet_suspensions s where s.user_id = p.user_id)
    and not exists (select 1 from public.meet_blocks b where (b.blocker = me.user_id and b.blocked = p.user_id) or (b.blocker = p.user_id and b.blocked = me.user_id))
    and (me.interested_in = 'everyone' or (me.interested_in = 'men' and p.gender = 'man') or (me.interested_in = 'women' and p.gender = 'woman'))
    and (p.interested_in = 'everyone' or (p.interested_in = 'men' and me.gender = 'man') or (p.interested_in = 'women' and me.gender = 'woman'))
    and (not p.only_liked or exists (select 1 from public.meet_likes l where l.liker = p.user_id and l.liked = me.user_id and l.kind = 'like'));
$$;
