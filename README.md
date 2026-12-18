# vibesettinz

Formerly Astro Book. The name and logo changed in November 2026; nothing else did. The GitHub repository is now `SumeetSingh-R/vibesettingz` (the old address, `astro-book-app`, redirects to it). The Netlify site and the Supabase project keep the name `astro-book-app`, which nobody using the app sees, and internal identifiers such as browser storage keys still start with `astrobook`.

Read your kundli. Meet people who fit it.

A free web app that draws a person's birth chart, explains it in plain words, and shows them people whose charts fit theirs, with family invited in on the person's own terms. Vedic and Western astrology; made for young adults in India.

**Positioning.** Astrology is what a person gets on day one, alone: their chart, a reading for each day, and answers from their own chart. Matching is what it leads to: a 36-point kundli match with the reasons shown, for someone they already know (by link) or for people they meet here. The person makes their own choices; a parent can help only as far as the person allows. The landing page (`web/src/pages/Home.jsx`) follows this order and says plainly that the app is new.

**Western first, Vedic first.** The app is made for Europe and the wider world first, with India in the same matching pool. It shows Western astrology first everywhere except India, where it shows Vedic first. The other system is always one switch away, and a switch made anywhere applies everywhere.

**Today's vibe in two systems.** `/api/today` takes `system: 'western' | 'vedic'` (Vedic when left out). The Western day (`engine/src/personalWestern.mjs`) uses the tropical chart only: the house today's Moon is passing through (the chart's own houses, or counted from the Sun sign when the birth time is unknown), the Moon's phase, the closest angle the Moon makes to a birth planet, and the houses the Sun, Jupiter and Saturn are in. It has its own prompt, which forbids Vedic vocabulary, and its readings are stored under their own kind (`daily_western`, migration `20261201000000_western_readings.sql`), so a member who switches systems gets a different text, not a relabelled one. Still written from Vedic facts for every member: the chart explanation ("In plain words") and "Ask your chart".

**Chats.** One page, `/chats/:id?`: everyone the member matched with on the left, the open conversation on the right. Under 900 px the two take turns, with a back arrow in the conversation. The page is not rebuilt when moving between conversations.

**Chart wheel.** Planet symbols are placed by `web/src/lib/wheel.js`: bodies closer than 10.5 degrees are fanned out on one ring with a line back to their true place, so symbols never overlap. Symbols are drawn with the bundled Noto Sans Symbols font; the Sun is drawn as a ring and a dot.

**Profiles that fit where a member lives.** The Vibe match profile and its filters follow the same Western-first or Vedic-first choice.

- *Lives in* searches every town and city in the dataset (`web/src/components/CityField.jsx`, the same `/api/places` search as the birth form) and keeps "Town, Country" as text. No coordinates are stored for it.
- *Food* includes Halal. *Favourite food* is one of a short list of cuisines, and *Anything else you would like people to know* is 300 characters of free text.
- *Background and family* (religion, community, mother tongue, gotra, family, parents, siblings) is shown in full to Vedic-first members. A Western-first member is not asked for it; if they saved something there earlier it stays theirs to change, folded behind its heading. A Western-first member is not scored on it, and their profile can reach 100% without it. The same rule hides the Background filters. Religion and mother tongue are chosen from a list; community stays free text.
- *Income* is one of seven levels plus the currency the person thinks in (EUR, GBP, USD or INR, set from the device's region for a new profile). "Income, at least" compares levels, so the fourth level in euros and the fourth level in rupees count the same. This is a ladder, not a currency conversion; the amounts per level are in `INCOME_STEPS` in `web/src/lib/meet.js`. Changing currency clears the chosen range so it is picked again on purpose.
- *Profile photo.* The round picture at the top of the profile opens the photo picker (or goes to the photos when there are some); the first photo is the profile photo.
- Migration: `20261130030000_profile_world.sql`.

- *How the place is known.* From the device's time zone (`Asia/Kolkata` means India). Nothing is asked and no location is looked up. Code: `web/src/lib/system.jsx`.
- *A person's own choice wins.* It is kept on the device and, when signed in, in `profiles.system`. Null means "follow where I am". The switch is on the landing page, on every score, on the horoscope, chart and chart-match pages, and in the account page.
- *What follows the choice today.* The landing page (headline, hero chart, wording), the horoscope by sign, the chart view, the chart-match page and its name in the menu, and the vibe score everywhere it appears.
- *The Western vibe score.* Out of 100, from the signs of the Sun, Moon, Venus, Mars and rising sign of the two people (`matchSigns` in `engine/src/match.mjs`). Two signs are read by how far apart they sit, the rule Western astrology uses for aspects, applied to whole signs. The weights are the app's own, because Western astrology has no single traditional score; the page shows every pairing so the total is not a black box. The Vedic score out of 36 is unchanged. Each person keeps one "lowest score to show me" per system.
- *What people can learn about each other.* To score two people without sharing birth details, `meet_keys` already held a few Vedic facts; it now also holds the five Western signs (a sign is 30 degrees wide, never an exact position). A sign is what people commonly put on a dating profile, but taken together with age these facts can narrow a birthday to within a day or two for someone who knows astrology. Birth time and place stay out of reach.
- *The Western chart page.* The wheel is tappable: choosing a house explains what it is about, the sign it starts in, and what sits there. Every planet row says what the planet stands for and how its sign colours it, and every aspect says what that kind of link means (`web/src/components/ChartView.jsx`, meanings in `web/src/lib/kundli.js`).
- *The landing page for Western-first readers* leaves out the family wording, the Family mode card and the family section; a Chart match card takes its place. Family mode itself is unchanged in the app.
- *Still Vedic underneath, for now.* The personal daily reading, the chart explanation and "Ask your chart" are written from Vedic facts whichever system is chosen. Profile fields (income in lakh, community, gotra, mother tongue) are also still the Indian set. These are the next stage.

**Terms, privacy and cookies.** Three public pages, `/terms`, `/privacy` and `/cookies` (`web/src/pages/Legal.jsx`), written from how the app actually works. They are a careful first draft, not legal advice.

- *Before real members join:* fill in `config/legal.mjs` (operator's legal name, postal address, contact email, governing law, and an EU representative if one is needed). Until then the pages show "to be added before launch" in those places. Have a lawyer read the pages, and confirm the transfer safeguards with Supabase, Netlify and Anthropic (their data processing agreements).
- *Acceptance.* The sign-in page says that continuing means accepting the Terms and the Privacy Policy; there is no box to tick. When someone signs in, the version they are under is noted in `profiles.terms_version` and `terms_accepted_at`. Change `version` in `config/legal.mjs` when the terms change in a way people should see again.
- *First visit.* One notice says what the device keeps and that using the app means accepting the terms. It is not a consent banner, because there is nothing to consent to: no advertising, analytics or tracking. If anything optional is ever added, it must be off until the person turns it on, and the Cookies page is where that switch goes.
- *Sensitive profile fields.* Who a person is interested in, and any religion or community they add, are sensitive under European law. The Vibe match profile form says, at the save button, that saving means agreeing to store and show them.
- *No other company is contacted to open the site.* The two main fonts are served by the app itself (`web/src/fonts.css`). Scripts for some languages still load from Google Fonts when that language is chosen; the Cookies page says so.
- *Source code link.* Swiss Ephemeris is used under the AGPL, which requires offering the source to people who use the site. The link lives in the Terms (section 12) instead of the About page. Do not remove it without buying a Swiss Ephemeris professional licence.
- The legal pages are in English only and are never machine-translated.

**Place search.** About 135,000 towns and cities in every country, each with its region (state, province, county) and time zone: `npm run build:places` builds it from GeoNames data. Region names come from `scripts/admin1.json`.

**Voice and names.** The app opens in English and is read in 17 languages: English, six world languages (Spanish, Portuguese, French, Russian, Japanese, Korean), Hinglish, and nine Indian languages. A person changes the language from the menu at any time, and the choice is kept with their account. Hinglish (English with everyday Hindi mixed in, in Roman letters) is one of the choices, written for young adults in India.

| What it is | What the app calls it |
|---|---|
| Meeting people (swipe or browse) | Vibe match |
| Comparing charts with someone you know, by link | Vibe check |
| The 36-point kundli score | Vibe score, always shown out of 36 kundli points |
| The tests that went best for two people | Green flags |
| The one thing worth discussing | Talk about this |
| The reading for the day | Today's vibe |
| A parent helping, on the person's terms | Family mode |
| Suggested first messages | Icebreakers |
| Comparing any two saved charts | Kundli match |

Older sections of this file still use the earlier names (meet and match, family help, invite to match).

How Hinglish works: it is a language choice with the code `hg`, marked as English underneath (`config/languages.mjs`). Its lines are written by hand in `i18n/seed/hg.mjs` and ship with the app; anything not written there reads in English, so nothing is machine-translated and nothing waits for the server. Safety, privacy, errors and settings are left in plain English on purpose. Readings and answers written by the AI model are asked for in Hinglish (`api/lib/prompts.mjs`); text the engine writes stays in English.

World languages: `config/languages.mjs` marks Spanish, Portuguese, French, Russian, Japanese and Korean with `world: true` and a `voice` note (which variety, and how to address the reader). For these the translator and the AI readings do not assume the reader knows Jyotish words. Each has a hand-written starter set of about 130 lines in `i18n/seed/<code>.mjs` covering the header, landing page and sign-in; the live site's translator fills in the rest on first use and never overwrites the hand-written lines. English dates follow the reader's own English (US, UK, India and so on) when the browser says which. New accounts start in English (`20261130000000_world_languages.sql`). Russian, Japanese and Korean load a Noto Sans font for their script.

## Stack

- **Frontend:** React on Next.js (App Router), deployed on Netlify (project `vibesettingz`), live at https://www.vibesettinz.com (vibesettinz.com redirects there; the project's own address is vibesettingz.netlify.app)
- **Backend:** Node.js. The API is one Next.js route (`app/api/[...path]/route.js`) that hands each request to a handler in `api/`. Data, sign-in, photo storage and the live socket are Supabase (project `astro-book-app`, Mumbai region)
- **Calculations:** own engine built on Swiss Ephemeris (no external astrology API)
- **Readings and answers:** an AI model (Claude Haiku, through the Anthropic API) writes plain-language text from facts the engine has already calculated

## First version scope

- Sign up and save birth details (date, time, place)
- Vedic chart (kundli) and Western natal chart, drawn, with planet and house details
- Compatibility matching
- Daily horoscope

## Second version: readings for people who don't read charts

- **In plain words:** each saved chart is explained area by area (nature, work, money, marriage, family, wellbeing, current period), with the chart factors behind each note. Written once per chart and language, then stored.
- **A personal day:** the signed-in Today page reads each day against the person's own chart (Moon's house from the birth Moon and lagna, tara bala, dasha, Sade Sati), not their sign alone.
- **Ask your chart:** questions in plain words, answered from that chart. English and Hindi.

The rule throughout: **the engine calculates, the model only explains.** The model is given the chart as facts (house lords, occupants, aspects, dignity, dasha periods) and, for timing questions, a table of month ranges the engine has worked out from the dasha lords and the Jupiter and Saturn transits. It is told to use nothing else, to give timing as month ranges and never dates, and not to predict death, illness, the sex of a child, or the results of exams, court cases or markets. The person's name, email, birth date, birth time and birth place are never sent to the model: only their age, the calculated positions and the question.

## Third version: a consumer app

- **One profile:** a new account is asked for its birth details once (`/welcome`). They are kept as the birth profile marked `is_self` and feed Today, the chart, matching and questions. `/profile` edits them, with the reading language (`profiles.language`) and sign out.
- **New look:** lavender ground, a lilac-to-peach gradient, violet actions, Quicksand headings (the logo's font; Fraunces before the rebrand) with Mukta text, the owl-heart logo, and the arch as the repeated shape. Light theme only.
- **Clickable kundli:** tap a house to read what it stands for, how its lord is placed, and whether the person's current dasha period brings it into focus (`readHouse` in `web/src/lib/kundli.js`).
- **Time picker:** hour, minute and AM/PM in place of the browser's time field.
- **Phones:** a bottom tab bar (Today, My charts, Ask, Matching).
- **About page:** what the app is and how it works, at `/about`, linked from every footer. Credits are in the Terms.

## Fourth version: ten languages and remembered data

**Languages.** The whole app (interface, engine-written sentences, AI readings and answers) can be read in English, Hindi, Gujarati, Marathi, Bengali, Tamil, Telugu, Kannada, Malayalam and Punjabi. The list is `config/languages.mjs`.

- English text is the key: components call `t('Save')` (`useT()` in `web/src/lib/language.jsx`). Text kept in tables outside components is marked with `msg('…')`.
- `npm run build:strings` (part of `npm run build`) reads the source and writes the catalogue of every string, `i18n/catalog.mjs`, plus `i18n/version.mjs`. Proper names (rashis, grahas, nakshatras, matching terms) come from the engine through `i18n/names.mjs`.
- `GET /api/i18n?lang=gu` returns the catalogue in one language. Hindi is bundled and hand-written (`i18n/seed/hi.mjs`), so it needs no AI. Every other language is translated once by the AI model, in small batches, and kept in the site's Netlify Blobs store (`api/lib/store.mjs`, `api/lib/translate.mjs`); later visitors get it from there and from the CDN. Only text the app itself wrote is ever translated, never text typed by a visitor.
- Engine-written sentences in API answers (horoscope, match notes, the day's theme) are translated the same way on the server. AI readings and answers are written directly in the chosen language.
- Without `ANTHROPIC_API_KEY`, Hindi still works in full; the other languages stay in English until the key is set.
- Fonts for each script are loaded from Google Fonts only when that language is chosen.

**Remembered data.** `web/src/lib/cache.js` keeps what the app has loaded (profile, charts list, each chart, readings, today, horoscope, conversation, match results) in memory and in the browser's storage, per signed-in person. Pages show the remembered answer at once and refresh it quietly when it has aged; edits forget what they make stale; signing out wipes everything. The server also runs its independent database lookups together instead of one after another.

There is no Redis: readings and charts are already stored in Supabase, translations in Netlify Blobs, and the waiting people noticed was the browser asking again for things it already had.

## Fifth version, in stages: meet and match

The plan is a profile other people can see, a swipe-and-browse Discover ranked by kundli match and preferences, likes, and chat after a mutual like. The clickable prototype has every screen. It is being built in stages.

**Stage 1 (built): a person's own profile, photos and preferences.** Nothing is visible to other people yet.

- `/me`: photos (up to 6, shrunk in the browser to 1600px JPEG), "I am / show me / looking for", a prompt, the basics, background and family (religion, community, mother tongue, gotra, income as a range, family), each of religion, community and income with its own "show" switch, and the signs from the person's kundli. A completeness bar names the next thing to add (`web/src/lib/meet.js`).
- `/me/preferences`: who to show, age, height, income, looking-for, marital status, religion, community and mother tongue (empty means open to all), the lowest kundli score to show, a Manglik preference, the two visibility switches, and deleting the profile.
- Tables `meet_profiles`, `meet_preferences`, `meet_photos`, and the private storage bucket `meet-photos`; every row and file is readable and writable by its owner only (`supabase/migrations/20261127010000_meet_profile.sql`). Profiles can only be made by adults (18+), checked by the database policy.
- Birth date, time and place are never part of this profile. Only the year of birth (for age) and, later, the signs needed for matching are shared.

**Stage 2 (built): Discover, likes and photo review.**

- `/discover`: everyone the person can meet, as one card at a time (Swipe) or a list (Browse all), best fit first, with "Why you fit": the strongest of the eight tests, the one thing to talk about, and which preferences fit. `/matches` lists mutual likes.
- Scores are real Ashtakoot results computed in the browser by the same engine (`scoreBetween` in `web/src/lib/meet.js`). Each person shares only "match keys" (`meet_keys`): the nakshatra quarter of the Moon and where Mars sits. A test proves the score from keys equals the score from full charts. A man and a woman take the groom and bride roles; any other pair is ordered by id so both see the same score.
- Other people never read the profile tables. `discover_people()` returns a filtered copy: only discoverable profiles whose "show me" fits both ways, with religion, community and income removed where switched off.
- Photos are `pending` until a reviewer approves them (in the admin portal, for accounts listed in `meet_admins`). Only approved photos of discoverable people can be fetched by others. People cannot change a photo's status themselves.
- Likes and passes are in `meet_likes`; a person can see who liked them.

**Admin portal (built).** Reached from the Profile page by admins only; its address is not listed in `robots.txt` or the sitemap. Admins sign in like anyone else; a row in `meet_admins` (role `owner` or `reviewer`) is what the database checks on every admin action, so the page itself grants nothing.

- Overview: counts of accounts, profiles, photos to review, likes, mutual matches and suspensions.
- Photos: approve or reject.
- Reports: what people have reported, with suspend or close.
- People: search profiles, suspend one with a reason the person sees, or restore it. A suspended profile leaves Discover and its photos are hidden.
- Team (owners only): add an existing account by email as reviewer or owner, or remove someone. Reviewers never see emails.
- Admins cannot see birth details, charts, readings or conversations. The first owner is added once, directly in the database.

**Stage 3 (built): chat, block, report and unmatch.**

- `/chats` lists matches with the latest message and an unread count; `/chats/:id` is the conversation, with three conversation starters and both Moon signs when it is empty. New messages are fetched every few seconds while a chat is open.
- A message can be sent only while both people like each other, neither has blocked the other and neither is suspended (`meet_can_chat`, checked by the database on every insert). Messages cannot be edited or deleted.
- The safety menu in every chat: unmatch, block, or report (reason, optional details, and "also block"). Blocking removes each person from the other's Discover and chats.
- Admin portal, Reports tab: open reports with the reason and what the reporter wrote; "Suspend and close" or "Close". Admins never see conversations.

- `/people/:id` is another person's full profile: photos, details, the signs from their kundli (never their birth details), why the two fit, and all eight tests with scores. Like, pass, open the chat, or report and block from there.
- Pausing a profile takes it out of Discover but existing matches keep each other in their chats and can still see approved photos (`20261127050000_meet_matches_stay.sql`).

**Invite to match (built).** `/invite` makes a link (`/m/<code>`, valid 7 days) to send to someone you already know. They sign up or sign in, add their birth details if they have none, accept, and both people see the 36-point result with reasons and all eight tests. Neither needs a meet-and-match profile. Only a first name and the match keys are shared (`open_invite`, `accept_invite`, `my_invites` in `20261127060000_meet_invites.sql`).

**Message limits (built).** The database checks every message: at most 20 a minute and 500 a day from one person, and at most 5 to someone who has not replied yet. The chat explains the limit in plain words and pauses the message box while waiting for a first reply. Message times are set by the database, so a limit cannot be dodged by back-dating.

**Link previews (built).** When a link is pasted into a chat or a post, the card comes from `pageMeta` in `web/src/lib/seo.mjs`: each public page gives its own title, line, address and picture. A vibe check link (`/m/<code>`) names the person who sent it ("Neil sent you a vibe check") and uses its own picture. The two pictures (`public/share-home.jpg`, `public/share-vibe.jpg`) are drawn from the pages in `scripts/share` by `node scripts/build-share-images.mjs <playwright> [chrome]`, with everything that matters inside the middle square because many apps crop to a square. Give a changed picture a new file name: apps keep the old one for a long time.

**The blog (live since 18 December 2026).** Twenty posts from the blog plan of 17 December 2026, one every Friday from 11 December 2026, each going out by itself on its day with nothing built or deployed.

- **The plan** is `web/src/lib/blog/schedule.mjs`: each post's number, address, audience, keyword and Friday. Post 7 keeps the Friday before Valentine's Day (12 February 2027) and post 10 takes its earlier slot; the rest run in plan order.
- **The text** is in the code, five posts to a file (`web/src/lib/blog/posts.mjs`, `posts-b.mjs`, `posts-c.mjs`, `posts-d.mjs`), so every change to a post is reviewed like any other change. Drawings and generated tables are in `web/src/components/blog/assets.jsx`; their numbers come from the engine.
- **When a post goes out** is in the database: table `blog_posts` (migration `20261217020000_blog.sql`, seeded from the plan). A post is out when its status is `scheduled` and its time, 9:00 in the morning India time, has passed. Functions `blog_list` and `blog_post` answer for everyone; `admin_blog` and `admin_blog_set` are for staff. Nobody reads the tables directly.
- **Pages**: `/blog` and `/blog/<slug>` (`app/blog`, `web/src/pages/Blog.jsx`). The server asks the database which posts are out and the pages are worked out again every ten minutes (`api/lib/blog.mjs`), so a post appears within ten minutes of its time. A post that is not out answers "not found". Staff read a waiting post at `/admin/blog/<slug>`.
- **For search engines**: each post carries Article and FAQPage data and its own link-preview picture (`public/blog/<slug>.jpg`, drawn by `scripts/build-blog-images.mjs`). Posts that are out are added to `/sitemap.xml`, `/llms.txt` and the feed at `/blog/rss.xml`, each refreshed hourly.
- **Clicks** on the two call-to-action buttons in a post are counted per post, per place and per day (`blog_click`, table `blog_clicks`). No person is recorded. Admin, Blog tab shows the totals.
- **Admin, Blog tab**: all twenty posts with their state, a preview, a change of day, and take down or put back.
- `web/test/blog.test.mjs` checks the schedule, the database seed, the pictures, and each post against the plan's rules: lengths, the opening answer, FAQ lengths, the keyword's places, links, and wording.
- To change a post's text or add a post: edit the files above, run the picture script if a title changed, and deploy. To change only a day, use Admin.

**Pages that explain the methods (live since 18 December 2026).** Public pages written for people who search before they sign up. They are sent in English and change to the reader's language in place (see "The long pages in every language" below); they do not have a separate address per language.

- `/kundli-matching`, `/birth-chart`, `/vibe-score` (`web/src/pages/Guides.jsx`): kundli matching test by test with its doshas and cancellations, the Western birth chart and synastry, and the full scoring method with a worked example. Every number on them is read from `engine/src/match.mjs`, so a page cannot say one thing while the app does another.
- `/compatibility` and `/compatibility/<pair>` (`web/src/lib/pairs.mjs`, `web/src/pages/Compatibility.jsx`): twelve pairs of signs to begin with, every sign in two. A page gives the signs' facts, what the distance between them means, the points the pairing earns in the vibe score, and what the 36-point match says when these are the two Moon signs (`moonSignPair`). To add a pair, add one line to `PAIRS`.
- Each sign's horoscope page now carries today in more detail, the week ahead, what changes in the sky that week, and the sign's own facts (`weekSky` and `weekFor` in `engine/src/horoscope.mjs`). Each day's line is the opening of that day's own reading, so the two always agree. No AI model is involved.
- The home page links to these pages, and so does the footer. The home page's questions are also given to search engines as `FAQPage` data, and every page says who the site is as `Organization` data (`web/src/lib/seo.mjs`, `web/src/lib/homeFaq.mjs`).
- The About page names the same representative and email as the Terms.

**Hinglish in India (live since 18 December 2026).** A new visitor in India who would otherwise read in English reads in Hinglish (`openingLanguage` in `config/languages.mjs`); a browser set to Hindi, Tamil or another language of ours still gets that language, and everywhere else English stays English. It applies until the visitor picks a language. The place is read from the device's time zone, as for Vedic-first. A new account keeps the language its owner joined in. Hinglish now covers the home page, its questions and the horoscope pages (250 hand-written lines).

**What search engines and AI assistants are told (built).** Three small files, all written from one list, `PUBLIC_PAGES` in `web/src/lib/seo.mjs`: every page a visitor can read without an account. A new public page is added to that list once.

- `/sitemap.xml` (`app/sitemap.js`): every public page with its full address. A date is given only where it is true: today for the pages that carry the day's reading, the legal version's date for Terms, Privacy and Cookies, and none for the rest.
- `/robots.txt` (`app/robots.js`): members' pages and the backend are closed; public pages, vibe check links, family invite links and the two files here are open. The same rules apply to every crawler. The staff area is not named.
- `/llms.txt` (`app/llms.txt/route.js`, text in `web/src/lib/llms.mjs`): a short guide for AI assistants in the llmstxt.org format: what the site is, the facts its own pages state, and a link to each public page. Every page points to it with `<link rel="describedby">`. It holds no member numbers, reviews or contact details.

Tests in `web/test/seo.test.mjs` check that each listed page is a real page, that robots.txt leaves it open, and that the sitemap and `/llms.txt` list the same pages.

**Growing the member base (built).** Two things, both in migration `20261216020000_city_unlock_vibe_teaser.sql`.

- *A first look from a vibe check link.* `/m/<code>` is open to everyone. Someone with no account types their birth details and `POST /api/vibe` returns the real score with the person who sent the link, and only that: the reasons stay on the server until there is an account, and nothing typed is stored. The details are carried into sign-up, and the new member lands back on the link to accept it. A link answers at most 300 first looks. To score a visitor the server reads the sender's first name, gender and match keys through `invite_teaser`, which anyone holding the link can also call; a member who opens the link has always been given the same. So the lock is a reason to sign up, not a wall around those chart facts, and the Privacy page says so.
- *Vibe match, city by city.* With the rule on, finding new people opens in a city once 200 members live there (one account counts once; suspended accounts do not count), and `discover_people` answers nobody until then. A locked member sees the real count as a sky of stars and a bar, and is asked to invite people; chats and existing matches are untouched. An owner sees every city in **Admin, Cities**, can open one early or lock it again, and switches the whole rule on or off. The rule is **off** when the migration is applied, so nothing changes until an owner turns it on. When a city opens, each member there gets a notification, and a phone or desktop alert if alerts are set up. A city that has reached the number stays open.

**Notifications (built).** A bell in the header and a count on Chats. The database writes a notification when a like completes a match, when a photo is approved or rejected, and when an invite link is accepted; unread messages are counted from the messages themselves. Admins also see how many photos and reports are waiting. `/notifications` lists them and marks them as seen. The app asks once a minute while it is open (`meet_inbox`); nothing is sent by email or to a phone (`20261127070000_meet_limits_notifications.sql`).

**Live delivery (built).** Messages, read receipts ("Seen") and notifications arrive over a socket, using Supabase Realtime: one connection per signed-in person, opened in `web/src/lib/inbox.jsx`, listening for changes to their own rows in `meet_messages` and `meet_notifications`. Row level security decides what a person is sent, so no extra server or secret is involved. If the socket cannot connect, the chat falls back to asking every 6 seconds; with it connected, it still asks every 30 seconds as a safety net. The free Supabase plan allows 200 people connected at the same time (`20261127090000_meet_live.sql`).

**Account deletion (built).** A person can delete their own account from the profile page; an owner can delete someone's account from the People tab of the admin portal (not their own, and not a team member's until they are taken off the team). Deleting the sign-in record removes everything that belongs to it, because every table refers to it with `on delete cascade`. Photo files go first, through the storage service, and the database refuses to delete an account while any file is left. The last owner cannot delete their own account (`20261127100000_account_deletion.sql`).

**Typing and online (built).** "Dev is typing…" is sent over a private socket channel named for the two people; the database lets only that matched pair join, listen or send (`meet_chat_topic_ok`, policies on `realtime.messages`). Online status needs no extra connection: each inbox check notes the time, and a person seen in the last two minutes shows a green dot to their matches only. "Show when I am online" on the profile page turns it off both ways (`20261127110000_meet_typing_online.sql`).

**Family help (built).** A person invites a parent (or another family member) with a one-person link from `/family`, and chooses what they may do: seeing people and suggesting them is always included; liking or passing, and reading and replying to chats, are separate switches. The person can change these, pause the helper or remove them at any time, and sees a list of everything the helper did. The helper signs in with their own account (no birth details needed) and uses the same Discover, profile and chat pages under `/family/<person>/…`, with a bar that says whose pages they are.

How it is enforced: the database function `meet_acts_for(person, what)` answers whether the signed-in person may act for someone, and the row level security policies on profiles, filters, match keys, likes and messages use it. Every like and message made by a helper is stamped by the database (`acted_by`, `sent_by`), messages show "Sent by family" to both sides, and a profile with an active helper says so to other people. A helper never sees birth details, and cannot edit the profile, photos or filters, block, report, or invite others (`20261127120000_family.sql`).

**Alerts when the app is closed (built, switched off until set up).** Web push: a person turns alerts on for their device from the Notifications page, and gets one for a new message, a match, an accepted invite, a family update or a photo review. An alert never contains what a message says. No outside service or account is involved.

- *How it is sent.* After the action, the app asks `POST /api/push { to, kind }`. The database function `push_targets` decides whether an alert is due: the caller must really have just caused it (their message or notification from the last two minutes), the same alert must not have just been sent, and the person must not be looking at the app. The server function then sends to that person's devices with the `web-push` library and forgets devices that no longer exist.
- *Setup, once, by an owner.* Admin portal, Alerts tab: make a pair of keys (made in the browser, shown once), paste them into Netlify as `VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY`, deploy. Until then every part of this reports "not set up" and the app behaves as before.
- *Files.* `public/sw.js` (shows the alert, opens the page when tapped; no caching), `public/manifest.webmanifest` and icons (needed for iPhone, where alerts work only from the Home Screen), `web/src/lib/push.js`, `api/lib/push.mjs`, `netlify/functions/push.mjs`, `20261127130000_push.sql`.
- *A known trade-off.* The server function runs as the signed-in sender, like every other function here (no admin key). So a person who may alert someone could also read that someone's device addresses by calling the database directly. Those addresses are useless without the private key, which only the server has.

## Logo files

The logo is the owner's approved artwork (an image, not a drawing in code), so the files are PNGs cut from it.

| File | What it is | Where it is used |
|---|---|---|
| `public/brand/logo-symbol.png` | The owl-heart emblem for light backgrounds, full size | The master copy; link-preview pictures |
| `public/brand/logo-symbol-small.webp`, `logo-wordmark-small.webp` | The emblem and the word, at three times the size the header shows them | Header, on every page |
| `public/brand/logo-symbol.webp` | The emblem at full size, in a lighter format | Sign-in page |
| `public/brand/logo-symbol-light.png` | The same emblem for dark backgrounds | Not used yet |
| `public/brand/logo-wordmark.png`, `logo-wordmark-light.png` | The word "vibesettinz" on its own, indigo and cream | The master copies |
| `public/favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | App icons on midnight indigo | Browser tab, Home Screen, alerts |
| `public/share.png` | The picture shown when the link is shared | Link previews |
| `brand/vibesettinz-logo-dark.png` | The full logo on midnight indigo, with the image generator's two corner marks removed | Source artwork; not shipped with the site |

The SVG files in the owner's logo package are a simplified redraw of this artwork and are not used. The app's colours are unchanged; headings use Quicksand, the font of the wordmark.

## The long pages in every language (live since 18 December 2026)

The interface has been in fifteen languages for a while. The long pages were English only: the guides (`/kundli-matching`, `/birth-chart`, `/vibe-score`, `/compatibility` and the sign pairs), the longer text on each sign's horoscope page, and the blog with its drawings. They are now translated in full into all fifteen languages: the nine Indian ones (Hindi, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam, Punjabi) and the six international ones (Spanish, Portuguese, French, Russian, Japanese, Korean), about 34,000 words in each. `i18n/content/pending.json` lists what a language lacks and is empty today; if a unit is ever missing, that page or post reads in English there with a notice.

- **Same address, changed in place.** A page is sent in English and changes to the reader's language once it has loaded, exactly as the menus do. There are no `/hi/…` addresses, so search engines read these pages in English only.
- **One small file per page and language.** `i18n/content/<language>/<unit>.mjs`, where a unit is `pages` (guides, sign pairs, sign pages), `blog` (the blog's own words, post titles and summaries), `drawings` (words inside the blog's diagrams), `cards` (the items of the checklist cards inside posts) or `post-01` to `post-20`. A file is fetched only when someone reads that page in that language, so none of this adds to any other screen. A post's file is about 4 KB.
- **How a page asks for a line.** `const c = useContent('pages')`, then `c('What you need')` or, for a sentence with a link or bold in it, `<Rich text={c('See [how the score works](/vibe-score).')} />`. Names and numbers go in as `{0}`, `{1}` so each sentence is translated whole. A line that is not in the page's own file is looked up in the interface's dictionary (sign and planet names), and failing that reads in English. See `web/src/lib/content.jsx`.
- **Keys, not paragraphs.** In the files a line is found by a short key made from its English text (`web/src/lib/contentKey.mjs`). If the English changes, the old translation is no longer found, the line reads in English, and `web/test/content.test.mjs` names it.
- **Where the English comes from.** `scripts/content-units.mjs` gathers every line: it reads the screens for `c('…')` and `cm('…')`, and the data files (posts, sign pairs, sign facts, the engine's reading titles) directly.
- **Making the files.** Translators write one JSON array per unit, lined up item for item with the English. `node scripts/build-content.mjs <folder>` turns those into the files above and rewrites the list the site loads them from (`web/src/lib/contentFiles.js`). A file that does not line up is left out and named.
- **What the tests hold.** Every line a page shows is in some unit; every line of a translated unit has a translation; links, bold and `{0}` placeholders are intact; nothing is left in English or in the wrong script; and the units still missing are exactly the ones `pending.json` lists.

**Tables on a phone.** Tables on these pages never have to be slid sideways. Their text wraps (`.guide .table-wrap` in `web/src/styles.css`), short cells such as a name or a number stay on one line, and a table that still cannot fit, which happens on a narrow phone in a language with long words (Russian, Tamil, Telugu, Malayalam), is shown one row under another with each value under its column's heading. `web/src/components/TableWrap.jsx` decides that by measuring the table, and measures again when the screen or the language changes. Every table on a long page goes inside `<TableWrap>`; the sign-pair grid keeps its own layout. `web/test/tables.test.mjs` holds this. Measured at 360 px: all 31 tables fit in all 17 languages, 24 of the 527 as stacked rows.

Not translated: the legal pages (English on purpose), page titles and descriptions sent to search engines, and the staff preview notice.

The translations were written by AI helpers working from one guide and the interface's own word list, then checked by machine for structure. For each of the fifteen languages a second helper then went over all 24 files as an editor: one word per term, app labels as the interface writes them, link words matching post titles, numbers and ordinals written the natural way. French addresses the reader as "tu", as the interface does. Every long page was opened in each of the fifteen languages on a small phone and on a desktop, with no overflow, cut-off drawing text or leftover English. **No native speaker has read them.** Before a language's posts are promoted, have someone who reads it check at least the first post and the kundli matching guide.

## How heavy a page is (measured on a local build; live since 18 December 2026)

What a phone downloads to open a page for the first time, compressed, measured on a local build:

| Page | Before | After |
|---|---|---|
| Home | 540 KB | 395 KB |
| A sign's horoscope | 543 KB | 406 KB |
| Kundli matching guide | 481 KB | 395 KB |
| Blog list | 531 KB | 400 KB |
| A blog post | 559 KB | 428 KB |
| About | 449 KB | 361 KB |
| Sign in | 466 KB | 423 KB |

Three changes made the difference, and each has a test in `web/test/fonts.test.mjs`:

- **The header logo.** The header drew a 290 px picture at 40 px. It now uses copies made at three times the shown size: 22 KB for both in place of 109 KB.
- **The symbols font.** The full font is 60 KB and holds thousands of shapes; the site draws 26. `scripts/build-symbols-font.py` cuts it down to those (3 KB). Run it again when a new symbol is added.
- **The blog's text.** Every blog page used to bring all twenty posts with it (about 50 KB). The server now hands a page the one post it shows. The prototype and the staff preview, which have no server page to do that, fetch the text when it is asked for.

The guide, sign and blog pages carry 1 to 7 KB for the code that shows a page in the reader's language. The translations themselves, and the list of where they are, are fetched only by a reader who is not reading in English (about 4 KB for a post).

What is left is mostly the code every page needs: React (70 KB), the sign-in and database client (about 75 KB with the app's shared code), the app's own screens, and the text fonts (57 to 92 KB).

## How the Next.js app is put together

The app moved from Vite and React Router to Next.js on the `nextjs` branch. The screens did not change; what serves them did.

- **Pages** are files in `/app`. Each one is a few lines that show a screen from `web/src/pages`. Three folders in brackets group members' pages by the check they share, written once as a layout: `(account)` signed in, `(member)` signed in with birth details saved, `(family)` a family helper acting for someone.
- **Public pages are written on the server**: landing, `/horoscope`, a page per sign (`/horoscope/aries` …), About, Terms, Privacy, Cookies and sign-in. Their HTML arrives with the text in it, including today's reading, so search engines and link previews see real content. They are rebuilt at most every half hour. `app/sitemap.js` and `app/robots.js` list them; members' pages are marked not to be indexed.
- **Taking over the server's HTML** (`web/src/lib/hydration.js`, `web/src/shell/ClientRoot.jsx`). The server writes every page for a visitor nobody knows yet: English, Western-first, signed out. The browser takes that over exactly as it is, then starts the app again in place with what the device knows (who is signed in, their language, their system). Anything read from the device waits for that moment. A returning visitor whose saved language or system differs has the page kept out of sight for that instant, so they never see the wrong version flash by.
- **Moving between pages** goes through `web/src/lib/router.jsx` (`Link`, `NavLink`, `Navigate`, `useNavigate`, `useParams`, `useLocation`), written on top of `next/link` and `next/navigation`. Screens import from there, never from a routing library.
- **Chats** is a layout (`app/(member)/chats/layout.jsx`), so the list of people stays in place while the address moves between `/chats` and `/chats/<person>`.
- **The backend** is `api/routes.mjs`: a table from address to handler, the same handlers the tests call. Swiss Ephemeris stays an ordinary Node module (`serverExternalPackages` in `next.config.mjs`) and its `.wasm` and `.data` files are shipped with the server route (`outputFileTracingIncludes`, and `included_files` in `netlify.toml`).
- **Testing every screen without accounts:** `DEMO=1 npx next build && DEMO=1 npx next start` runs the same Next.js site on the prototype's stand-in backend, with the strip for switching person. It builds into `.next-demo`, never into the real build.

Not yet checked, because it needs a deploy: that Netlify's Next.js adapter ships the ephemeris files with the server route. The build's own file list includes them (`.next/server/app/api/[...path]/route.js.nft.json`), and `netlify.toml` asks for them as well.

## The clickable prototype

`npm run build:prototype` builds the same app with a stand-in backend, so every screen can be clicked through with no server, no accounts and no deploy. It replaces the earlier design canvas, which showed screens as pictures.

- *What it is.* The real pages and components, started from `web/src/demo/main.jsx` with Vite. `web/src/App.jsx` is its table of pages (keep it in step with `/app`), and its build swaps `web/src/lib/router.jsx` for the React Router version, `router.vite.jsx`. Every request the app makes (sign-in, the database, the server functions) is answered in the browser by `web/src/demo/backend.js` from a made-up world: a member called Asha, eight people she can match with, her mum who helps through Family mode, her papa who has an invite waiting, plus chats, notifications, a report and admin rights. Nothing leaves the page.
- *What works.* Liking and matching, chat (the sample people "type", read and answer), message limits, vibe checks, Family mode from both sides, photo upload and admin review, filters, saved charts, kundli match, notifications, account deletion, and Hinglish, English and Hindi. Changes are remembered in that browser until "Start over".
- *What is a fixed sample.* The chart, the readings, today's reading, the kundli match result and the answers to questions (each answer says so). Vibe scores and the horoscope are real: `scripts/build-demo-data.mjs` works them out with the engine when the prototype is built. Other languages and alerts need the live site.
- *The strip at the top* (`web/src/demo/DemoBar.jsx`) lists every screen and lets the viewer switch person. It is not part of the product and is not in the normal build.
- *Rules it follows.* `backend.js` copies the database's rules where a screen depends on them (who sees what, what a helper may do, limits, notifications). It is a copy for showing the product, not a test of those rules; the migrations stay the source of truth.
- *Small changes to the app for it.* The frame (`web/src/shell/Shell.jsx`) takes an optional `overlay`; `web/src/lib/site.js` holds the three things that depend on where the app is served (address for copied links, reload after deletion, logo path).

Output goes to `web/dist-prototype/` (`index.html` plus `assets/` and `brand/`), which can be opened from any static host or published as a page.

## Before the next deploy

Everything from "ten languages" onward is saved here and in the database but not yet deployed. One deploy publishes all of it. A checklist for that day:

1. In Netlify, add `ANTHROPIC_API_KEY` (readings, answers, and every language other than English, Hinglish and Hindi; the six world languages show their first screens without it) and, for alerts, `VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY`.
2. Deploy once, from `main` (the Next.js app; the `nextjs` branch is an older copy of the same work and can be deleted). Commit messages carry `[skip netlify]`, so a deploy has to be started by hand in Netlify (Deploys, Trigger deploy) or by a commit without that tag. After it, open `/api/horoscope?system=western` on the live site: twelve readings back means the chart engine's files travelled with the build.
3. With two real accounts: save a meet profile, upload a photo, approve it as admin, like each other, send a message (it should arrive at once, with "typing" and "Seen"), open an invite link, invite a family helper and act as them, turn alerts on and close the tab, delete the test account.
4. In Supabase, check Realtime is on for the project (Database, Publications: `meet_messages` and `meet_notifications` are in `supabase_realtime`).

### Switching the AI on

Set these in the Netlify site's environment variables (never in the code):

| Variable | Required | Meaning |
|---|---|---|
| `ANTHROPIC_API_KEY` | Yes | API key from the Claude Console |
| `AI_MODEL` | No | Model id. Default `claude-haiku-5-5` |
| `AI_EFFORT` | No | Thinking effort. Default `low` |

Without a key the app still works: readings fall back to fixed text built from the same facts, and "Ask your chart" says it is not switched on. Each person can ask 10 questions a day (`ASK_LIMIT` in `api/lib/handlers.mjs`); the count is kept in the database by a function the browser cannot reset.

## Repository layout

| Folder | Contents |
|---|---|
| `engine/` | Calculation engine and its tests |
| `api/` | API handlers, place search and their tests |
| `app/` | Next.js pages, layouts, the API route, sitemap and robots |
| `public/` | Static files: icons, logo, web manifest, service worker |
| `config/` | Public client configuration (Supabase URL and publishable key) |
| `supabase/` | Database migrations |
| `scripts/` | Build scripts (place dataset, i18n catalogue, prototype sample data) |
| `web/src/` | The screens, components and browser-side code the pages show |
| `web/src/demo/` | The clickable prototype: sample world and stand-in backend |

## Engine

```bash
npm install
npm run build:places   # generates the place-lookup dataset
npm test               # engine + API tests
npm run dev            # the site and its API on http://localhost:3000
npm run build          # place dataset + translation catalogue + Next.js build
npm start              # serves the built site
```

| Function | What it returns |
|---|---|
| `computeChart({ date, time, timezone, latitude, longitude })` | Western (tropical, Placidus) and Vedic (sidereal Lahiri, whole-sign) chart, with nakshatras, navamsa and the Vimshottari dasha timeline |
| `matchVedic(groomChart, brideChart)` | Ashtakoot (Guna Milan) score out of 36, koota by koota, with doshas and a Manglik check |
| `matchWestern(chartA, chartB)` | Synastry: cross-chart aspects sorted by tightness, with a harmonious/challenging count |
| `dailyHoroscopesAll(date)` | 24 readings for the day: 12 Sun signs (Western) and 12 Moon signs (Vedic) |
| `chartFacts(chart)` | The chart restated as facts: each house's rashi, lord, occupants and aspects; each graha's dignity; the running dasha |
| `topicWindows(chart, topic)` | Month ranges traditionally read as supportive for a topic (marriage, career, money, children, education, home, travel), with reasons |
| `personalDay(chart, date)` | A day read against one chart: Moon's house from the birth Moon and lagna, tara bala, dasha, Saturn and Jupiter from the Moon |

Checks in the test suite:

- Planet positions against an independent astronomy library, across birth dates from 1910 to 2026
- Ascendant against an independent formula
- Ashtakoot against a published worked example (17.5/36) and structural checks on every lookup table
- Nakshatra, navamsa and dasha rules against hand-worked cases

Conventions chosen (these vary between astrologers and can be changed):

- Lahiri ayanamsa, mean lunar node for Rahu/Ketu, 365.25-day year for dasha dates
- Vashya and Gana scoring tables: the versions most widely used in matching software (see `src/matchTables.mjs`)
- Dosha cancellation rules checked (the score is never changed; the dosha is shown as "cancelled" with the reason):
  - Nadi dosha: same Moon sign with different nakshatras; same nakshatra with different Moon signs; same nakshatra with different padas
  - Bhakoot dosha: both Moon signs have the same lord; or the two lords are mutual natural friends
  - Gana dosha: both Moon signs have the same lord; or the two lords are mutual natural friends
  - Not checked: navamsa-based and other chart-level exceptions
- Daily horoscopes are evaluated at 06:00 India time and driven by the Moon's house from the sign
- Timing windows combine two tests, month by month: the antardasha or mahadasha lord is a significator of the topic (lord or occupant of its house, its natural significator, or a node acting for one of these), and Jupiter occupies or aspects the house or its lord. A month where Saturn does too is marked as strongest. Other timing methods exist and astrologers weigh them differently; no windows are produced for health
- Graha aspects used: the 7th for all, plus Mars 4 and 8, Jupiter 5 and 9, Saturn 3 and 10. Rahu and Ketu are given no aspects

## API

Runs on Node.js behind one Next.js route (`app/api/[...path]/route.js` and `api/routes.mjs`). Signed-in calls forward the user's Supabase token, so row-level security
applies to everything the API reads or writes. No admin key is used anywhere.

| Endpoint | Auth | Purpose |
|---|---|---|
| `POST /api/chart` `{ birthProfileId }` | Signed in | Returns the chart for a saved birth profile (calculated once, then served from the database) |
| `POST /api/match` `{ system, groomProfileId, brideProfileId }` or `{ system: "western", profileAId, profileBId }` | Signed in | Runs and saves a compatibility match |
| `POST /api/chart/preview` `{ date, time, timezone, latitude, longitude }` | Public | Calculates a chart without saving anything |
| `GET /api/horoscope?system=&sign=&date=` | Public | Daily readings (all 12 signs when `sign` is omitted) |
| `GET /api/places?q=&country=` | Public | Birth-place search: name, state, country, coordinates and timezone |
| `POST /api/reading` `{ birthProfileId, language }` | Signed in | The chart in plain words (`language` is `en` or `hi`) |
| `POST /api/today` `{ birthProfileId, language, date?, timezone? }` | Signed in | Today read against one person's chart: the day's facts and a reading |
| `POST /api/ask` `{ birthProfileId, question, language }` | Signed in | A question answered from the chart; saved to the conversation |

Place data: GeoNames cities with population over 1,000 (about 135,000 places), timezone derived from coordinates.

## Database

Eight tables, all with row-level security: `profiles`, `birth_profiles`, `charts`, `matches`, `daily_horoscopes`, `readings`, `chat_messages`, `ai_usage`.
Users can only read and change their own data. Stored charts, matches and readings are cleared automatically when a profile's birth details change. One birth profile per account can be marked `is_self`; the Today page follows it.

## Licence

Copyright (C) 2026 Sumeet Singh

vibesettinz is free software: you can redistribute it and/or modify it under the terms of the
GNU Affero General Public License as published by the Free Software Foundation, either version 3
of the License, or (at your option) any later version. It is distributed in the hope that it will be
useful, but WITHOUT ANY WARRANTY. See [LICENSE](LICENSE) for the full text.

The AGPL applies because the app is built on Swiss Ephemeris, which Astrodienst offers under the AGPL
(or a paid professional licence). Anyone who runs a modified copy as a public service must offer its
source code to their users.

**Open point before launch.** At the owner's request the site no longer links to this repository (the
link used to sit in the Terms). The AGPL's network clause expects a public service built on AGPL code to
offer its users the source. Before the site goes live, either put a source offer back or buy the Swiss
Ephemeris professional licence from Astrodienst, which removes the AGPL condition.

Third-party components:

| Component | Licence |
|---|---|
| [Swiss Ephemeris](https://www.astro.com/swisseph/) (Astrodienst AG) | AGPL-3.0 |
| `swisseph-wasm` (WebAssembly build of Swiss Ephemeris) | GPL-3.0-or-later |
| `astronomy-engine` (used only in tests as an independent check) | MIT |
| Place data from [GeoNames](https://www.geonames.org/) via `all-the-cities` | CC BY 4.0 |
| React, Next.js, Vite (prototype build only), Supabase client | MIT |
