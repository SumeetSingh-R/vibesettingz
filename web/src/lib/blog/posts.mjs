// The text of the blog posts that have been written so far, keyed by slug. The publishing plan is in
// schedule.mjs; a post in the plan with no entry here is "not written yet" and is never shown.
//
// How a post is written down:
//  - titleTag (up to 60 characters) and meta (up to 155): what search engines show
//  - answer: the 40 to 60 word direct answer the post opens with
//  - sections: the H2s in order, each with blocks. A block is
//      a string                      a paragraph. [words](/path) is a link, [words](post:3) links to post 3
//                                    of the plan once it is out and is plain text until then, **words** is bold
//      { list: [...] }               a bulleted list
//      { asset: 'name' }             a diagram or generated table from components/blog/assets.jsx
//      { table: { caption, head, rows } }   a table; the first cell of each row is its heading
//      { card: { title, items, note } }     a checklist card; items are [heading, words]
//      { cards: [[heading, words], ...] }   a row of small cards
//      { callout: { until, title, text } }  a dated note, shown only until the day given
//  - cta: the button words for the call-to-action block (shown after the second H2 and at the end)
//  - faq: [question, answer] pairs, each answer 40 to 60 words
//
// House rules, from the blog plan: every fact about scoring matches engine/src/match.mjs, every
// astronomical figure was worked out with the site's own engine (see the note beside each), no
// predictions, no invented statistics or people's charts, no fear language, and no em dash.
// web/test/blog.test.mjs checks the lengths and the rules that can be checked by a program.

import { POSTS_B } from './posts-b.mjs';
import { POSTS_C } from './posts-c.mjs';
import { POSTS_D } from './posts-d.mjs';

