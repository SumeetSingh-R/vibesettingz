// Posts 16 to 20 of the blog plan. See posts.mjs for how a post is written down and the rules it follows.
// Saturn return dates in post 17 were worked out with the site's engine for two invented birth dates:
// 14 March 1998 (one pass, 23 April 2027) and 10 January 1998 (three passes: 29 June 2026, 25 August
// 2026 while retrograde, 10 March 2027). The dasha lengths in post 18 are the engine's own table.

export const POSTS_D = {
  // ------------------------------------------------------------------ 16
  'love-or-arranged-marriage-kundli': {
    titleTag: 'Love or Arranged Marriage? What Your Kundli Shows',
    meta: 'Astrologers read the 5th house for romance and the 7th for marriage. See what each shows in your kundli, and why no chart can decide it for you.',
    motif: 'kundli',
    answer: 'Astrologers look for love marriage in a kundli by reading the 5th house, which stands for romance, and the 7th house, which stands for marriage, along with the planets that rule them and Venus. A kundli can show leanings, as tradition reads them. It cannot tell you whether your shaadi will be love or arranged. That part is yours.',
    cta: 'Ask my chart',
    sections: [
      { h: 'The short answer', blocks: [
        'Be honest. You typed "love or arranged marriage prediction" half as a joke. The other half of you wants to know.',
        'Here is what is real. Vedic astrology does have a traditional way of reading this question, and it is worth understanding. What it gives you is a description of tendencies: how strongly romance and marriage are tied together in your chart. It is not a forecast, and anyone who says otherwise is overselling.',
        'This post walks through what astrologers actually look at, so you can read any such prediction with clear eyes.',
      ] },
      { h: 'The 5th house: romance and choice', blocks: [
        "Start with the house that has to do with falling for someone.",
        'A kundli has twelve houses, each covering an area of life. The 5th house covers romance, play, creativity and children. In the context of marriage, astrologers read it as your own heart: who you are drawn to, and how freely you follow that.',
        { asset: 'kundli57' },
        'They look at three things: which planets sit in the 5th house, which sign is on it, and where the planet that rules that sign has gone. A busy 5th house is read as a person for whom romance is a big part of life. It says nothing about whether that romance ends in marriage.',
      ] },
      { h: 'The 7th house: partner and love marriage in a kundli', blocks: [
        'The 7th house is the house of partnership. It sits directly opposite the 1st house, which is you, and it is read as the spouse and the marriage itself.',
        { table: { caption: 'The two houses and what astrologers watch in each.', head: ['House', 'What it stands for', 'What astrologers watch there'], rows: [
          ['5th', 'Romance, attraction, your own choice', 'Planets in the house, its ruling planet, and links to the 7th'],
          ['7th', 'Marriage and the partner', 'Planets in the house, its ruling planet, and Venus'],
        ] } },
        'Venus matters in both. It is read as the planet of love and of marriage, so its sign, its house and the planets near it are all part of the picture. For what houses are in general, see [the 12 houses](post:10).',
      ] },
      { h: 'What astrologers call a "love marriage yoga"', blocks: [
        'A yoga is a named combination in a chart. A "love marriage yoga" is any of several combinations that tie the 5th house to the 7th.',
        { list: [
          'The planet ruling the 5th house sits in the 7th, or the other way round.',
          'The rulers of the 5th and 7th sit together, or look at each other across the chart.',
          'Venus is closely tied to either house or its ruler.',
        ] },
        'Astrologers read these as romance and marriage being linked for that person: the one they fall for and the one they marry are likely to be the same. Notice the wording. Astrologers read this as a leaning. It never means "you will". Traditions also disagree on which combinations count and how strong they must be, so two astrologers can read the same kundli differently.',
      ] },
      { h: 'Why "prediction by date of birth" pages overpromise', blocks: [
        'Search this topic and you will find pages that promise an answer from your date of birth alone. Be sceptical, for two reasons.',
        'First, the houses need a birth time. The 5th and 7th houses are counted from your rising sign, which changes about every two hours. A date alone cannot find them.',
        'Second, no chart decides this. Whether a marriage is love or arranged depends on who you meet, what your family is like, and what you choose. A chart cannot see any of that. vibesettinz will not tell you which kind of marriage you will have, or when.',
      ] },
      { h: 'Love-cum-arranged, the path many people take now', blocks: [
        'The old either-or is fading. Many couples now meet through family or an app, get to know each other properly, and decide together, with both families involved.',
        { cards: [['Love', 'You meet, you choose each other, and the families come in afterwards.'], ['Arranged', 'The families make the introduction, and the two of you decide whether to go ahead.'], ['Love-cum-arranged', 'An introduction or a match, then time to get to know each other before anyone says yes.']] },
        'vibesettinz is built for that middle path. Your profile says what you are looking for, and the choices are "Marriage", "Something long-term" and "Still figuring it out". You can filter other people by the same. If you want your family involved, Family mode lets you invite a parent, and you decide what they can do.',
        "None of the three is better, and a kundli does not rank them. What matters is that the two people, and ideally both families, are comfortable with how the decision was reached.",
      ] },
      { h: 'Ask your own chart', blocks: [
        'If you want to see what your own kundli says about the 5th and 7th houses, Ask your chart is the place. You type a question in your own words, and the answer is written from the facts of your chart.',
        { card: { title: 'The kind of answer to expect (an invented example)', items: [
          ['You ask', 'What does my chart say about marriage?'],
          ['The answer covers', 'Which sign is on your 7th house, where its ruling planet sits, what Venus is doing, and which periods tradition reads as supportive.'],
          ['On timing', 'A range of months that tradition reads as favourable. Never a date, and never a promise.'],
        ], note: 'This shows the style of an answer. It is not a real reading.' } },
        'You need a birth time for the houses. If you do not have one, see [what your chart can still say](post:6). To read the match itself, start with [what the 36 gunas measure](post:2) and the [kundli matching page](/kundli-matching). For the life periods the answer mentions, see [mahadasha](post:18).',
      ] },
    ],
    faq: [
      ['Can a kundli predict love or arranged marriage?', 'No. Tradition reads links between the 5th and 7th houses as a leaning towards marrying someone you chose yourself, and astrologers disagree on the details. A kundli cannot see who you will meet or what you and your family will decide. Treat any such reading as a description, not a prediction.'],
      ['Which house shows love marriage?', 'Astrologers read the 5th house for romance and the 7th house for marriage. When the two are linked, for example when the ruler of one sits in the other, tradition reads romance and marriage as going together. Venus is read alongside both. You need a birth time to find these houses.'],
      ['What does Venus mean for marriage in a kundli?', 'Venus, called Shukra, is read as the planet of love, attraction and marriage. Astrologers look at the sign and house it sits in and at the planets close to it. A well-placed Venus is read as ease in relationships. It is one factor among several, and it does not decide anything alone.'],
      ['Can astrology tell when I will get married?', 'Not as a date. Tradition reads some periods of life as more supportive of marriage than others. On vibesettinz, timing is given as ranges of months that tradition reads as favourable, never as a date or a promise. When you marry depends on your own choices and circumstances.'],
    ],
  },

  // ------------------------------------------------------------------ 17
  'saturn-return-meaning': {
    titleTag: 'Saturn Return: What It Is and When Yours Happens',
    meta: 'Saturn takes about 29.5 years to return to where it was at your birth. See what a Saturn return means, when yours starts, and how to use it well.',
    motif: 'rings',
    answer: 'A Saturn return is the time when Saturn comes back to the exact place in the sky where it was when you were born. Saturn takes about 29.5 years to go round the Sun, so the first one comes in your late twenties. Astrology reads it as a period of growing up: taking stock, and committing to what matters.',
    cta: 'Find my Saturn',
    sections: [
      { h: 'The short answer', blocks: [
        'You are somewhere between 27 and 31. Work feels different. A relationship got serious, or ended. You have started saying things like "I need to sort my life out". And you keep seeing two words online.',
        'A Saturn return is a real astronomical event with a meaning attached by astrology. The event is simple and certain. The meaning is tradition, and worth taking as a prompt, not a sentence.',
        'This guide covers what it is, when yours falls, and how to use the idea without being frightened by it.',
      ] },
      { h: 'The astronomy of a Saturn return', blocks: [
        'Saturn is slow. It takes about 29.5 years to complete one orbit of the Sun. So about 29.5 years after you were born, it is back where it started in your chart.',
        { asset: 'saturnBar' },
        'That gives everyone a first return at about 29, a second at about 59, and for those who reach it a third at about 88. The exact age depends on your birth date, because Saturn does not move at a perfectly even pace as seen from Earth.',
        'Nothing physical happens to you. Saturn is very far away. What happens is a marker: one full lap of the slowest planet you can see with the naked eye, which happens to line up with the end of your twenties.',
      ] },
      { h: 'What people associate with it', blocks: [
        "This is where astronomy stops and tradition starts.",
        'In astrology Saturn stands for structure, limits, responsibility and time. So its return is read as the moment life asks you to grow up properly.',
        { list: [
          '**Work:** a change of direction, or finally committing to one.',
          '**Commitment:** deciding what, and who, you are staying with.',
          '**Identity:** dropping a version of yourself that was built for your parents or your twenties.',
        ] },
        'Be careful about cause and effect. The late twenties are when many people change jobs, settle down or move, whatever the planets are doing. The Saturn return is a cultural frame for that stretch of life. It is a useful one, and it is not the reason those things happen.',
      ] },
      { h: 'Saturn return and relationships', blocks: [
        'This is the part most people are searching for.',
        'Astrologers read the Saturn return as a time when relationships get tested for whether they are real. Some become commitments. Some end, because one or both people have changed what they want. Neither is the planet\'s doing. But "is this what I want for the next ten years?" is a fair question to ask at 29, and the Saturn return is a name for asking it.',
        'If you are comparing charts with someone, Saturn contacts between two charts are read as staying power. [Synastry](post:4) covers that.',
        "It cuts both ways. Plenty of people meet a long-term partner during these years, and astrologers read that the same way: Saturn is said to favour what is built to last. If you are single at 29, the tradition is not predicting anything about you. It is only saying that this is a season for deciding what you want.",
      ] },
      { h: 'When yours happens, and why it can come in up to three passes', blocks: [
        'Here are two invented people, worked out with our engine.',
        { table: { caption: 'Two invented birth dates and when Saturn returns to its birth position.', head: ['Born', 'Saturn returns on', 'Passes'], rows: [
          ['14 March 1998', '23 April 2027', 'One'],
          ['10 January 1998', '29 June 2026, then 25 August 2026, then 10 March 2027', 'Three'],
        ] } },
        'Why three? Seen from Earth, Saturn appears to stop and move backwards for a few months each year. This is called retrograde motion. If your birth position falls in the stretch Saturn backs over, it crosses that point going forwards, again going backwards, and a third time going forwards.',
        'Astrologers usually treat the return as a season and not a day: roughly the year or two around these dates.',
        "To find your own dates you need to know where Saturn was when you were born, which your chart shows, and then when it next reaches that degree. Saturn spends about two and a half years in each sign, so even without exact dates you can tell roughly when it will be back in your birth sign.",
      ] },
      { h: 'Five questions to ask yourself during it', blocks: [
        { card: { title: 'Five questions for a Saturn return', items: [
          ['What am I doing only because I started it?', 'A job, a degree, a habit.'],
          ['What do I want to be good at in ten years?', 'Saturn is read as the planet of long effort.'],
          ['Who do I actually want around me?', 'Friendships and relationships both.'],
          ['What am I avoiding being responsible for?', 'Money, health, a hard conversation.'],
          ['What would I do if nobody were watching?', 'The return is read as the end of living for an audience.'],
        ] } },
        'You do not need to believe in astrology for these to be good questions at 29.',
      ] },
      { h: 'The Vedic cousin: Sade Sati', blocks: [
        'Vedic astrology has a related idea called Sade Sati. It is the period of roughly seven and a half years when Saturn moves through the sign before your Moon sign, your Moon sign itself, and the sign after it. It is tied to your Moon and not to Saturn\'s own birth position, so it is a different event from a Saturn return and comes at different ages. Tradition reads it as a demanding, maturing stretch. vibesettinz notes Saturn\'s passage over your Moon sign in your daily Vedic reading.',
        'To see where Saturn sits in your own chart, [draw your chart](/#draw) and find Saturn among the planets: its sign and degree are where it will come back to. Then read [what a birth chart shows](/birth-chart), [your big three](post:1) and [the 12 houses](post:10).',
      ] },
    ],
    faq: [
      ['At what age is the Saturn return?', 'The first is at about 29, because Saturn takes roughly 29.5 years to return to where it was when you were born. The exact date depends on your birth date. A second return comes at about 59, and a third at about 88.'],
      ['How long does a Saturn return last?', 'The exact return is a single day, or up to three days spread over several months when Saturn moves backwards across the point. Astrologers usually treat it as a longer season, often the year or two around those dates, and sometimes the whole time Saturn is in that sign.'],
      ['Is a Saturn return bad?', 'No. It has a reputation for being hard because Saturn is read as the planet of limits and responsibility. Astrologers describe it as demanding, not harmful: a time to take stock and commit. Many of the changes people link to it are simply what the late twenties are like.'],
      ['Is Sade Sati the same as a Saturn return?', 'No. A Saturn return is Saturn coming back to its own birth position, at about 29. Sade Sati is a Vedic idea: the seven and a half years when Saturn passes over the signs around your Moon sign. They are counted from different points and happen at different ages.'],
    ],
  },

  // ------------------------------------------------------------------ 18
  'mahadasha-explained': {
    titleTag: 'Mahadasha Explained: The Vedic Life Periods',
    meta: 'Vimshottari dasha divides 120 years into nine planetary periods. See how long each mahadasha lasts, how yours is calculated, and how to read it.',
    motif: 'bars',
    answer: 'A mahadasha is one of nine planetary periods that Vedic astrology divides a life into. Each is ruled by one planet and lasts a fixed number of years, from 6 to 20, adding up to 120. Which one you are in depends on where the Moon was in your kundli at birth. It describes a theme, not a fate.',
    cta: 'See my current mahadasha',
    sections: [
      { h: 'What a mahadasha is', blocks: [
        'Someone looked at your kundli and said, "Your Shani mahadasha is starting." It sounded like a weather warning. Pehle samajh lo what it means, then decide whether to worry. Mostly, you will not need to.',
        'Vedic astrology does not only describe who you are. It also describes when. The system most astrologers use is called Vimshottari dasha. It splits a span of 120 years into nine periods, one for each of the nine grahas, and says your life moves through them in a fixed order.',
        'A mahadasha is one of those main periods. Tradition reads it as the planet whose themes are in the foreground for those years.',
        "The word is simple once you split it. Maha means great, and dasha means period or condition. There are other dasha systems in Vedic astrology, but Vimshottari is the one nearly every kundli app and pandit ji uses, so it is the one this guide covers.",
      ] },
      { h: 'The nine mahadasha periods and how long each lasts', blocks: [
        "Each graha gets a set number of years, and the nine add up to 120.",
        'The lengths are fixed, and so is the order. This is the same table the vibesettinz engine uses.',
        { asset: 'dashaBar' },
        'Nobody lives all 120 years, so nobody goes through all nine in full. Most people pass through five to seven in a lifetime. And because everyone starts at a different point, your Saturn period might come at 8 while your friend\'s comes at 50.',
      ] },
      { h: 'How your starting point is set', blocks: [
        "This is the part that makes your sequence different from everyone else's.",
        'Two things decide where your sequence begins.',
        { list: [
          '**Your nakshatra.** The star group the Moon was in at your birth has a ruling planet. That planet gives you your first mahadasha.',
          '**How far the Moon had moved through it.** If the Moon had just entered the nakshatra, you get nearly the whole period. If it was about to leave, you get only the tail end.',
        ] },
        'So someone born with the Moon three quarters of the way through a Venus-ruled nakshatra starts life with about 5 of Venus\'s 20 years left, and then moves to the Sun period. This is why an accurate birth time matters: a small change in the Moon\'s position shifts every date that follows. [What a nakshatra is](post:11) explains the star groups.',
      ] },
      { h: 'Periods inside periods: antardasha', blocks: [
        'Twenty years is a long time for one theme. So each mahadasha is divided into nine sub-periods called antardashas, one for each planet again, starting with the mahadasha\'s own planet.',
        'Their lengths are in the same proportions as the main periods. Inside a 20-year Venus mahadasha, the Venus antardasha is the longest and the Sun antardasha is the shortest. Astrologers read the two together: "Venus mahadasha, Saturn antardasha" is read as Venus\'s themes, coloured for a while by Saturn\'s.',
        "The division goes further if you want it to. Each antardasha can be split into nine again, and astrologers who work on fine timing do use those smaller periods. For most people the main period and the sub-period are enough to follow.",
      ] },
      { h: 'What each period is traditionally associated with', blocks: [
        'These are the traditional associations, one line each. How a period plays out for a person is read from where that planet sits in their own kundli, so treat this as a general key.',
        { table: { caption: 'The nine periods in order, with their length and traditional themes.', head: ['Planet', 'Years', 'Traditionally associated with'], rows: [
          ['Ketu', '7', 'Letting go, inward focus, spiritual questions'],
          ['Venus (Shukra)', '20', 'Relationships, comfort, art, enjoyment'],
          ['Sun (Surya)', '6', 'Confidence, standing, authority, the father'],
          ['Moon (Chandra)', '10', 'Feelings, home, the mother, care'],
          ['Mars (Mangal)', '7', 'Drive, courage, conflict, property'],
          ['Rahu', '18', 'Ambition, change, the unfamiliar'],
          ['Jupiter (Guru)', '16', 'Learning, growth, teachers, children'],
          ['Saturn (Shani)', '19', 'Work, discipline, responsibility, patience'],
          ['Mercury (Budh)', '17', 'Study, trade, speech, skill'],
        ] } },
        "Read the table as a list of subjects, not outcomes. A Venus period is read as a time when relationships and comfort are in focus. Whether that focus is easy or testing for you is read from the rest of your kundli.",
      ] },
      { h: 'Reading yours without fear', blocks: [
        'No mahadasha is simply "bad". Saturn\'s has a frightening reputation, and tradition actually reads it as the period of slow, solid building. Rahu\'s is read as restless and also as the one where people take big leaps. Every period has a difficult side and a useful one.',
        'On vibesettinz, your day\'s Vedic reading shows your current period and sub-period, for example "Your period: Venus, with Saturn", and tells you when that sub-period runs until. Your chart is explained in plain words, area by area, and you can ask what a period means for you in Ask your chart. Timing comes as ranges of months, never as a date or a promise.',
        'It also helps to remember how long these periods are. A change of mahadasha does not flip a switch on a particular morning. Astrologers describe the themes shifting gradually, over months. And because a period can last ten or twenty years, it covers every kind of day: good ones, hard ones and ordinary ones.',
        'A sensible way to use your dasha is as a planning note. If the period is read as favouring study or steady work, that is a nudge to put effort there. It is never a reason to wait for life to happen.',
        'If someone uses your dasha to frighten you, or to sell you a remedy, be sceptical. A period is a theme to work with. For the Western idea closest to this, see [Saturn return](post:17). For the houses astrologers read during a period, see [love or arranged](post:16), and for the method behind matching, the [kundli matching page](/kundli-matching).',
      ] },
    ],
    faq: [
      ['How do I know which mahadasha I am in?', 'It is worked out from the Moon\'s nakshatra at your birth, so you need your date, time and place of birth. On vibesettinz, your daily Vedic reading shows your current period and sub-period and when the sub-period ends. A birth time matters, because it fixes the Moon\'s exact position.'],
      ['Which mahadasha is the best?', 'None is best for everyone. Tradition often speaks well of Jupiter and Venus periods, but how any period goes is read from where that planet sits in your own kundli. A planet that is well placed for one person is not for another, so there is no single ranking.'],
      ['What is an antardasha?', 'It is a sub-period inside a mahadasha. Each mahadasha is divided into nine antardashas, one for each planet, in the same order and proportions as the main periods. Astrologers read the main period as the overall theme and the sub-period as what is colouring it at the moment.'],
      ['Does everyone go through all nine mahadashas?', 'No. The nine periods add up to 120 years, so nobody lives through all of them in full. You start partway through one, depending on the Moon\'s position at your birth, and most people pass through five to seven periods in a lifetime.'],
    ],
  },

  // ------------------------------------------------------------------ 19
  'first-date-ideas-zodiac-sign': {
    titleTag: 'First Date Ideas by Zodiac Sign: What to Talk About',
    meta: 'A first date idea and three conversation openers for each of the 12 zodiac signs. Light, low-pressure and free to steal for your next match.',
    motif: 'wheels',
    answer: 'Here are first date ideas by zodiac sign: one simple plan and three conversation openers for each of the twelve signs. Use the sign of the person you are meeting. If you have their birth chart (kundli) details, use their Moon sign too. A sign is a guess at what someone might enjoy, not a rule.',
    cta: 'See who fits your chart',
    sections: [
      { h: 'How to use this', blocks: [
        'You have a date. You know their sign. You would like to turn up with a plan and something better to say than "so, what do you do?"',
        'Every idea here is cheap, works in an Indian city or a European one, and does not depend on drinking. Every opener is a question, because first dates go well when the other person gets to talk.',
        'One caution. People are more than their signs. If they say they hate museums, believe them over this page.',
        "Pick the idea for their sign, keep one or two openers in mind, and let the rest go.",
      ] },
      { h: 'First date ideas by zodiac sign: fire signs', blocks: [
        'Aries, Leo and Sagittarius are read as direct, warm and restless. Pick something with a bit of movement.',
        { cards: [
          ['Aries: something to do', 'Mini golf, bowling, or a street food crawl where you race to pick the next stall. Ask: What is the last thing you did on impulse? What are you competitive about? What would you start tomorrow if you could not fail?'],
          ['Leo: somewhere with atmosphere', 'A rooftop chai or coffee at sunset, or a live music night. Ask: What are you proudest of this year? Who makes you laugh the most? What would your perfect birthday look like?'],
          ['Sagittarius: somewhere new to both of you', 'A neighbourhood neither of you knows, on foot, with no plan. Ask: Where would you go if you left tomorrow? What is the best meal you have eaten on a trip? What do you believe that most people do not?'],
        ] },
      ] },
      { h: 'Earth signs', blocks: [
        'Taurus, Virgo and Capricorn are read as steady and practical. Pick something comfortable and well chosen.',
        { cards: [
          ['Taurus: good food, no rush', 'A long breakfast, or a bakery followed by a walk in a park. Ask: What is your comfort meal? What is the nicest thing you own? What does a perfect lazy Sunday look like?'],
          ['Virgo: something with a little to do', 'A bookshop followed by coffee, or a pottery or cooking class. Ask: What are you quietly very good at? What small thing annoys you far too much? What are you reading or watching right now?'],
          ['Capricorn: classic and unfussy', 'A museum late opening, or a walk through the old part of town. Ask: What are you working towards? Who taught you the most? What did you want to be at fifteen?'],
        ] },
      ] },
      { h: 'Air signs', blocks: [
        'Gemini, Libra and Aquarius are read as curious and social. Pick something that gives you things to talk about.',
        { cards: [
          ['Gemini: variety', 'A market or a night bazaar, where there is something new every ten steps. Ask: What is the strangest thing you know a lot about? What were you obsessed with last month? Text or call?'],
          ['Libra: something pretty', 'A gallery, a garden, or a café with good cake. Ask: What is the most beautiful place you have been? What are you terrible at deciding? What makes a good host?'],
          ['Aquarius: something a bit odd', 'A science museum, a board game café, or a talk on a subject neither of you knows. Ask: What would you change about how the world works? What is your most unpopular opinion? Which friend should I meet first?'],
        ] },
      ] },
      { h: 'Water signs', blocks: [
        'Cancer, Scorpio and Pisces are read as feeling and private. Pick somewhere quiet enough to hear each other.',
        { cards: [
          ['Cancer: cosy', 'A home-style restaurant, or chai somewhere with comfortable chairs. Ask: What did your family eat on special days? Where do you feel most at home? Who do you call first with good news?'],
          ['Scorpio: one-on-one', 'A quiet walk at dusk, or a corner table. Ask: What is something people get wrong about you? What film changed how you think? What would you never joke about?'],
          ['Pisces: a little dreamy', 'A walk by water, an aquarium, or a late film. Ask: What song would you play me first? What did you daydream about as a child? What makes you cry in a good way?'],
        ] },
      ] },
      { h: 'First-date basics for any sign', blocks: [
        "These apply whatever anyone's chart says.",
        { card: { title: 'Before you go', items: [
          ['Meet in a public place', 'A café, a market, a museum. Somewhere with other people around.'],
          ['Tell a friend', 'Say where you are going, who you are meeting, and when you will be back.'],
          ['Make your own way there and back', 'So you can leave when you want to.'],
          ['Do not open by asking for their birth time', 'It is a lot for a first hello. If they are curious, it will come up.'],
          ['Trust how it feels', 'If something is off, you can leave. You do not owe anyone an evening.'],
        ] } },
        'On vibesettinz, a person checks every photo before others see it, a chat opens only after you have both liked each other, and you can block or report from any profile or chat. The home page has the full list under [Made to be safe](/).',
      ] },
      { h: 'How Vibe match suggests conversation topics', blocks: [
        'You do not have to guess from a Sun sign alone. In Vibe match, every profile shows your Vibe score with that person, your green flags, and what to talk about, worked out from both charts. It also names anything to go gently with.',
        'So before a first date you already have two or three openers that fit the two of you. For more on the signs themselves, each has a page with today\'s reading: start at the [daily horoscope](/horoscope), or go straight to [Aries](/horoscope/aries), [Leo](/horoscope/leo), [Libra](/horoscope/libra) or [Pisces](/horoscope/pisces).',
        'Read next: [zodiac compatibility](post:7), [Venus and Mars signs](post:8) and [Moon sign compatibility](post:14).',
      ] },
    ],
    faq: [
      ['Does someone\'s zodiac sign matter on a first date?', 'Only as a starting point. A sign can suggest what someone might enjoy and give you something to talk about. It cannot tell you who they are. Pay more attention to what they say and how they treat you than to anything their sign is supposed to mean.'],
      ['What should I talk about on a first date?', 'Ask open questions that let the other person tell a story: what they did last weekend, what they are looking forward to, what they loved as a child. Listen to the answer and follow it up. Avoid a list of interview questions, and leave salary, exes and marriage plans for later.'],
      ['Should I ask for their birth time?', 'Not on a first date. It can feel like a test, and many people do not know theirs. If you both enjoy astrology, it will come up naturally. On vibesettinz you never need to ask: the app compares your charts without either of you seeing the other\'s birth details.'],
      ['How do I stay safe meeting someone from an app?', 'Meet in a public place, tell a friend where you are and when you will be back, and make your own way there and home. Do not share your address or send money. If anything feels wrong, leave. You can block or report someone from their profile or the chat.'],
    ],
  },

  // ------------------------------------------------------------------ 20
  'kundli-vs-birth-chart-couples': {
    titleTag: 'Kundli vs Birth Chart: One Couple, Two Traditions',
    meta: 'A kundli and a birth chart map the same sky in two ways. A guide for couples where one family asks for kundli matching and the other has never seen one.',
    motif: 'kundli',
    answer: 'On kundli vs birth chart: they are the same thing drawn two ways. Both are maps of the sky at the moment you were born. A kundli is the Vedic map and a birth chart is the Western one. This guide is for couples where one family wants a kundli match and the other has never seen one.',
    cta: 'Match us in both systems',
    sections: [
      { h: 'The short answer: the same sky, drawn as two maps', blocks: [
        'One of you grew up with kundlis in a drawer at home. The other grew up with a Sun sign from a magazine, or nothing at all. Now a parent has asked for "the details", and one of you has no idea what that means.',
        'It means less than you fear. A kundli and a Western birth chart both start from the same three facts: your date, time and place of birth. They then draw the sky in two different styles and read it with two different sets of rules.',
        { table: { caption: 'The same ideas in both traditions.', head: ['Vedic term', 'Western term', 'What it is'], rows: [
          ['Kundli', 'Birth chart', 'The map of the sky at your birth'],
          ['Rashi', 'Moon sign', 'The sign the Moon was in'],
          ['Lagna', 'Rising sign', 'The sign on the eastern horizon'],
          ['Graha', 'Planet', 'The Sun, Moon and planets. Vedic adds Rahu and Ketu'],
          ['Bhava', 'House', 'One of twelve areas of life'],
          ['Guna milan', 'Synastry (the nearest equivalent)', 'Comparing two charts for a couple'],
          ['Dasha', 'No direct equivalent', 'Planetary periods of life'],
        ] } },
        'The signs can differ by one between the two, because the two traditions start the zodiac in different places. [Vedic vs Western astrology](post:3) explains why.',
      ] },
      { h: 'What a family is asking for when they ask for a kundli', blocks: [
        'They are asking for three things: your date of birth, your time of birth, and the town where you were born. That is all a kundli needs.',
        'With those, an astrologer, a pandit ji or an app draws the chart and compares it with their son\'s or daughter\'s. The usual method is guna milan: eight tests on the two Moon positions that add up to 36 points, plus a check on where Mars sits, called Manglik.',
        'It is not a background check and it is not a horoscope about you as a person. For many families it is a custom, done the way some families check a date for a wedding. How much weight it carries varies from home to home.',
        "If you are the partner being asked, it is fine to say you are happy to share them and to ask what happens next. Curiosity is usually welcomed.",
      ] },
      { h: 'Explaining kundli matching to a partner who has never heard of it', blocks: [
        { card: { title: 'For your partner: five sentences', items: [
          ['1', 'In my family it is a custom to compare two birth charts before a marriage.'],
          ['2', 'It needs your date, time and place of birth, and nothing else.'],
          ['3', 'It gives a score out of 36, and 18 is the traditional pass mark.'],
          ['4', 'It is a tradition my family values, and it is not a judgment of you.'],
          ['5', 'Whatever it says, the decision is ours.'],
        ] } },
        'Say the fifth sentence and mean it. Most partners are happy to take part in a custom once they know it is not a test they can fail.',
      ] },
      { h: 'Explaining a Western chart to Indian parents', blocks: [
        { card: { title: 'For your parents: five sentences', items: [
          ['1', 'A Western birth chart is a kundli drawn in a different style, from the same birth details.'],
          ['2', 'It starts from the Sun sign, where a kundli starts from the Moon sign and the lagna.'],
          ['3', 'Its signs are counted from the seasons, so they are often one sign different.'],
          ['4', 'It compares couples by the angles between their planets, and has no single score like the 36.'],
          ['5', 'Kundli matching works for anyone, from any country, because it only needs birth details.'],
        ] } },
        'That last point settles a common worry. Guna milan does not ask about religion, caste or country. If your partner has a birthday, a birth time and a birthplace, their kundli can be drawn and matched like anyone else\'s.',
      ] },
      { h: 'Kundli vs birth chart for one couple: running both systems', blocks: [
        'On vibesettinz you can run both for the same two people. Chart match takes two saved sets of birth details, and a switch moves between the Western and Vedic views.',
        'In the Vedic view you get the 36-point score, all eight kootas, the doshas with their exceptions, and the Manglik check. In the Western view you get the angles between your planets, marked as harmonious, challenging or blending.',
        'The two can disagree, and that is normal. Guna milan looks only at the two Moons, in fine detail. The Western comparison looks at all the planets. A couple can have Moons that clash by one of the eight tests and still have a great deal in common everywhere else. Treat them as two opinions from two traditions. [Synastry](post:4) and [what the 36 gunas measure](post:2) explain each one.',
      ] },
      { h: 'If the numbers disappoint', blocks: [
        "It happens, and it is not the end of anything.",
        'Sometimes the score comes back lower than a family hoped. A few things help.',
        { list: [
          '**Look at where the points were lost.** One all-or-nothing row can account for most of it, and it may be cancelled by a traditional exception. See [how many gunas should match](post:9).',
          '**Check the birth time.** If your partner is unsure of theirs, the Moon\'s birth star may be different, and so may the score. See [no birth time?](post:6)',
          '**Ask which rules the family follows.** Traditions differ on exceptions.',
          '**Remember what a score is.** Research has not shown that these scores predict how marriages go. [Does astrology compatibility work?](post:15) is honest about that.',
        ] },
        'Two people from two traditions have already shown they can cross a bigger gap than a number. For the method in full, see the [kundli matching page](/kundli-matching) and [what a birth chart shows](/birth-chart).',
      ] },
    ],
    faq: [
      ['Is a kundli the same as a birth chart?', 'Yes, in the sense that both are maps of the sky at your birth, made from your date, time and place. A kundli is the Vedic version and uses a zodiac measured against the stars. A Western birth chart uses a zodiac tied to the seasons, so the signs often differ by one.'],
      ['Can kundlis be matched if one partner is not Indian?', 'Yes. Kundli matching needs only a date, time and place of birth. It does not depend on nationality, religion or background. A kundli can be drawn for anyone, born anywhere, and matched in the usual way with all eight kootas and the Manglik check.'],
      ['What if my partner does not know their birth time?', 'A match can still be made from the Moon\'s position on their birth date. It may differ if the Moon changed sign or birth star that day, and the Manglik check is less certain. It is worth asking their family or checking a full birth certificate for the time.'],
      ['Which result should we trust if the two systems disagree?', 'Neither is the right one. They use different zodiacs and compare different things, so they often disagree. If your families follow one tradition, that result will matter more to them. For the two of you, read both as prompts for conversation and not as verdicts.'],
    ],
  },
};
