-- A new account no longer starts as English. Its language stays empty until the person chooses one,
-- and until then the app reads in their browser's own language (a Hindi phone opens in Hindi).
-- Accounts that are on English today were never asked, so they are set to "not chosen" too; anyone
-- who picks English from the menu gets it saved as a choice like any other language.
alter table public.profiles alter column language drop default;
alter table public.profiles alter column language drop not null;
update public.profiles set language = null where language = 'en';