export const POSTS = {
  // ------------------------------------------------------------------ 1
  'sun-moon-rising-signs': {
    titleTag: 'Sun, Moon and Rising Signs: Read Your Big Three',
    meta: 'Your Sun, Moon and rising signs explained in plain words: what each one means, why all three matter, and how to find yours free in under a minute.',
    motif: 'rings',
    answer: 'Your Sun, Moon and rising signs are the three most personal points in your birth chart (kundli). The Sun sign is what drives you, the Moon sign is what you need to feel settled, and the rising sign is how you come across at first. Together they are your big three, and each tells a different part of the story.',
    cta: 'Find my big three',
    sections: [
      { h: 'What the big three are: your Sun, Moon and rising signs', blocks: [
        'Most people know one thing about their chart: "I\'m a Leo" or "I\'m a Scorpio". That is your Sun sign, and it is only one of three. The other two are your Moon sign and your rising sign, and people who share your Sun sign can be very different from you because theirs are different.',
        'Think of the three as layers. The rising sign is the outside: the first impression. The Sun is the engine: what you are trying to do with your life. The Moon is the inside: what you need when the door is closed.',
        { asset: 'rings' },
        'None of the three is "the real you" on its own. A chart is read by putting them together, which is why two people with the same Sun sign can read the same horoscope and only one of them nods.',
      ] },
      { h: 'Your Sun sign: the part everyone already knows', blocks: [
        'Your Sun sign is the sign the Sun was in on the day you were born. It is the one in magazine horoscopes because it only needs a birthday: the Sun spends about 30 days in each sign, so everyone born in the same month-long window shares it.',
        'Astrology reads the Sun as your core drive: what you want to be good at, what makes you feel like yourself, where you put your effort. A Capricorn Sun is read as wanting to build something that lasts. A Gemini Sun is read as wanting to learn, talk and try things.',
        'It is a real part of you, but it is the broadest one. About one person in twelve shares your Sun sign. The next two layers are what make the picture personal.',
      ] },
      { h: 'Your Moon sign: your emotional default', blocks: [
        'Your Moon sign is the sign the Moon was in when you were born. The Moon moves fast: it changes sign about every two and a quarter days, so two people born in the same week can have different Moon signs.',
        'Astrology reads the Moon as what you need to feel safe and settled, and how you react before you have had time to think. Someone with a Cancer Moon is read as needing closeness and a home base. Someone with an Aquarius Moon is read as needing space and room to think.',
        'This is often the part people recognise most when they first see their chart. If your Sun sign has never quite sounded like you, your Moon sign is the first place to look.',
      ] },
      { h: 'Your rising sign and why birth time matters', blocks: [
        'Your rising sign, also called the ascendant, is the sign that was coming up over the eastern horizon at the minute you were born. It is read as how you come across at first: your manner, your style, the version of you a stranger meets.',
        'It moves much faster than the other two. All twelve signs rise in a single day, so the rising sign changes about every two hours on average. Depending on the sign and how far you are from the equator, one sign can take under an hour or nearly three.',
        { asset: 'speeds' },
        'That is why the birth time matters. With only a date, your Sun sign is almost always known and your Moon sign usually is, but your rising sign is not. If you do not know your time, you can still draw your chart: tick "I don\'t know my birth time" and the parts that need it are left out. There is more on this in [what your chart can still tell you without a birth time](post:6).',
      ] },
      { h: 'Reading the three together', blocks: [
        'Here are two invented people, to show how the layers combine.',
        '**Mira: Leo Sun, Virgo Moon, Libra rising.** People meet the Libra first: friendly, easy to talk to, good at putting others at ease. Underneath is a Leo Sun that wants to be seen and to do something she is proud of. In private the Virgo Moon takes over: she relaxes by fixing things, and she worries about details nobody else noticed.',
        '**Jonas: Capricorn Sun, Pisces Moon, Gemini rising.** He comes across as chatty and quick. What drives him is slower and more serious: steady work towards a long goal. What he needs at the end of the day is quiet, music, and nobody asking for anything.',
        'Notice that each layer answers a different question. How do they seem? What are they trying to do? What do they need? When someone says "you don\'t act like a Capricorn", the answer is usually in the other two.',
        { asset: 'signTable' },
        'To read your own, take the keywords for your rising sign, then your Sun, then your Moon, and say them as one sentence: "I come across as ___, I am driven to ___, and I need ___."',
      ] },
      { h: 'The Vedic view in one paragraph', blocks: [
        'Vedic astrology has the same three points and puts them in a different order. The Moon sign (rashi) and the rising sign (lagna) come first, and the Sun sign matters less than it does in the West. Vedic astrology also measures the zodiac against the stars and not the seasons, so your signs may each sit one sign earlier. Neither version is wrong: they are two maps of the same sky. See [why your sign changes between Vedic and Western astrology](post:3).',
      ] },
      { h: 'Find your big three', blocks: [
        'You need your date, time and place of birth. On vibesettinz, [draw your chart](/#draw) on the home page: it takes under a minute, it is free, and nothing is saved unless you create an account. Your Sun, Moon and rising signs are on the chart, and you can tap any part of it to see what it stands for.',
        'Then read today for each of them. Start with your Sun sign on the [daily horoscope page](/horoscope), and switch to the Vedic view to read by your Moon sign. For the fuller picture of what a chart holds, see [what a birth chart shows](/birth-chart).',
      ] },
    ],
    faq: [
      ['Which matters most: Sun, Moon or rising?', 'None of them wins. They answer different questions: the Sun is what drives you, the Moon is what you need, and the rising sign is how you come across. Western astrology tends to start with the Sun, and Vedic astrology with the Moon and rising sign. A chart is read with all three together.'],
      ['Can I find my rising sign without a birth time?', 'Not reliably. The rising sign changes about every two hours, so a date alone cannot fix it. Your Sun sign and usually your Moon sign can still be found. On vibesettinz you can tick "I don\'t know my birth time", and your chart is drawn without the parts that depend on the exact time.'],
      ['Why is my Moon sign different in Vedic astrology?', 'Vedic astrology measures the zodiac against the stars, and Western astrology against the seasons. The two are about 24 degrees apart today, so most placements sit one sign earlier in a Vedic chart. Your Moon has not moved. It is the same position, named on two different maps.'],
      ['How often does the rising sign change?', 'About every two hours on average, because all twelve signs rise over the horizon once in a day. The exact time varies with the sign and with how far from the equator you were born: one sign can take under an hour and another nearly three. That is why a birth time matters.'],
    ],
  },

  // ------------------------------------------------------------------ 2
  'kundli-matching-36-gunas-explained': {
    titleTag: 'Kundli Matching: What the 36 Gunas Actually Measure',
    meta: 'Kundli matching scores two charts out of 36 across eight kootas. Here is what each one checks, what a good score is, and what the number can\'t tell you.',
    motif: 'bars',
    answer: 'Kundli matching compares two people\'s Moon positions across eight tests called kootas. Each koota gives a fixed number of points, called gunas, and together they add up to 36. So a score like 24 out of 36 tells you how many of those points the two kundlis earned. It does not tell you how the shaadi will go.',
    cta: 'Match two kundlis free',
    sections: [
      { h: 'Kundli matching in one minute', blocks: [
        'If your family has started the rishta conversation, someone has probably said a number at you. "Twenty-four gunas mil gaye." Sahi hai, but twenty-four of what?',
        'The method is called Ashtakoot guna milan. Ashta means eight and koota means test. It looks at one thing in each kundli: the Moon. More exactly, it uses the Moon\'s sign (your rashi) and the Moon\'s birth star (your nakshatra) at the moment you were born.',
        'Each of the eight tests compares the two Moons in a different way and gives points. The first test is worth 1 point, the second 2, and so on up to 8. Add them and the maximum is 36.',
        { asset: 'kootaBar' },
        'That is the whole structure. The number your pandit ji reads out is simply the total. The interesting part is where the points came from, which is why a good report shows all eight rows and not only the sum.',
      ] },
      { h: 'The eight kootas, one by one', blocks: [
        'Here is what each koota looks at, in plain words. Tradition attaches a meaning to each one, and those meanings are what is given here: they are beliefs handed down, not measurements.',
        { asset: 'kootaTable' },
        '**Varna (1 point)** is read from the Moon sign and is about outlook and way of working. **Vashya (2)** is also from the Moon sign and is about the pull between the two, and who tends to lead.',
        '**Tara (3)** counts from one person\'s birth star to the other\'s, both ways. **Yoni (4)** gives each birth star an animal and compares the two, for physical and instinctive ease.',
        '**Graha Maitri (5)** asks whether the planets that rule the two Moon signs are friends: it is the "do we think alike" test. **Gana (6)** sorts each birth star into one of three temperaments, Deva, Manushya or Rakshasa, and compares them.',
        '**Bhakoot (7)** counts how many signs apart the two Moon signs sit. **Nadi (8)** puts each birth star in one of three nadis, and gives full points only when the two are different.',
        'Notice the weighting. Bhakoot and Nadi together hold 15 of the 36 points, so losing either one pulls a score down fast. There is a full post coming on [Nadi and Bhakoot dosha](post:13).',
      ] },
      { h: 'What counts as a good score', blocks: [
        'The bands most families and pandits quote look like this.',
        { asset: 'bandScale' },
        'It helps to know how the points behave. Most kootas can give part marks: a row can earn 2 of 4, or 3 of 5. Bhakoot and Nadi cannot. Each is all or nothing: 7 or 0, and 8 or 0. So a single row can move a couple from one side of the pass mark to the other.',
        '18 is the traditional pass mark, which is simply half. Below 18 is read as under the traditional minimum, 18 to 24 as acceptable, 25 to 32 as very good and 33 and above as excellent.',
        'These bands are convention, not law. They vary a little by region and by family, and no old text says that 17 means disaster and 18 means bliss. Two matches with the same total can also be very different underneath: 24 with full Nadi points is not the same match as 24 with zero. If you are asking "is our number enough?", there is a post on exactly that: [how many gunas should match](post:9).',
      ] },
      { h: 'What the score leaves out', blocks: [
        'Quite a lot, honestly.',
        { list: [
          '**It uses the Moon only.** The Sun, the rising sign (lagna), Venus, Mars and everything else in the two kundlis are not in the 36.',
          '**Doshas are named separately.** A Nadi, Bhakoot or Gana dosha is flagged on its own, and tradition gives conditions under which each is cancelled. Manglik is a separate check altogether, read from Mars. See [Manglik dosha, calmly explained](post:5).',
          '**Real life is not in the number.** Whether you two can talk, what you each want, how your families get along: none of that is in a kundli.',
        ] },
        'So treat the score as one input. It is a good conversation starter at home. It is a poor judge.',
      ] },
      { h: 'How vibesettinz shows it', blocks: [
        'On vibesettinz, Chart match compares any two kundlis you have saved. You get the total out of 36 and, under it, all eight kootas with what each of you has (your Moon sign, birth star, gana, nadi) and the points that row earned.',
        'If there is a Nadi, Bhakoot or Gana dosha, it is named with the reason. If one of the common cancellation rules applies, the dosha is marked as cancelled and you are told why. The 36-point total is never changed by a cancellation, so you always see the plain score and the exception side by side. Manglik status for both people sits beside it.',
        'With people you meet in Vibe match, the same 36-point result appears as your Vibe score in the Vedic view, and the Western score out of 100 is one switch away. The full method is on the [kundli matching page](/kundli-matching).',
      ] },
      { h: 'Match two kundlis', blocks: [
        'You need the date, time and place of birth for both people. If a birth time is missing, the match is still made from the Moon\'s place that day, and the result says it may differ if the Moon was close to the edge of a sign or a birth star.',
        'It is free, and other people never see your birth details. Bas, add both kundlis and read the rows, not only the total.',
      ] },
    ],
    faq: [
      ['Is 18 out of 36 enough for marriage?', 'By tradition, yes: 18 is the usual minimum, which is half of the points. It is a convention and not a rule from any single text, and families differ. Look at which kootas lost points, whether a dosha is cancelled, and above all at the two people. A number alone should not decide a marriage.'],
      ['Which koota matters most?', 'By points, Nadi matters most with 8, then Bhakoot with 7 and Gana with 6. Together those three hold 21 of the 36 points, and each has a dosha named after it. Many traditions give extra weight to Nadi. No koota is a verdict on its own, and each dosha has traditional exceptions.'],
      ['Can kundlis be matched without a birth time?', 'Usually, yes. The eight kootas use the Moon\'s sign and birth star, and the Moon takes over two days to cross a sign. Without a time the match is made from that day\'s Moon, and it may differ if the Moon changed sign or star that day. The Manglik check becomes less certain.'],
      ['Is matching by name reliable?', 'Less than matching by birth details. Name matching guesses the birth star from the first sound of a name, which only works if the name was chosen by nakshatra in the first place. Many names are not. vibesettinz does not match by name: it works from the date, time and place of birth.'],
      ['Does a high score guarantee a happy marriage?', 'No. A score of 30 or even 36 means the two Moons fit well by this one method. It says nothing about values, effort, families or luck, and couples with low scores build good marriages too. Read it as a description of tendencies that tradition sees, never as a promise.'],
    ],
  },

  // ------------------------------------------------------------------ 3
  'vedic-vs-western-astrology': {
    titleTag: 'Vedic vs Western Astrology: Why Your Sign Changes',
    meta: 'Vedic and Western astrology use zodiacs about 24 degrees apart, so your sign can shift. See what differs, what stays the same, and which to use.',
    motif: 'wheels',
    answer: 'In the Vedic vs Western astrology question, the main difference is where the zodiac starts. Western astrology ties it to the seasons, and Vedic astrology ties it to the stars. The two are about 24 degrees apart, so most people\'s signs sit one sign earlier in a Vedic birth chart (kundli). The sky is the same. The map is different.',
    cta: 'See my chart both ways',
    sections: [
      { h: 'The short answer', blocks: [
        'You open an app, switch from Western to Vedic, and suddenly you are not a Taurus any more. You are an Aries. Nothing about your birth changed. What changed is the ruler being used to measure the sky.',
        'Western astrology uses the **tropical zodiac**. It starts Aries at the point where the Sun stands at the March equinox, so it is tied to the seasons. Vedic astrology uses the **sidereal zodiac**. It starts Aries against the background stars.',
        'Those two starting points used to line up. Today they are about 24 degrees apart. A sign is 30 degrees wide, so most positions fall into the sign before.',
        { asset: 'twoZodiacs' },
      ] },
      { h: 'Two zodiacs, one sky', blocks: [
        'Why did they drift apart? The Earth wobbles very slowly on its axis, like a spinning top. Because of that wobble, the point in the sky where the Sun sits at the March equinox slides backwards against the stars by about one degree every 72 years. Astronomers call it precession.',
        'The tropical zodiac moves with that equinox point. The sidereal zodiac stays with the stars. So the gap between them grows by a degree every 72 years or so. The two last lined up about 1,700 years ago.',
        'The size of the gap is called the **ayanamsa**. There are a few ways to calculate it, and they differ by a degree or so. vibesettinz uses the Lahiri ayanamsa, which is the standard for kundlis in India. Worked out with our engine for December 2026, it is 24.2 degrees.',
        'A few things do not change at all. The planets are in the same places in the sky. The angles between them are the same, so two planets that sit opposite each other in one system are opposite in the other. Both traditions also use the same twelve signs in the same order: Mesha is Aries, Vrishabha is Taurus, and so on. What moves is only which slice of sky each name is attached to.',
        'Here is what that means for Sun signs. We checked every day of 2026: on 70 of the 365 days, the Sun is in the same sign in both systems. That is about one birthday in five. For the other four in five, the Vedic Sun sign is the sign before the Western one.',
      ] },
      { h: 'What each system reads first', blocks: [
        'The zodiac is not the only difference. The two traditions also start reading in different places.',
        '**Western astrology starts with the Sun sign** and leans towards character: who you are, what drives you, how you relate. Your Moon and rising sign fill in the picture. There is a beginner\'s guide in [how to read your big three](post:1).',
        '**Vedic astrology starts with the Moon sign (rashi) and the rising sign (lagna).** It adds the nakshatra, the star group the Moon was in, and it puts much more weight on timing: which period of life you are in, and what that period is traditionally linked with.',
        'On vibesettinz the daily horoscope follows the same habit: the Western reading goes by your Sun sign, and the Vedic one by your Moon sign.',
        'So when someone in India asks "what\'s your rashi?", they mean your Vedic Moon sign, not your Western Sun sign. Two different questions, often two different answers.',
      ] },
      { h: 'Different toolkits', blocks: [
        'Each tradition also works with a slightly different set of tools.',
        { asset: 'systemsTable' },
        'On vibesettinz, a Western chart uses the Sun, Moon and planets out to Pluto, with Placidus houses, which is the most common system in Western astrology. A Vedic chart uses the Sun, Moon and the five planets you can see with the naked eye, plus Rahu and Ketu, the two points where the Moon\'s path crosses the Sun\'s. Its houses are whole-sign houses: each house is exactly one sign, counted from the lagna.',
        'These are choices within each tradition, not the only options. Other astrologers use other house systems and other ayanamsas, and you will see small differences between sites for that reason.',
      ] },
      { h: 'How each one matches couples', blocks: [
        'This is where the two feel most different.',
        'Western astrology compares two charts with **synastry**: it lays one chart over the other and looks at the angles between your planets and theirs. There is no single traditional score. See [how two birth charts are compared](post:4).',
        'Vedic astrology uses **guna milan**: eight tests on the two Moon positions that add up to 36 points, with doshas named separately. See [what the 36 gunas measure](post:2).',
        'On vibesettinz the Vibe score exists in both forms: out of 100 from the signs of five placements in the Western view, and the traditional 36 in the Vedic view. The method for both is written out in full on [how the vibe score works](/vibe-score).',
      ] },
      { h: 'Vedic vs Western astrology: which one should you use?', blocks: [
        'Neither is "the right one". They are two long traditions that describe the same sky in different ways, and serious astrologers work in each.',
        'A sensible way to start is with the tradition you grew up around. If your family talks about rashi, kundli and nakshatra, Vedic will connect with what you already hear at home. If you grew up with Sun sign horoscopes, start Western.',
        'Then look at the other one. Many people find one system describes their character well and the other gives them a different angle. You do not have to pick a side, and you do not have to worry that one of them is "wrong about you".',
      ] },
      { h: 'See your chart both ways', blocks: [
        'On vibesettinz your chart is drawn in both systems from the same birth details. [Draw your chart](/#draw), then use the Western and Vedic switch to see where each placement lands. The app opens in Vedic for visitors in India and Western everywhere else, and you can switch at any time.',
        'For what each kind of chart holds, read [what a birth chart shows](/birth-chart) and [how kundli matching works](/kundli-matching).',
      ] },
    ],
    faq: [
      ['Which is more accurate, Vedic or Western?', 'Neither has been shown to be more accurate than the other. They use different zodiacs and different methods, and each is consistent within its own tradition. A fair approach is to read your chart in both and notice what each one describes well. vibesettinz draws both from the same birth details.'],
      ['Why am I a different sign in Vedic astrology?', 'Because Vedic astrology measures the zodiac against the stars, and Western astrology against the seasons. The two starting points are about 24 degrees apart today, and a sign is 30 degrees wide. So for roughly four birthdays in five, the Vedic Sun sign is the sign before the Western one.'],
      ['Do Vedic astrologers use Sun signs?', 'They note the Sun\'s position, but it is not the headline. The Moon sign (rashi), the rising sign (lagna) and the Moon\'s star group (nakshatra) come first. Daily horoscopes in the Vedic tradition are usually read by Moon sign, and kundli matching is done from the two Moon positions.'],
      ['Can I follow both?', 'Yes. Many people do. They are two descriptions of the same sky, so you are not contradicting yourself by reading both. Keep each system\'s signs with its own method: use your Vedic Moon sign for kundli matching and your Western signs for Western horoscopes, and do not mix the two in one reading.'],
    ],
  },

  // ------------------------------------------------------------------ 4
  'synastry-chart-explained': {
    titleTag: 'Synastry Chart Explained: How Two Charts Compare',
    meta: 'Synastry lays one birth chart over another to see where two people click and clash. A plain-words guide to aspects, key planets and where to start.',
    motif: 'biwheel',
    answer: 'A synastry chart is two birth charts laid one over the other. Astrologers look at the angles between one person\'s planets and the other\'s, called aspects, to see where two people click easily and where they rub. It describes the feel of a connection. It cannot tell you whether the relationship will last.',
    cta: 'Send a Vibe check link',
    sections: [
      { h: 'What synastry is', blocks: [
        'Your birth chart is a map of where the Sun, Moon and planets were when you were born. Synastry takes your map and someone else\'s and puts them on the same wheel.',
        'Then it asks a simple question for each pair of planets: how far apart are they? If your Moon is in the same place as their Sun, tradition reads that as an easy, instinctive bond. If your Mars sits at a right angle to their Venus, tradition reads that as attraction with friction in it.',
        { asset: 'biwheel' },
        'You will also hear it called relationship astrology or birth chart compatibility. They all describe the same basic move: compare two charts and see what meets what.',
        'So a synastry chart is not a third chart. It is a comparison. There is no single score that Western astrology agrees on, which is why two apps can describe the same couple differently.',
      ] },
      { h: 'The planets that matter most between two people', blocks: [
        'You do not need to read all ten planets against all ten. Start with the personal ones, which move quickly and differ from person to person.',
        { list: [
          '**The Sun:** what each of you is driven by.',
          '**The Moon:** what each of you needs to feel settled. Many astrologers treat this as the most important one for living together.',
          '**Venus:** how you show affection and what you find attractive.',
          '**Mars:** how you go after what you want, and how you argue.',
          '**The rising sign:** how you come across, and so how the first meeting feels.',
          '**Saturn:** tradition reads Saturn contacts as the staying power, and sometimes the weight, in a long relationship.',
        ] },
        'The slow outer planets (Uranus, Neptune, Pluto) are shared by everyone born within a few years of you, so two of them touching says little about two individuals. If the Sun, Moon and rising are new to you, start with [your big three](post:1).',
      ] },
      { h: 'Aspects in plain words', blocks: [
        'An aspect is an angle between two points on the wheel. Five are used most.',
        { asset: 'aspectTable' },
        'The planets rarely sit at exactly 60 or 120 degrees, so astrologers allow a margin called an orb. On vibesettinz, Chart match counts a conjunction within 8 degrees, a square, trine or opposition within 6, and a sextile within 4. Astrologers give more weight to the closer ones, so the list shows the tightest first.',
      ] },
      { h: 'Five contacts to look at first', blocks: [
        'If you only check five things between two charts, make it these.',
        { asset: 'firstFive' },
        'How do you check them? You need both charts drawn. Find one person\'s Sun, then see whether the other person\'s Moon is in the same sign, in the sign opposite, or in a sign that shares its element. Then do the same for the rest of the list. Signs that share an element sit a trine apart, which is the easy end of the scale. Signs three apart are a square.',
        'A chart with none of these is not doomed, and a chart with all five is not guaranteed anything. They are simply the contacts astrologers reach for first, because they involve the parts of a person that show up every day.',
      ] },
      { h: 'Why tense aspects are not bad news', blocks: [
        'New readers often scan a synastry list for squares and oppositions and panic. Please don\'t.',
        'Astrology reads easy aspects (trines and sextiles) as comfort: things that work without effort. It reads tense aspects (squares and oppositions) as energy: the places where you notice each other, push each other and have something to work out. A chart that is all comfort can be read as pleasant and a little flat. Most long relationships have both kinds.',
        'Take an invented pair. Her Moon is in Taurus and his is in Leo, which is a square. She recharges with quiet evenings at home, and he recharges with people and plans. Astrology would not call that a bad match. It would call it the thing these two need to agree on early: how many nights out is enough.',
        'So "challenging" on a list means "this is where you will need to talk", not "this is where it ends". The [zodiac compatibility post](post:7) makes the same point about Sun signs that supposedly do not get on.',
      ] },
      { h: 'Synastry versus a composite chart', blocks: [
        'You may also see the term composite chart. A composite takes the midpoint between each pair of planets, yours and theirs, and builds one new chart from those midpoints. It is read as a chart of the relationship itself. Synastry keeps the two charts separate and compares them. vibesettinz compares charts the synastry way and does not draw composite charts.',
      ] },
      { h: 'How Vibe check compares two charts', blocks: [
        'vibesettinz does this comparison in two ways, and it helps to know which one you are looking at.',
        '**Vibe check** is the quick one. You send someone a link, they add their birth details, and you both see a score out of 100. It works from signs, not exact degrees: the signs of the Sun, Moon, Venus, Mars and the rising sign in each chart, compared in seven pairings such as Sun with Moon and Venus with Mars. Signs four apart earn the most and signs three apart the least. The person you send it to can see the score before they have an account, and nobody sees anyone else\'s birth details.',
        '**Chart match** is the detailed one, for two charts you have saved. It lists the actual aspects between the two sets of planets with their orbs, marked as harmonious, challenging or blending, and leaves out pairs where neither planet is a personal one.',
        'Every point and every rule behind the score is written out on [how the vibe score works](/vibe-score), with a worked example. For the basics of a single chart, see [what a birth chart shows](/birth-chart).',
      ] },
    ],
    faq: [
      ['What is the best synastry aspect?', 'There is no single best one. Astrologers often point to an easy contact between one person\'s Sun and the other\'s Moon, or between the two Moons, because those describe daily comfort. A strong Venus and Mars contact is read as attraction. Good connections usually have a mix of easy and tense aspects.'],
      ['Do we both need a birth time?', 'It helps, but you can start without one. The Sun, Venus and Mars signs need only a date. The Moon sign usually does too. The rising sign needs the time. On vibesettinz, when a birth time is missing the rising sign is left out and the score is worked out from the rest.'],
      ['What is the difference between synastry and a composite chart?', 'Synastry compares two separate charts and reads the angles between one person\'s planets and the other\'s. A composite chart blends the two into one new chart made from the midpoints, and is read as a chart of the relationship. vibesettinz uses the synastry approach and does not draw composite charts.'],
      ['Can synastry tell if a relationship will last?', 'No. Synastry describes how two charts sit together as astrology reads them: where things flow and where there is friction. It cannot predict what two people will choose to do. Use it as a way to talk about needs and differences, never as a verdict on a person or a relationship.'],
    ],
  },

  // ------------------------------------------------------------------ 5
  'manglik-dosha-meaning-cancellation': {
    titleTag: 'Manglik Dosha: Meaning, Checks and When It Cancels',
    meta: 'Manglik dosha comes from where Mars sits in your kundli. Learn which houses count, the common cancellations, and why it is no reason to panic.',
    motif: 'kundli',
    answer: 'Manglik dosha means Mars (Mangal) sits in certain houses of your kundli. Tradition links those positions with friction in marriage, so families check for it before a shaadi. It is very common, different traditions count it differently, and most of them also give conditions under which it is treated as balanced or cancelled. It is not a reason to panic.',
    cta: 'Check both kundlis',
    sections: [
      { h: 'What Manglik dosha is', blocks: [
        'Someone has looked at a kundli, yours or a possible match\'s, and said the word "Manglik". The room went a little quiet. First: tension mat lo. Let us look at what it actually is.',
        'A kundli has twelve houses, and each house stands for an area of life. Mars, called Mangal in Hindi, is read as the planet of drive, heat and argument. When Mars sits in one of the houses tied to self, home, partner and married life, tradition says that heat lands on the marriage. That placement is called Manglik dosha, also Mangal dosha or Kuja dosha.',
        'That is all it is: one planet, in one of a few houses. It is a description tradition gives of a temperament in relationships. It says nothing about whether you are a good person or a good partner.',
      ] },
      { h: 'Which houses count', blocks: [
        'Here traditions differ, so it is worth being exact.',
        'Most traditions count Mars in the **1st, 4th, 7th, 8th and 12th** houses. Many also add the **2nd**. Some count the houses from the rising sign (lagna) only. Others also count from the Moon and from Venus, and call someone Manglik if any of those three says so.',
        { asset: 'kundliHouses' },
        'vibesettinz uses the six-house rule: Mars in house 1, 2, 4, 7, 8 or 12, counted from the lagna. If the birth time is not known there is no lagna, so the houses are counted from the Moon, and the result tells you that is what was done. We do not check from Venus.',
        'So if one site says you are Manglik and another says you are not, nobody has made a mistake. They are probably using different rules. Check which rule a report used before you compare it with another.',
      ] },
      { h: 'How common it is', blocks: [
        'This is the part that calms most people down.',
        { asset: 'sixOfTwelve' },
        'Mars has to be in one of the twelve houses. Under the rule vibesettinz uses, six of the twelve count. So, by simple arithmetic, about half of all kundlis come out as Manglik. Under the stricter five-house rule it is five in twelve, which is still more than four in ten. And traditions that also count from the Moon and Venus find it in even more charts.',
        'This is arithmetic, not a survey. But it tells you something useful: a placement that shows up in roughly every second kundli is not rare, and by the same arithmetic it is found in a great many ordinary marriages.',
      ] },
      { h: 'When it cancels', blocks: [
        'Tradition gives several conditions under which Manglik dosha is treated as cancelled or balanced.',
        '**What vibesettinz applies.** One rule, the one nearly every tradition agrees on: when both people are Manglik, it is treated as balanced. When neither is, there is nothing to balance. Only when one person is Manglik and the other is not does the report say so, plainly.',
        { asset: 'manglikChecks' },
        '**What some traditions also count.** You will hear other cancellations from pandits and other sites. Common ones are Mars sitting in its own sign (Aries or Scorpio) or its sign of exaltation (Capricorn), Mars joined or aspected by Jupiter, and Mars in certain signs for certain houses. Some also say the dosha weakens after the age of 28. These rules vary from region to region and school to school, and vibesettinz does not apply them. If your family\'s pandit ji uses one, that is their tradition\'s rule, not a contradiction.',
      ] },
      { h: 'Partial (anshik) Manglik, briefly', blocks: [
        'Some astrologers grade the dosha. They call it anshik, meaning partial, when Mars is in a house that only some traditions count, such as the 2nd, or when a cancellation softens it. Others speak of "low" and "high" Manglik by which house Mars is in.',
        'There is no single agreed scale, so vibesettinz does not grade it. A kundli is shown as Manglik or not by the six-house rule, along with which house Mars is in, so you can take that fact to anyone who uses a finer scale.',
      ] },
      { h: 'How it appears in a match on vibesettinz', blocks: [
        'In Chart match, the Manglik check sits beside the 36-point score and is separate from it. You see whether each person is Manglik, which house their Mars is in, and one plain line: both are Manglik (traditionally considered balanced), neither is, or one is and the other is not.',
        'The 36-point score is left unchanged by any of this. Manglik is not one of the eight kootas, so it never adds or removes gunas. If you want to understand the score itself, start with [what the 36 gunas measure](post:2), and for the method in full see the [kundli matching page](/kundli-matching).',
        'We do not tell you what to do about the result, and we do not sell or prescribe remedies.',
      ] },
      { h: 'Talking about it at home', blocks: [
        'If this has come up in your family, a few calm, practical things help.',
        { list: [
          '**Ask which rule was used.** Five houses or six? From the lagna only, or from the Moon and Venus as well? Many disagreements end right here.',
          '**Check the birth time.** The houses depend on the rising sign, and the rising sign needs an accurate time. A time that is off by an hour can move Mars to a different house.',
          '**Look at the whole match.** Manglik is one check beside eight kootas and two whole people. It is fair to ask that it be weighed with everything else.',
          '**Keep the person in view.** A chart describes tendencies as tradition reads them. The rishta is with a human being, and how they treat you matters more than where their Mars sits.',
        ] },
        'If the birth time is uncertain, see [what a chart can still tell you without one](post:6). And if the wider worry is the score, [how many gunas should match](post:9) covers it.',
      ] },
    ],
    faq: [
      ['Can a Manglik marry a non-Manglik?', 'Yes. Many such couples marry, and no chart can forbid a marriage. Tradition treats two Manglik people as balanced, and gives several conditions under which the dosha is considered cancelled. Families weigh it differently. vibesettinz tells you plainly when one person is Manglik and the other is not, and leaves the decision to you.'],
      ['How do I know if I am Manglik?', 'Look at which house Mars is in on your kundli, counted from your rising sign (lagna). On vibesettinz you are Manglik if Mars is in house 1, 2, 4, 7, 8 or 12. You need your birth time for this, because the houses depend on the lagna. Without a time, the Moon is used.'],
      ['Does Manglik dosha end after 28?', 'Some traditions say the dosha weakens or stops mattering after the age of 28, when Mars is said to mature. Others do not hold this view. It is a belief, and not something a chart can measure. vibesettinz does not apply an age rule: it reports where Mars sits and leaves the reading to you.'],
      ['Is it checked from the Moon chart too?', 'It depends on the tradition. Some check from the rising sign only, and some also check from the Moon and from Venus. vibesettinz counts from the rising sign. If the birth time is unknown there is no rising sign, so it counts from the Moon and says clearly that it has done so.'],
    ],
  },
};

// Posts 6 to 20 are in their own files, five to a file, to keep each one readable.
Object.assign(POSTS, POSTS_B, POSTS_C, POSTS_D);

/** True when a post in the plan has its text. */
export const written = (slug) => Boolean(POSTS[slug]);
