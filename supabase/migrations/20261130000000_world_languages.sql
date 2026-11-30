-- The app now opens in English and adds six world languages: Spanish, Portuguese, French, Russian,
-- Japanese and Korean. The three columns that record a language accept them, and new accounts start in
-- English. Accounts on Hinglish go back to English: Hinglish has never been offered on the live site, so
-- every such row was put there by the earlier default, not chosen by a person. It stays in the menu.
alter table public.profiles drop constraint if exists profiles_language_check;
alter table public.profiles add constraint profiles_language_check
  check (language in ('en', 'es', 'pt', 'fr', 'ru', 'ja', 'ko', 'hg', 'hi', 'gu', 'mr', 'bn', 'ta', 'te', 'kn', 'ml', 'pa'));
alter table public.readings drop constraint if exists readings_language_check;
alter table public.readings add constraint readings_language_check
  check (language in ('en', 'es', 'pt', 'fr', 'ru', 'ja', 'ko', 'hg', 'hi', 'gu', 'mr', 'bn', 'ta', 'te', 'kn', 'ml', 'pa'));
alter table public.chat_messages drop constraint if exists chat_messages_language_check;
alter table public.chat_messages add constraint chat_messages_language_check
  check (language in ('en', 'es', 'pt', 'fr', 'ru', 'ja', 'ko', 'hg', 'hi', 'gu', 'mr', 'bn', 'ta', 'te', 'kn', 'ml', 'pa'));
alter table public.profiles alter column language set default 'en';
update public.profiles set language = 'en' where language = 'hg';
