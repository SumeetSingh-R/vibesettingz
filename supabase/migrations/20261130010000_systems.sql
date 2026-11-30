-- Western first outside India, Vedic first in India, each person free to switch.
-- 1. profiles.system: the person's own choice ('western' or 'vedic'); null means "follow where I am".
-- 2. meet_keys: the Western signs of the Sun, Moon, Venus, Mars and rising sign (1 to 12), so two people
--    can be scored in the Western way without seeing each other's birth details. Signs only, never exact
--    positions. Null until the person next opens the app; rising is null when the birth time is unknown.
-- 3. meet_preferences.min_score_western: the lowest Western score (out of 100) to show, beside the
--    existing lowest Vedic score (out of 36).
-- 4. The two functions that hand out match keys now include the signs.
alter table public.profiles add column if not exists system text check (system in ('western', 'vedic'));

alter table public.meet_keys
  add column if not exists sun_sign smallint check (sun_sign between 1 and 12),
  add column if not exists moon_sign smallint check (moon_sign between 1 and 12),
  add column if not exists venus_sign smallint check (venus_sign between 1 and 12),
  add column if not exists mars_sign smallint check (mars_sign between 1 and 12),
  add column if not exists rising_sign smallint check (rising_sign between 1 and 12);

alter table public.meet_preferences
  add column if not exists min_score_western smallint not null default 0 check (min_score_western between 0 and 100);

create or replace function public.meet_invite_person(p_user uuid)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('user_id', p_user,
    'name', coalesce((select display_name from public.meet_profiles where user_id = p_user),
                     (select split_part(trim(name), ' ', 1) from public.birth_profiles where user_id = p_user and is_self limit 1), 'Someone'),
    'gender', (select gender from public.meet_profiles where user_id = p_user),
    'keys', (select jsonb_build_object('moon_pada', moon_pada, 'mars_rashi', mars_rashi, 'mars_house', mars_house, 'lagna_rashi', lagna_rashi, 'time_known', time_known,
                                       'sun_sign', sun_sign, 'moon_sign', moon_sign, 'venus_sign', venus_sign, 'mars_sign', mars_sign, 'rising_sign', rising_sign)
             from public.meet_keys where user_id = p_user));
$$;

create or replace function public.discover_people(p_as uuid default null)
returns setof jsonb language sql stable security definer set search_path = '' as $$
  with me as (select * from public.meet_profiles where user_id = coalesce(p_as, (select auth.uid())) and public.meet_acts_for(user_id))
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
    and (p.discoverable or (exists (select 1 from public.meet_likes l where l.liker = p.user_id and l.liked = me.user_id and l.kind = 'like')
                         and exists (select 1 from public.meet_likes l where l.liker = me.user_id and l.liked = p.user_id and l.kind = 'like')))
    and not exists (select 1 from public.meet_suspensions s where s.user_id = p.user_id)
    and not exists (select 1 from public.meet_blocks b where (b.blocker = me.user_id and b.blocked = p.user_id) or (b.blocker = p.user_id and b.blocked = me.user_id))
    and (me.interested_in = 'everyone' or (me.interested_in = 'men' and p.gender = 'man') or (me.interested_in = 'women' and p.gender = 'woman'))
    and (p.interested_in = 'everyone' or (p.interested_in = 'men' and me.gender = 'man') or (p.interested_in = 'women' and me.gender = 'woman'))
    and (not p.only_liked or exists (select 1 from public.meet_likes l where l.liker = p.user_id and l.liked = me.user_id and l.kind = 'like'));
$$;
