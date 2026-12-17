// Posts 11 to 15 of the blog plan. See posts.mjs for how a post is written down and the rules it follows.
// Post 15 cites three published studies. Each was looked up before it was cited, and the post claims
// only what the source says: Carlson (Nature, 1985), Voas (University of Manchester, 2007), Forer (1949).

export const POSTS_C = {
  // ------------------------------------------------------------------ 11
  'nakshatra-meaning': {
    titleTag: 'Nakshatra Meaning: Your Birth Star in Your Kundli',
    meta: 'Your nakshatra is the star group the Moon sat in when you were born. See the 27 nakshatras, what padas are, and why kundli matching depends on them.',
    motif: 'wheels',
    answer: 'The nakshatra meaning is simple: it is the star group the Moon was passing through when you were born. The sky along the Moon\'s path is divided into 27 nakshatras, and yours is called your janma nakshatra, or birth star. In a kundli it sits inside your Moon sign, and half of kundli matching is read from it.',
    cta: 'Find my nakshatra',
    sections: [
      { h: 'What a nakshatra is: the nakshatra meaning in plain words', blocks: [
        'Sooner or later someone asks. A relative, a pandit ji, a form for a puja. "Beta, what is your nakshatra?" And you realise you know your rashi, maybe, but not this.',
        'Your rashi is your Moon sign: one of twelve. Your nakshatra is a finer cut of the same thing. Take the path the Moon travels and divide it into 27 equal parts instead of 12. Each part is a nakshatra, named after a star or star group in that stretch of sky.',
        'The Moon takes about a day to cross one. So your janma nakshatra says where the Moon was on the day you were born, more exactly than your rashi does. That extra detail is why Vedic astrology uses it for so much.',
      ] },
      { h: 'The arithmetic: 27 nakshatras, 108 padas', blocks: [
        'The numbers are tidy, and they explain a lot of what you will hear.',
        { cards: [['27 nakshatras', 'The full circle is 360 degrees. Divided by 27, each nakshatra is 13 degrees 20 minutes wide.'], ['4 padas in each', 'Every nakshatra is cut into four quarters called padas. Each pada is 3 degrees 20 minutes.'], ['108 padas in all', '27 times 4. Each rashi holds exactly nine padas, which is two and a quarter nakshatras.']] },
        'Because a rashi is 30 degrees and a nakshatra is 13 degrees 20 minutes, the two do not line up neatly. Some nakshatras sit inside one rashi, and some are split across two. That is why two people with the same nakshatra can have different rashis, and it matters later for one of the dosha exceptions.',
      ] },
      { h: 'The 27 nakshatras at a glance', blocks: [
        "You do not need to memorise these. Find your own, and perhaps that of the person you are being matched with, and note the ruling planet and the gana beside each.",
        'This table is made from the same data the vibesettinz engine uses, so it matches what your kundli shows. Degrees are counted from the start of Mesha in the sidereal zodiac.',
        { asset: 'nakshatraTable' },
        'Each nakshatra has a ruling planet, and the nine rulers repeat three times round the circle in the same order. It also has a gana, a temperament group: Deva, Manushya or Rakshasa. These are labels from tradition. A Rakshasa gana is not a judgment on anyone\'s character.',
      ] },
      { h: 'Why kundli matching depends on it', blocks: [
        "This is the practical reason your nakshatra matters, and the reason a pandit ji asks for it before anything else.",
        'Kundli matching compares two Moons across eight tests, called kootas, for a total of 36 points. Four of the eight are read from the Moon sign. The other four are read from the nakshatra.',
        { table: { caption: 'The four kootas that are read from the nakshatra.', head: ['Koota', 'Points', 'What it takes from the nakshatra'], rows: [
          ['Tara', '3', 'The count from one person\'s birth star to the other\'s, both ways.'],
          ['Yoni', '4', 'The animal sign that belongs to each birth star.'],
          ['Gana', '6', 'The temperament group of each birth star.'],
          ['Nadi', '8', 'Which of three nadis each birth star falls in.'],
        ] } },
        'That is 21 of the 36 points. So if a nakshatra is wrong, because the birth time was off or the Moon was near the edge of a star, more than half of the score can change. It is also why matching "by rashi only" is a rough guide at best. See [what the 36 gunas measure](post:2) and [Nadi and Bhakoot dosha](post:13).',
      ] },
      { h: 'Nakshatra and your life periods', blocks: [
        "The nakshatra does one more job, and it has nothing to do with matching.",
        'Vedic astrology divides a life into planetary periods called dashas. Your nakshatra decides where that sequence starts.',
        'The planet that rules your birth star gives you your first period. How far the Moon had already moved through the star decides how much of that first period was left when you were born. From there the periods follow in a fixed order. So two people born a few hours apart, in the same nakshatra, start the same period with different amounts of it remaining. There is a full guide in [mahadasha, the Vedic life periods](post:18).',
      ] },
      { h: 'Nakshatra and names', blocks: [
        'In many families, a child\'s name is chosen by nakshatra. Each pada has a syllable linked to it, and the name begins with that sound. If your elders say your name "came from your star", this is what they mean.',
        'It also explains why some people try to match kundlis by name. The idea is to work back from the first sound of a name to a nakshatra. It only works if the name really was chosen that way, and many are not. vibesettinz does not use names. It works from the date, time and place of birth.',
      ] },
      { h: 'Find your nakshatra', blocks: [
        "If you were born in India, there is a good chance someone in your family already knows your nakshatra, or has it written on a kundli made when you were born. It is worth asking before you work it out again, and worth checking that the two agree.",
        'You need your date, time and place of birth. The time matters more here than for your rashi, because the Moon changes nakshatra about once a day. With only a date there are usually two candidates. [What your chart can still tell you without a birth time](post:6) explains what to do then.',
        '[Draw your chart](/#draw) and switch to the Vedic view. Your Moon sign and your Moon\'s nakshatra are shown at the top of your chart. For how the nakshatra feeds into matching, see the [kundli matching page](/kundli-matching).',
      ] },
    ],
    faq: [
      ['How do I find my nakshatra?', 'Draw your kundli from your date, time and place of birth. Your nakshatra is the star group the Moon was in at that moment. On vibesettinz, switch to the Vedic view and it is shown beside your Moon sign. A birth time matters, because the Moon moves to a new nakshatra about once a day.'],
      ['Is nakshatra the same as rashi?', 'No. Your rashi is your Moon sign, one of twelve, each 30 degrees wide. Your nakshatra is a finer division of the same circle into 27 parts of 13 degrees 20 minutes. Both describe where the Moon was at your birth. The nakshatra simply says it more exactly.'],
      ['What is a pada?', 'A pada is a quarter of a nakshatra. Each nakshatra has four, and each pada is 3 degrees 20 minutes wide, which makes 108 padas round the whole circle. Padas are used for naming syllables, and one of the traditional exceptions to Nadi dosha depends on two people having different padas.'],
      ['Which nakshatras are compatible?', 'There is no simple list. Kundli matching tests a pair of nakshatras in four ways: Tara, Yoni, Gana and Nadi, and adds four more tests from the Moon signs. Two stars can do well on one test and badly on another. The honest answer is to run the match for the two people.'],
    ],
  },

  // ------------------------------------------------------------------ 12
  'what-is-a-vibe-score': {
    titleTag: 'What Is a Vibe Score? Astrology Compatibility, Scored',
    meta: 'A Vibe score rates how two birth charts fit, out of 100. See which five placements it compares, what green flags are, and how to read a low score.',
    motif: 'biwheel',
    answer: 'A Vibe score is the astrology compatibility score vibesettinz gives two people. In the Western view it is out of 100 and compares the signs of five placements in each birth chart (kundli): Sun, Moon, Venus, Mars and rising. In the Vedic view it is the traditional score out of 36. It is a conversation starter, not a verdict.',
    cta: 'See who fits your chart',
    sections: [
      { h: 'The short answer', blocks: [
        'You opened a profile and there was a number on it. Or someone sent you a link, you typed in your birthday, and a score appeared. Fair question: what is it measuring?',
        'It measures how the signs in two charts sit with each other, by rules that astrology has used for a very long time. It does not measure how much two people will like each other. Keep both halves of that sentence in mind and the number becomes useful.',
        'This post tells the story with examples. Every point and rule is written out on the reference page: [how the vibe score works](/vibe-score).',
      ] },
      { h: 'Why one astrology compatibility score, and why out of 100', blocks: [
        'Comparing two charts by hand gives you a long list of observations. That is fine for an astrologer and too much for someone scrolling through profiles. A single number lets you see at a glance who is worth a closer look.',
        'Vedic astrology already has a traditional number: 36 points from guna milan. Western astrology has no agreed score at all. So for the Western view we made our own, out of 100, and wrote down exactly how it works so nobody has to take it on trust.',
        'You see whichever score matches the system you have chosen, and the other one is a switch away.',
        "We also wanted a score that could be checked. If you know two people's signs, you can work out their Western Vibe score with a pencil, using the tables on the method page. Nothing is hidden inside it, and nothing is adjusted to make people look more or less compatible than the rules say.",
      ] },
      { h: 'What gets compared', blocks: [
        "The list is short on purpose.",
        'Five placements from each chart: the signs of the Sun, Moon, Venus, Mars and the rising sign. They are compared in seven pairings.',
        { table: { caption: 'The seven pairings in the Western Vibe score.', head: ['Pairing', 'Points', 'Read as'], rows: [
          ['Sun with Moon', '30', 'One person\'s drive meeting the other\'s needs'],
          ['Venus with Mars', '24', 'Affection meeting desire'],
          ['Moon with Moon', '14', 'Emotional ease day to day'],
          ['Sun with Sun', '10', 'Whether you want similar things'],
          ['Venus with Venus', '8', 'Shared tastes'],
          ['Rising with Rising', '8', 'How you come across to each other'],
          ['Mars with Mars', '6', 'How you disagree'],
        ] } },
        'Each pairing earns a share of its points by how far apart the two signs sit. Signs four apart share an element and earn everything. Signs three apart earn the least. If someone has no birth time, the rising pairing is dropped and the rest is shown out of 100.',
      ] },
      { h: 'Green flags and conversation topics', blocks: [
        "The number is the least interesting thing on the page.",
        'A total on its own is not much help. So every profile in Vibe match also shows what is behind it.',
        '**Green flags** are the pairings that scored best between the two of you: the places where your charts sit easily together. Beside them the profile suggests what to talk about, and names anything to go gently with. A low row is not hidden. It is offered as something worth a conversation.',
        'You can open the full list too: every pairing, with its points. Nothing about the score is kept back.',
      ] },
      { h: 'Three invented pairs', blocks: [
        'Here are three made-up pairs, scored by the same code that scores real profiles.',
        { asset: 'threePairs' },
        'The first pair has Moons that share an element and Suns that share an element, so most rows are full. Their one weak row is Venus with Mars. The middle pair is a mix: easy emotionally, less so in what drives them. The third pair has Suns three signs apart and Moons three signs apart, which costs them the most points.',
        'None of these is a prediction. The low pair may get on brilliantly. The score only tells them where the differences are likely to show.',
        "Look at how different the three are underneath. Two pairs can land ten points apart for completely different reasons, and the reasons are what you would actually talk about.",
      ] },
      { h: 'What a score cannot know', blocks: [
        "It is worth being plain about the limits, because a number looks more certain than it is.",
        { list: [
          '**Anything outside the chart.** Values, humour, family, what you both want from life.',
          '**Exact positions.** The Western score works from signs, not degrees, because people in Vibe match never see each other\'s birth details.',
          '**The future.** It describes how two charts sit together. It does not say what two people will do.',
          "Keep those three in mind and a score stays in its place: useful, and small.",
      ] },
        'For a frank look at what research has and has not found, read [does astrology compatibility work?](post:15)',
      ] },
      { h: 'Vibe score and the 36-point score side by side', blocks: [
        "If you use vibesettinz in India you will mostly see the score out of 36, and elsewhere the score out of 100. Many people look at both.",
        'The two scores use different zodiacs and different parts of the chart, so they can disagree. The Western score looks at five placements. The Vedic score looks only at the two Moons, in fine detail.',
        'A pair can score 80 out of 100 and 16 out of 36. That is not a bug. It usually means the Moons clash by the Vedic tests while the rest of the charts fit well, or the other way round. Look at the rows in each, and treat the two as two opinions. [Kundli matching](post:2) explains the 36, and [zodiac compatibility](post:7) covers Sun signs. To read your own chart first, see [what a birth chart shows](/birth-chart).',
      ] },
    ],
    faq: [
      ['What is a good Vibe score?', 'In the Western view, 78 and above reads as excellent, 66 to 77 as very good, and 52 to 65 as acceptable. Below 52 reads as more contrast than ease. These are descriptions, not pass marks. A lower score points to differences worth talking about, and many good matches have them.'],
      ['Is a Vibe score the same as kundli matching?', 'In the Vedic view, yes: the Vibe score is the traditional 36-point kundli match, with its doshas and Manglik check. In the Western view it is a separate score out of 100 that compares five placements. You see the one for the system you have chosen and can switch at any time.'],
      ['Can a low Vibe score still work out?', 'Yes. The score compares signs in two charts. It knows nothing about the two people beyond that. A low score shows where your charts differ, which is useful to know and is not a forecast. vibesettinz will never tell you to avoid someone because of a number.'],
      ['Does the Vibe score need my birth time?', 'No. Four of the five placements need only your date of birth, and the Moon sign usually does too. Without a birth time there is no rising sign, so that one pairing is left out and the score is worked out from the rest and shown out of 100.'],
    ],
  },

  // ------------------------------------------------------------------ 13
  'nadi-dosha-bhakoot-dosha': {
    titleTag: 'Nadi Dosha and Bhakoot Dosha: Meaning and Exceptions',
    meta: 'Nadi and Bhakoot carry 15 of the 36 guna points, so losing them hurts a score. See what each dosha means and the exceptions tradition allows.',
    motif: 'bars',
    answer: 'Nadi dosha and Bhakoot dosha are the two results in kundli matching that worry families most. Nadi dosha means both people have the same nadi, so that test gives 0 of 8 points. Bhakoot dosha means the two Moon signs sit at certain distances, giving 0 of 7. Tradition also gives clear exceptions for both.',
    cta: 'Check Nadi and Bhakoot for us',
    sections: [
      { h: 'Why Nadi dosha and Bhakoot dosha get the attention', blocks: [
        'The report came back, and two rows say zero. Someone has used the word "serious". Before anything else: saans lo. These two rows are the most talked about in guna milan for a simple reason, and the reason is arithmetic.',
        { asset: 'kootaBar' },
        'Nadi is worth 8 points and Bhakoot is worth 7. That is 15 of the 36. Both are all or nothing: full points or none. So a couple who lose both start from 21 at best. That is why these two get named, and why each has its own dosha.',
        "Keep that arithmetic in mind while you read the rest, along with one more piece of it further down: both doshas turn out to be common.",
      ] },
      { h: 'Nadi dosha', blocks: [
        "Start with the bigger of the two.",
        'Every nakshatra belongs to one of three nadis: Aadi, Madhya or Antya. Your nadi comes from your birth star, which is the star group the Moon was in when you were born.',
        'The rule is short. If the two of you have **different** nadis, you get all 8 points. If you have the **same** nadi, you get 0, and that is called Nadi dosha.',
        { asset: 'nadiTable' },
        'With three nadis, two people share one about a third of the time. So this is not a rare misfortune. It turns up in roughly one match in three.',
      ] },
      { h: 'The Nadi exceptions', blocks: [
        "A dosha is not the end of the reading. In the tradition, every major dosha comes with conditions under which it does not apply, and a careful match always checks them.",
        'Tradition gives conditions under which Nadi dosha is treated as cancelled. vibesettinz applies three widely used ones, and tells you which applied.',
        { card: { title: 'Nadi dosha is marked as cancelled when', items: [
          ['Same Moon sign, different nakshatra', 'The two share a rashi but not a birth star.'],
          ['Same nakshatra, different Moon sign', 'The star is split across two rashis and the two fall on either side.'],
          ['Same nakshatra, different pada', 'The two share a birth star but were born in different quarters of it.'],
        ], note: 'The score still shows 0 of 8. The dosha is listed as present and cancelled, with the reason.' } },
        'Some traditions also count other exceptions, such as particular nakshatras that are said to be free of Nadi dosha. Those vary by region and school, and vibesettinz does not apply them. If your family\'s pandit ji uses one, that is their tradition\'s rule.',
      ] },
      { h: 'Bhakoot dosha', blocks: [
        "The second one is simpler, because it needs only the two Moon signs and no birth stars.",
        'Bhakoot looks at the two Moon signs and counts how many signs apart they are, in both directions. Most distances give all 7 points. Three pairs of distances give 0.',
        { asset: 'bhakootRow' },
        'The three are **2 and 12**, **5 and 9**, and **6 and 8**. If your Moon sign is the 6th from theirs, theirs is the 8th from yours, which is why they come in pairs. Any of them is called Bhakoot dosha.',
        'Count it for yourself. From any Moon sign, six of the other eleven signs fall on one of these distances. So Bhakoot dosha shows up in about half of all matches, which again tells you it cannot be a rare disaster.',
      ] },
      { h: 'The Bhakoot exceptions', blocks: [
        "Bhakoot has exceptions too, and they are easier to check because they depend only on the planets that rule the two signs.",
        { card: { title: 'Bhakoot dosha is marked as cancelled when', items: [
          ['Both Moon signs have the same ruling planet', 'For example Mesha and Vrishchika, both ruled by Mars.'],
          ['The two ruling planets are friends of each other', 'For example Mars and the Sun, which tradition counts as mutual friends.'],
        ], note: 'vibesettinz applies the same two rules to Gana dosha. The score still shows 0 of 7.' } },
        'These depend only on the two Moon signs, so you can check them without a full kundli. Our [sign pair pages](/compatibility) show the Bhakoot result for each pair of Moon signs, with whether it is cancelled.',
        'Again, some traditions add further exceptions. We list the ones we apply and no more.',
      ] },
      { h: 'What tradition says these doshas affect', blocks: [
        'You will be told what each dosha "causes". It helps to know where those statements come from.',
        'Tradition links Nadi with health and with children, and links Bhakoot with the general well-being and prosperity of the family. These are beliefs handed down within the tradition. They are not medical findings, and no chart can tell you anything about your health or your ability to have children. If you have a health question, the person to ask is a doctor.',
        'What the two rows do tell you is narrow and exact: how two Moons sit by two particular rules. That is worth knowing if your family follows the tradition. It is not a forecast.',
      ] },
      { h: 'How vibesettinz shows both in a match', blocks: [
        "Here is exactly what you will see, so nothing in a report surprises you.",
        'In Chart match you see all eight kootas with their points. If Nadi or Bhakoot is 0, the dosha is named with its reason, for example "both are Madhya nadi" or "the Moon signs are 6/8 apart".',
        'If one of the exceptions above applies, the dosha is marked as cancelled and the reason is given. The 36-point total is never changed by a cancellation, so you always see the plain score and the exception next to each other.',
        'Read more on [what the 36 gunas measure](post:2), [how many gunas should match](post:9), [Manglik dosha](post:5) and [what a nakshatra is](post:11). The method in full is on the [kundli matching page](/kundli-matching).',
      ] },
    ],
    faq: [
      ['Can we marry with Nadi dosha?', 'Yes. Many couples do, and no chart can forbid a marriage. Tradition itself treats Nadi dosha as cancelled in several cases, such as the same nakshatra with different padas. Families weigh it differently. vibesettinz shows the dosha, tells you if an exception applies, and leaves the decision with you.'],
      ['How is Nadi dosha cancelled?', 'On vibesettinz it is marked as cancelled in three cases: the two share a Moon sign but not a nakshatra, share a nakshatra but not a Moon sign, or share a nakshatra but have different padas. Other traditions add more exceptions. The 36-point score itself is not changed.'],
      ['What is Bhakoot dosha in simple words?', 'It means your two Moon signs sit at one of three awkward distances from each other: 2 and 12, 5 and 9, or 6 and 8 signs apart. The Bhakoot test then gives 0 of its 7 points. It is cancelled when the planets ruling the two signs are the same or are friends.'],
      ['Is Nadi dosha about health?', 'Tradition links Nadi with health and with children, and that is a belief, not a medical fact. A kundli cannot diagnose anything or tell you whether you can have children. If you have a real health concern, speak to a doctor. The dosha only says that two birth stars share a nadi.'],
    ],
  },

  // ------------------------------------------------------------------ 14
  'moon-sign-compatibility': {
    titleTag: 'Moon Sign Compatibility: The Emotional Match',
    meta: 'Your Moon sign shows what you need to feel safe with someone. See how the 12 Moon signs pair up, and compare yours with a partner\'s for free.',
    motif: 'rings',
    answer: 'Moon sign compatibility is about emotional fit. Your Moon sign shows what you need to feel safe and settled with another person, and how you react when you are tired or upset. Two people whose Moon signs sit easily together tend to feel at home with each other, even when their Sun signs say otherwise.',
    cta: 'Compare our Moon signs',
    sections: [
      { h: 'The short answer', blocks: [
        'Your Sun signs are supposed to be a bad match, and yet here you are, two years in. Or your Sun signs are perfect on paper, and you keep having the same argument.',
        'Either way, look at the Moon. The Sun sign is the part of you that goes out into the world. The Moon sign is the part that comes home. In a relationship you spend a lot of time with the second one.',
        'This guide covers what the Moon sign means, how the twelve Moon signs pair up, and what to do when yours do not fit neatly.',
      ] },
      { h: 'What the Moon sign covers that the Sun sign does not', blocks: [
        'The Moon in a birth chart is read as your emotional default: what calms you down, what sets you off, and what you reach for when you have had a bad day.',
        'It moves fast, changing sign about every two and a quarter days, so two people born in the same week can have different Moon signs. This is the sign of the Moon at your birth. It has nothing to do with the phase of the Moon, full or new, on that night.',
        'When two people live together, their Moons meet every evening. One wants to talk it through. The other wants an hour alone. Neither is wrong, and both are easier to live with once you know which is which. If you do not know yours yet, start with [Sun, Moon and rising](post:1).',
      ] },
      { h: 'Moon signs by element and what each needs', blocks: [
        "Before the twelve signs one by one, it helps to see them in four groups.",
        { cards: [['Fire Moons', 'Aries, Leo, Sagittarius. Need movement, honesty and a quick response.'], ['Earth Moons', 'Taurus, Virgo, Capricorn. Need steadiness, routine and things done properly.'], ['Air Moons', 'Gemini, Libra, Aquarius. Need to talk it out, and room to think.'], ['Water Moons', 'Cancer, Scorpio, Pisces. Need closeness, and to be understood without a speech.']] },
        'The element is the quickest read. A fire Moon cools down by doing something. A water Moon cools down by being held, or by being left alone with a feeling until it passes.',
      ] },
      { h: 'The 12 Moon signs', blocks: [
        "Find your own Moon sign in the table, then your partner's. Read the two rows side by side: what calms one of you may be exactly what the other pulls away from.",
        { table: { caption: 'What each Moon sign tends to need, as astrology reads it.', head: ['Moon in', 'Feels cared for when', 'Pulls away when'], rows: [
          ['Aries', 'You are direct and respond quickly', 'Made to wait, or handled carefully'],
          ['Taurus', 'Life is calm, steady and comfortable', 'Rushed, or plans keep changing'],
          ['Gemini', 'You talk, joke and stay curious', 'Met with silence or heaviness'],
          ['Cancer', 'You notice and look after them', 'Their feelings are brushed aside'],
          ['Leo', 'You show warmth and appreciation', 'Ignored or taken for granted'],
          ['Virgo', 'You help in practical ways and keep your word', 'Things are careless or chaotic'],
          ['Libra', 'There is peace and fairness between you', 'Arguments turn harsh'],
          ['Scorpio', 'You are completely honest and loyal', 'Something is hidden from them'],
          ['Sagittarius', 'They have freedom and good humour', 'Boxed in or lectured'],
          ['Capricorn', 'You are dependable and respect their effort', 'Feelings are dramatic or messy'],
          ['Aquarius', 'They are given space and taken as they are', 'Crowded or pushed to explain feelings'],
          ['Pisces', 'You are gentle and patient', 'Treated bluntly or coldly'],
        ] } },
      ] },
      { h: 'Moon sign compatibility: how the pairings work', blocks: [
        'Astrology reads two Moon signs by how far apart they sit.',
        { asset: 'moonGrid' },
        { list: [
          '**Same element** (four signs apart, or the same sign): the easiest. You want the same things from an evening.',
          '**Complementary elements** (fire with air, earth with water): different but friendly. Each brings what the other lacks.',
          '**Harder mixes** (three signs apart, such as Aries and Cancer): you soothe yourselves in opposite ways, so it takes more talking.',
          "None of this needs matching Sun signs, which is why couples who look mismatched on paper often are not.",
      ] },
        'The grid uses the same rule our Vibe score does. In that score, Moon with Moon is worth 14 of the 100 points, and each person\'s Moon against the other\'s Sun is the largest part of all, at 30.',
      ] },
      { h: 'When your Moons clash: three practical things to try', blocks: [
        "Say the grid puts the two of you in a harder square. Here is what helps.",
        'A harder pairing is not a dead end. These are ordinary habits that help any two people who calm down differently.',
        { card: { title: 'Try these', items: [
          ['Say what you need, out loud', '"I need twenty minutes, then I will talk" works better than going quiet.'],
          ['Do not copy their way of calming down', 'If they need to talk and you need space, take turns. Agree who goes first.'],
          ['Name the pattern when you are both fine', 'Talk about how you each react on a good day, not in the middle of an argument.'],
        ] } },
        'These are everyday tips, not therapy. If a relationship is causing you real distress, a counsellor is the right person to speak to.',
      ] },
      { h: 'The Vedic view', blocks: [
        'In Vedic astrology the Moon sign is not a side detail. It is the main sign. Your rashi is your Moon sign, daily horoscopes are read by it, and Vedic matching (guna milan) is built entirely on the two Moons. Because Vedic astrology measures the zodiac against the stars, your Vedic Moon sign is often one sign earlier than your Western one. See [Vedic vs Western astrology](post:3).',
        'To compare two whole charts, read [synastry](post:4), and for Sun signs see [zodiac compatibility](post:7) and [Venus and Mars signs](post:8). For the basics of a chart, [what a birth chart shows](/birth-chart).',
      ] },
    ],
    faq: [
      ['Is Moon sign compatibility more important than Sun sign?', 'Many astrologers think so for close relationships, because the Moon is read as what you need to feel safe. The Sun still matters. On vibesettinz, the largest part of the Western score compares each person\'s Sun with the other\'s Moon, and Moon with Moon comes third.'],
      ['How do I find my Moon sign?', 'Draw your birth chart from your date and place of birth, with the time if you have it. The sign the Moon is in is your Moon sign. The Moon changes sign about every two and a quarter days, so on some days you need the birth time to be sure.'],
      ['Which Moon signs are most compatible?', 'By tradition, Moon signs of the same element are the easiest match: fire with fire, earth with earth, air with air, water with water. Fire with air and earth with water are also read as friendly. These are tendencies, and plenty of couples with harder pairings do well.'],
      ['Why is the Moon sign central in Vedic matching?', 'Because Vedic astrology treats the Moon as the mind and the emotions, and reads it as the best guide to how two people live together. All eight tests in Vedic matching compare the two Moon positions: four use the Moon sign and four use the Moon\'s star group.'],
    ],
  },

  // ------------------------------------------------------------------ 15
  'does-astrology-compatibility-work': {
    titleTag: 'Does Astrology Compatibility Work? An Honest Answer',
    meta: 'Science has not found that star signs predict who stays together. Here is what the research says, and why comparing charts can still be worth doing.',
    motif: 'biwheel',
    answer: 'Does astrology compatibility work? If "work" means predict which couples last, research has not found that it does. The largest study of its kind found no link between star signs and who marries whom. If "work" means give two people a structured way to talk about what they need, many find that it does. Those are different claims.',
    cta: 'Try it as a conversation starter',
    sections: [
      { h: 'The short answer', blocks: [
        'This is an astrology app telling you that astrology has not been shown to predict relationships. We would rather say it plainly than have you find out later.',
        'Studies that have tested whether star signs predict who gets together, or who stays together, have not found an effect. That is the state of the evidence, and nothing on vibesettinz depends on pretending otherwise.',
        'That may sound like an odd thing for us to publish. But people use astrology for many reasons that have nothing to do with prediction, and those reasons deserve a straight account too.',
        'The rest of this post is about what was tested, why a reading can still feel right, and what a compatibility score is honestly good for. It covers both ways of comparing a birth chart (kundli): Western and Vedic.',
      ] },
      { h: 'What has been tested', blocks: [
        'Three pieces of research come up most often. We read each before writing this, and we link them so you can check.',
        { card: { title: 'Sources', items: [
          ['Voas (2007), University of Manchester', 'Used the 2001 census to look at the birthdays of about 20 million husbands and wives in England and Wales. It found no evidence that people of particular star signs are drawn to each other. [Read the university\'s summary](https://www.manchester.ac.uk/discover/news/love-not-in-the-stars/).'],
          ['Carlson (1985), Nature', 'Two double-blind tests of whether birth charts could be used to describe people\'s personality accurately. The paper concluded that the astrologers\' predictions were not borne out. Some astrologers have since disputed the analysis. [See the paper](https://doi.org/10.1038/318419a0).'],
          ['Forer (1949)', 'Gave every student in a class the same general personality description, presented as their own result. They rated it as highly accurate, about 4.3 out of 5 on average. [See the paper](https://doi.org/10.1037/h0059240).'],
        ] } },
        'A fair reading of the first two: Sun signs do not predict who marries whom, and in a controlled test astrologers did not match charts to people. It is also fair to say what was not tested. The census study looked at Sun signs only, which is one placement. Nobody has run a study of that size on full charts, on Moon signs, or on kundli matching. Absence of a large study is not evidence that those work. It is only a gap.',
        "It helps to see what kind of claim each one tests. The census study asks a question about a whole population: across millions of couples, do some sign pairings turn up more often than chance would give? The Nature study asks whether a skilled reader can pick the right person from their chart. The classroom study asks something else again: why descriptions feel true. Together they cover the three places people usually look for proof.",
        "If a large, careful study of full-chart matching is ever published, we will link it here and update this post.",
      ] },
      { h: 'Why a reading can still feel accurate', blocks: [
        'If the evidence is thin, why does your chart sound so much like you? Psychology has two well-studied answers.',
        '**General statements fit most people.** Forer\'s experiment is the classic case. "You can be outgoing, but sometimes you need time alone" feels personal and is true of nearly everyone. This is often called the Barnum effect.',
        '**We remember the hits.** If a reading says ten things and three land, those three are what we repeat to friends. The seven that missed fade.',
        'Knowing this does not spoil a reading. It just tells you how to hold one: as a set of prompts, some of which will be useful to you.',
        "**We read ourselves into it.** Tell someone they are a Scorpio and therefore private, and they will think of the times they kept something to themselves. Tell them they are open, and they will think of different times. Most of us contain both.",
        "None of this means people who enjoy astrology are foolish. These habits of mind are found in everyone, and they are the same ones that make a good novel feel as if it were written about you.",
      ] },
      { h: 'So why compare charts at all?', blocks: [
        'There are honest reasons, and none of them needs astrology to be a science.',
        { list: [
          '**It gives a conversation a shape.** "Your Moon is in a water sign and mine is in fire. How do you calm down after a bad day?" is a real question, and most couples never ask it.',
          '**It is low-pressure.** Talking about "what my chart says" is easier than announcing your needs. A chart gives people a way in.',
          '**For many families it is a tradition that matters.** Kundli matching is part of how marriages are arranged in many Indian homes. It carries meaning in its own right, whatever a study says.',
          '**It is enjoyable.** That is allowed.',
          "Think of it like a personality quiz that two people take together. Nobody believes the quiz knows them. The fun, and the use, is in arguing with the result: \"That is not me at all\", \"Actually it is, a bit\". A chart comparison gives a couple forty minutes of that, about things that matter: how each of you handles money, anger, affection and time alone.",
      ] },
        'The conversation is where the value is. The score is only what starts it.',
      ] },
      { h: 'How to use a score well', blocks: [
        "The same number can do harm or good, depending on what you do with it.",
        { table: { caption: 'Two ways to use the same number.', head: ['As a verdict', 'As a prompt'], rows: [
          ['"We scored 48, so this will not work."', '"We scored low on Moon with Moon. How do we each recharge?"'],
          ['"She is a Scorpio, so I cannot trust her."', '"Scorpio is read as private. Is that true of you?"'],
          ['Turning someone down over a number', 'Asking a better question because of one'],
        ] } },
        { card: { title: 'Five conversation starters from chart contrasts', items: [
          ['Moons in different elements', 'How does each of you recharge after a hard day?'],
          ['Mars signs three apart', 'What does a fair argument look like to you?'],
          ['Venus signs in different elements', 'What makes you feel appreciated?'],
          ['Suns in opposite signs', 'What do you admire in me that you do not see in yourself?'],
          ['Rising signs that differ a lot', 'What did you think of me the first time we met?'],
        ] } },
        'Never turn a person down, or judge one, on a score alone. If a number and your own experience of someone disagree, trust the experience.',
        "There is a simple test. If you are using a score to open a conversation, you are using it well. If you are using it to close one, to end a discussion or rule a person out, put it down.",
      ] },
      { h: 'How vibesettinz frames it: does astrology compatibility work for you?', blocks: [
        'We built the product around that honest position.',
        'Every score shows its working: each pairing and its points, so you can see what it is made of. The method is published in full on [how the vibe score works](/vibe-score). Readings describe tendencies and never certainties. Timing is given as ranges, never as a date or a promise. And we will never tell you to end or avoid a relationship because of a number.',
        'If you want the mechanics, read [what a Vibe score is](post:12), [zodiac compatibility](post:7) and [how many gunas should match](post:9). If you want to try it, start with [what a birth chart shows](/birth-chart) and send someone a Vibe check.',
        "We also keep the claims small. You will not find testimonials about couples the app brought together, or a percentage of matches that succeed, because we have no honest way to measure either. What we can promise is narrower: the calculations are correct, the method is public, and the wording never pretends to know your future.",
      ] },
    ],
    faq: [
      ['Is astrology scientifically proven?', 'No. Controlled studies have not found that astrology predicts personality or relationships. The largest test of star sign compatibility, using census records for about 20 million married people, found no effect. Astrology is a tradition and a symbolic language. Many people find it meaningful, and that is different from it being proven.'],
      ['Why does my chart feel so accurate?', 'Partly because many chart descriptions are general enough to fit most people, which psychologists call the Barnum effect. Partly because we remember the statements that fit and forget the ones that do not. A reading can still be useful as a prompt to think about yourself.'],
      ['Should I turn down a match over a low score?', 'No. A score compares signs in two charts and knows nothing else about the two of you. Research has not shown that such scores predict how relationships go. Use a low score as a list of things to talk about, and decide from how you actually get on.'],
      ['Can I enjoy astrology without believing in it?', 'Yes, and many people do. You can treat a chart as a set of questions about yourself, or as part of a family tradition, without thinking the planets cause anything. vibesettinz is written for that kind of use: for reflection and conversation, not for prediction.'],
    ],
  },
};
