-- Profiles for members anywhere in the world.
-- 1. Halal joins the food choices.
-- 2. favourite_food (one of a short list of cuisines) and other_info (free text, up to 300 characters).
-- 3. income_currency: the currency a person's income range is read in. The range itself stays one of
--    seven levels, so a filter compares levels, not converted amounts.
-- 4. discover_people hands out the three new fields (income currency only when the income is shown).
alter table public.meet_profiles drop constraint if exists meet_profiles_diet_check;
alter table public.meet_profiles add constraint meet_profiles_diet_check
  check (diet in ('vegetarian', 'eggetarian', 'non_vegetarian', 'vegan', 'jain', 'halal'));
alter table public.meet_profiles
  add column if not exists favourite_food text check (favourite_food in ('indian', 'italian', 'japanese', 'chinese', 'thai', 'korean', 'mexican', 'middle_eastern', 'mediterranean', 'french', 'spanish', 'american', 'other')),
  add column if not exists other_info text not null default '' check (char_length(other_info) <= 300),
  add column if not exists income_currency text not null default 'INR' check (income_currency in ('EUR', 'GBP', 'USD', 'INR'));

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
    and (p.discoverable or (exists (select 1 from public.meet_likes l where l.liker = p.user_id and l.liked = me.user_id and l.kind = 'like')
                         and exists (select 1 from public.meet_likes l where l.liker = me.user_id and l.liked = p.user_id and l.kind = 'like')))
    and not exists (select 1 from public.meet_suspensions s where s.user_id = p.user_id)
    and not exists (select 1 from public.meet_blocks b where (b.blocker = me.user_id and b.blocked = p.user_id) or (b.blocker = p.user_id and b.blocked = me.user_id))
    and (me.interested_in = 'everyone' or (me.interested_in = 'men' and p.gender = 'man') or (me.interested_in = 'women' and p.gender = 'woman'))
    and (p.interested_in = 'everyone' or (p.interested_in = 'men' and me.gender = 'man') or (p.interested_in = 'women' and me.gender = 'woman'))
    and (not p.only_liked or exists (select 1 from public.meet_likes l where l.liker = p.user_id and l.liked = me.user_id and l.kind = 'like'));
$$;
