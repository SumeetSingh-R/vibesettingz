-- A member's daily reading (and, later, the chart explanation) can be written the Western way as well
-- as the Vedic way. They are different texts from different facts, so each is stored under its own kind.
alter table public.readings drop constraint if exists readings_kind_check;
alter table public.readings add constraint readings_kind_check
  check (kind in ('chart', 'daily', 'chart_western', 'daily_western'));
alter table public.readings drop constraint if exists readings_check;
alter table public.readings add constraint readings_check
  check ((kind in ('daily', 'daily_western')) = (for_date is not null));
