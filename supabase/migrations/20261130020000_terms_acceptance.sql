-- Which version of the Terms and Privacy Policy a person is using the app under, and since when.
-- The app notes it when someone signs in; a new version of the terms is noted the same way.
alter table public.profiles
  add column if not exists terms_version text,
  add column if not exists terms_accepted_at timestamptz;
