// Posts 6 to 10 of the blog plan. See posts.mjs for how a post is written down and the rules it follows.
// Figures worked out with the site's engine: the Moon moves 13.2 degrees a day on average and changes
// sign on 160 days of a year; Venus was never more than 47.2 degrees from the Sun in 2020 to 2029.

export const POSTS_B = {
  // ------------------------------------------------------------------ 6
  'birth-chart-without-birth-time': {
    titleTag: 'Birth Chart Without a Birth Time: What Still Works',
    meta: 'Don\'t know your birth time? Most of your chart still works. See what you lose, what stays reliable, and five ways to track your birth time down.',
    motif: 'rings',
    answer: 'You can draw a birth chart without a birth time, and most of it still works. The signs of the Sun and the planets are almost always right, and the Moon sign usually is. What you lose is the rising sign and the houses. A birth chart (kundli) with no time is a smaller chart, not a wrong one.',
    cta: 'Draw my chart anyway',
    sections: [
      { h: 'The short answer', blocks: [
        'The birth-time box is where most people give up on a chart form. You know your birthday. You know roughly where you were born. But the time? "Subah thi, I think" is the best many families can do.',
        'Here is the good news. A chart has two kinds of information. The first is which sign each planet was in, and that barely depends on the time. The second is how the whole sky was turned at your minute of birth, and that depends on it completely.',
        'So without a time you keep the planets in their signs and you lose the frame around them. That is still enough to read a lot.',
      ] },
      { h: 'A birth chart without a birth time: what changes, placement by placement', blocks: [
        'Here is each part of the chart in turn.',
        { table: { caption: 'What you can trust in a birth chart without a birth time.', head: ['Part of the chart', 'Without a time', 'Why'], rows: [
          ['Sun sign', 'Reliable', 'The Sun changes sign only twelve days a year. Unless you were born on one of them, it is certain.'],
          ['Mercury, Venus, Mars signs', 'Reliable', 'They take weeks in a sign.'],
          ['Jupiter, Saturn and beyond', 'Reliable', 'They take a year or more in a sign.'],
          ['Moon sign', 'Usually', 'The Moon changes sign on a little under half of all days. On the other days it is certain.'],
          ['Nakshatra (birth star)', 'Needs a time, or at least morning or evening', 'The Moon crosses a nakshatra in about a day, so most dates have two candidates.'],
          ['Rising sign (lagna)', 'Needs a time', 'It changes about every two hours.'],
          ['Houses', 'Need a time', 'They are counted from the rising sign.'],
        ] } },
        'Two numbers explain the whole table. The Moon moves about 13 degrees a day, and a sign is 30 degrees wide, so on most days it stays inside one sign. The rising point moves about one degree every four minutes, so it crosses a whole sign in roughly two hours.',
        'That is why "around breakfast time" is already useful. It will not fix your rising sign, but it often settles your Moon sign and your nakshatra.',
      ] },
      { h: 'What vibesettinz does when you tick "I don\'t know my birth time"', blocks: [
        'On the chart form there is a box that says "I don\'t know my birth time". Tick it and you can carry on. You are not asked to guess.',
        { list: [
          '**Your chart is still drawn.** The signs of the Sun, Moon and planets are shown as usual.',
          '**The rising sign and the houses are left out.** They are not guessed and they are not filled in with a made-up time.',
          '**A Vedic chart is laid out from your Moon sign.** This is a traditional way of reading a kundli when the lagna is not known.',
          '**Your Vibe score still works.** In the Western score the rising-sign pairing is dropped and the total is worked out from the rest, so nobody is marked down for a missing time.',
          '**Kundli matching says so.** The 36-point match is made from that day\'s Moon and carries a note that it may differ if the Moon was near the edge of a sign or a birth star. The Manglik check is counted from the Moon, and tells you that.',
        ] },
        'If you find your time later, you can add it to your birth details and everything is redrawn.',
      ] },
      { h: 'Five places to find your birth time', blocks: [
        'Before you settle for a chart without one, it is worth an afternoon of looking.',
        { card: { title: 'Where to look', items: [
          ['Your full birth record', 'The long form of a birth certificate often has the time. The short one usually does not.'],
          ['Hospital records', 'The hospital or clinic may still hold the delivery record. Ask what they need from you to release it.'],
          ['Parents and relatives', 'Ask more than one person, and ask for anchors: was it dark, was it before lunch, who had to leave work?'],
          ['A baby book, photos or old messages', 'Announcements, the back of a first photo, or a message sent that day often carry a time.'],
          ['A kundli or janam patri made at birth', 'If your family had one drawn, the time is written at the top. Ask the elders where it is kept.'],
        ] } },
        'A time from memory is usually rounded. "Around four" can mean anything from half past three to half past four, which is enough to change a rising sign. Use it, and treat the rising sign as probable and not certain.',
      ] },
      { h: 'What matching can still do without a time', blocks: [
        'For comparing two people, a missing time costs less than you might expect.',
        'Sun, Venus and Mars signs are known, and the Moon sign usually is. Those are four of the five placements the Western Vibe score uses. Read more in [how the vibe score works](/vibe-score).',
        'Kundli matching leans harder on the Moon, because all eight kootas are read from the Moon\'s sign and nakshatra. If the Moon changed sign or star on the day you were born, the score could come out differently with the true time. That is why the result carries the note. [What the 36 gunas measure](post:2) explains which kootas use which.',
      ] },
      { h: 'Birth time rectification: what it is, and why to treat it with caution', blocks: [
        'Rectification means working backwards. An astrologer takes the dates of big events in your life and looks for the birth time whose chart would fit them best.',
        'It is an old practice and some people find it helpful. Be careful with it all the same. It assumes the thing it is trying to show, different astrologers reach different times for the same person, and there is no way to check the answer. A rectified time is an estimate. vibesettinz does not rectify birth times.',
        'A plain record beats a clever estimate. Try the five places above first. Then [draw your chart](/#draw), with or without the time, and see [what a birth chart shows](/birth-chart) for how to read what you get. If you do have a time, [your big three](post:1) is the place to start.',
      ] },
    ],
    faq: [
      ['Can I get a kundli without a birth time?', 'Yes. The planets are placed in their signs from your date and place of birth. Without a time there is no lagna, so the kundli is laid out from your Moon sign, which is a traditional way to read it. The houses counted from the lagna cannot be given until a time is known.'],
      ['How accurate is a chart without a birth time?', 'The signs of the Sun and planets are almost always right, and the Moon sign is right on most days. What is missing is the rising sign and the twelve houses. So the chart is accurate in what it shows and incomplete in what it leaves out. It does not show wrong information.'],
      ['Does a few minutes\' error matter?', 'Usually not. The rising point moves about one degree every four minutes, so a few minutes rarely changes the rising sign. It matters if you were born when one sign was about to give way to the next. An error of an hour can easily change the rising sign and the houses.'],
      ['What is birth time rectification?', 'It is a method where an astrologer estimates your birth time from the dates of major events in your life. It is a traditional practice, but the result is an estimate that cannot be checked, and different astrologers may give different times. A written record is always more reliable.'],
    ],
  },

  // ------------------------------------------------------------------ 10
  '12-houses-astrology-explained': {
    titleTag: 'The 12 Houses in Astrology, Explained in Plain Words',
    meta: 'Each of the 12 houses in a birth chart covers one area of life, from money to marriage. A plain-words guide to all twelve, plus what empty houses mean.',
    motif: 'wheels',
    answer: 'Here are the astrology houses explained in one line: a birth chart is cut into twelve slices called houses, and each one covers an area of life, such as money, home, partnership or work. Planets show what is going on, signs show how, and houses show where in your life it plays out.',
    cta: 'Open my houses',
    sections: [
      { h: 'What a house is', blocks: [
        'You have looked at your chart wheel. You understand the signs around the outside. Then there are numbers from 1 to 12 in the middle, and nobody told you what those are.',
        'Those are the houses. A simple way to hold the whole chart in your head is three questions.',
        { cards: [['Planets: what', 'The part of you that is acting. Venus is affection, Mars is drive, the Moon is need.'], ['Signs: how', 'The style it acts in. Venus in Leo shows affection loudly. Venus in Virgo shows it by helping.'], ['Houses: where', 'The area of life it shows up in. Venus in the 10th house points at work and reputation.']] },
        'So "Venus in Leo in the 10th house" is read as: affection, shown warmly and proudly, in the area of career and public life. The house is the last piece of the sentence.',
      ] },
      { h: 'Why houses need a birth time and place', blocks: [
        'Signs come from where the planets were in the sky. Houses come from where you were on the Earth.',
        'The 1st house begins at your rising sign, which is the sign that was coming up over the eastern horizon when you were born. That point moves all the way round the zodiac once a day, so it depends on the minute and the place.',
        'This is why two people born on the same day can have the same signs and completely different houses. It is also why a chart with no birth time has no houses at all. See [what your chart can still tell you without a birth time](post:6).',
      ] },
      { h: 'The 12 astrology houses explained, one by one', blocks: [
        'These are the standard meanings in Western astrology. Each house also has an opposite, six houses away, and the two are read as a pair.',
        { asset: 'houseWheel' },
        { table: { caption: 'The twelve houses, their area of life and the house opposite.', head: ['House', 'Area of life', 'Keyword', 'Opposite'], rows: [
          ['1st', 'You: how you come across, your body, your start in life', 'Self', '7th'],
          ['2nd', 'Money, possessions and what you value', 'Resources', '8th'],
          ['3rd', 'Talking, learning, siblings and short trips', 'Communication', '9th'],
          ['4th', 'Home, family and where you come from', 'Roots', '10th'],
          ['5th', 'Romance, play, creativity and children', 'Joy', '11th'],
          ['6th', 'Daily work, routines and health', 'Habits', '12th'],
          ['7th', 'Partnership and marriage', 'Partner', '1st'],
          ['8th', 'Shared money, trust and deep change', 'Merging', '2nd'],
          ['9th', 'Travel, study and what you believe', 'Meaning', '3rd'],
          ['10th', 'Career and public standing', 'Calling', '4th'],
          ['11th', 'Friends, groups and hopes', 'Community', '5th'],
          ['12th', 'Rest, solitude and what you keep to yourself', 'Retreat', '6th'],
        ] } },
        'The pairs make sense once you see them. The 1st is you and the 7th is the other person. The 4th is private life and the 10th is public life. The 2nd is your own money and the 8th is money you share.',
      ] },
      { h: 'The relationship houses: 5th, 7th and 8th', blocks: [
        "Any house can matter in a relationship. Money habits sit in the 2nd, home life in the 4th and daily routines in the 6th, and couples argue about all three. But when astrologers are asked about love itself, they go to the same three places first.",
        'If you are reading your chart for love, three houses get most of the attention.',
        { list: [
          '**The 5th house** is romance in the dating sense: fun, flirting, the early part where everything is light.',
          '**The 7th house** is partnership: commitment, marriage, and the kind of person you tend to pair up with.',
          '**The 8th house** is what happens after you merge lives: trust, intimacy, shared money and the things you only tell one person.',
        ] },
        'A planet in one of these houses is read as colouring that part of your love life. Mars in the 7th is read as a pull towards direct, energetic partners, and some sparks with them. None of this decides anything. It describes a tendency.',
      ] },
      { h: 'Empty houses are not empty lives', blocks: [
        'There are ten planets and twelve houses, and planets often bunch together. So every chart has empty houses. Most have several.',
        'An empty 7th house does not mean no marriage. An empty 2nd does not mean no money. It only means no planet happened to be in that slice of sky. Astrologers then read the house by the sign on its edge and by where that sign\'s ruling planet sits. The area of life is still there. It just has no planet shouting about it.',
        "It also helps to remember that the planets keep moving. A house that was empty when you were born still gets visited: the Moon passes through every house each month, and the Sun through each one every year. That movement is what a daily horoscope follows.",
      ] },
      { h: 'House systems in one paragraph', blocks: [
        'There is more than one way to cut the sky into twelve, and the methods are called house systems. They agree on where the 1st house begins and differ on where the others fall. vibesettinz uses Placidus for Western charts, which is the most widely used system in Western astrology, and whole-sign houses for Vedic charts, where each house is exactly one sign. If another site shows a planet in a different house, a different house system is usually the reason.',
      ] },
      { h: 'Tap through your own houses', blocks: [
        'The easiest way to learn houses is on your own chart. [Draw your chart](/#draw) with your birth time and place, then tap any house on the wheel to see what it stands for and which planets sit in it.',
        'For the rest of the chart, see [what a birth chart shows](/birth-chart). If the signs are still new to you, start with [your big three](post:1), and for the houses that matter in marriage traditions see [the 5th and 7th house](post:16).',
      ] },
    ],
    faq: [
      ['What does an empty house mean?', 'It means no planet was in that part of the sky when you were born. It does not mean that area of life is missing or weak. Every chart has empty houses. Astrologers read an empty house through the sign on its edge and the planet that rules that sign.'],
      ['Which house is for marriage?', 'The 7th house is the house of partnership and marriage in both Western and Vedic astrology. The 5th house is read for romance and dating, and the 8th for intimacy and shared life. Astrologers look at all three, along with Venus, and none of them decides anything alone.'],
      ['Why do my houses change with my birth time?', 'Because the houses are counted from your rising sign, and the rising sign changes about every two hours as the Earth turns. A different time gives a different rising sign, so every house moves. The signs your planets are in stay the same. Only the frame around them shifts.'],
      ['Are the houses the same in Vedic astrology?', 'The twelve areas of life are very close, and the 7th house is marriage in both. The method differs. Vedic astrology mostly uses whole-sign houses, where each house is one full sign counted from the rising sign, and it uses the sidereal zodiac, so planets can land in different houses.'],
    ],
  },

  // ------------------------------------------------------------------ 8
  'venus-and-mars-signs': {
    titleTag: 'Venus and Mars Signs: How You Love, What You Chase',
    meta: 'Your Venus sign shows how you give and receive affection. Your Mars sign shows what drives you. Find both and see what they mean for dating.',
    motif: 'biwheel',
    answer: 'The short venus sign meaning is this: Venus shows how you give and receive affection, and what you find attractive. Your Mars sign shows how you go after what you want, and how you argue. Together they are the two parts of a birth chart that say most about dating, and they are often different from your Sun sign.',
    cta: 'Find my Venus and Mars',
    sections: [
      { h: 'Venus and Mars, one line each', blocks: [
        'You know your big three. You are ready for the parts of the chart that people actually argue about on dates.',
        { cards: [['Venus: how you love', 'What you like, how you show affection, and what makes you feel wanted.'], ['Mars: what you chase', 'How you go after things, what gets you fired up, and how you fight.']] },
        'Astrology reads them as a pair. Venus is the pull and Mars is the push. Everyone has both, whatever their gender, and knowing the sign of each tells you a lot about how someone behaves when they like you.',
      ] },
      { h: 'How to find yours, and why Venus is always close to your Sun sign', blocks: [
        'You need your date of birth. A time helps but is not needed for these two, because Venus and Mars take weeks to cross a sign.',
        'There is one useful shortcut. Seen from Earth, Venus never strays far from the Sun. We checked every day from 2020 to 2029 with our engine, and the widest gap was 47 degrees. A sign is 30 degrees wide, so your Venus is in your Sun sign or within two signs either side of it. A Leo Sun can have Venus in Gemini, Cancer, Leo, Virgo or Libra, and nowhere else.',
        'Mars has no such limit. It can be in any sign at all, which is why two people with the same Sun and Venus can chase things in completely different ways.',
      ] },
      { h: 'Venus sign meaning: Venus in each of the 12 signs', blocks: [
        'These are the traditional readings, two lines each. Take the one for your Venus sign, not your Sun sign.',
        { table: { caption: 'Venus in each sign.', head: ['Venus in', 'How you show affection', 'What you value in a partner'], rows: [
          ['Aries', 'Directly and fast. You say it and you make the first move.', 'Courage, honesty and someone who keeps up.'],
          ['Taurus', 'Through touch, food and steady presence.', 'Loyalty, calm and a person you can relax beside.'],
          ['Gemini', 'With words: messages, jokes and long conversations.', 'A quick mind and someone who never bores you.'],
          ['Cancer', 'By looking after people and remembering small things.', 'Emotional safety and a sense of home.'],
          ['Leo', 'Generously and openly, with big gestures.', 'Warmth, loyalty and being made to feel special.'],
          ['Virgo', 'By helping, fixing and noticing what you need.', 'Reliability, effort and thoughtfulness.'],
          ['Libra', 'With charm, attention and time spent together.', 'Fairness, good manners and a real partnership.'],
          ['Scorpio', 'Intensely and privately, all or nothing.', 'Depth, trust and complete honesty.'],
          ['Sagittarius', 'With fun, frankness and shared adventures.', 'Freedom, humour and a wide view of life.'],
          ['Capricorn', 'Slowly and seriously, through commitment.', 'Maturity, ambition and someone who shows up.'],
          ['Aquarius', 'As a friend first, with space built in.', 'Independence, ideas and being accepted as you are.'],
          ['Pisces', 'Gently and romantically, with a lot of feeling.', 'Kindness, imagination and tenderness.'],
        ] } },
      ] },
      { h: 'Mars in each of the 12 signs', blocks: [
        { table: { caption: 'Mars in each sign.', head: ['Mars in', 'How you pursue', 'How you argue'], rows: [
          ['Aries', 'Head on. You see it and you go.', 'Loudly and briefly, then it is over.'],
          ['Taurus', 'Slowly and without giving up.', 'You dig in and will not be moved.'],
          ['Gemini', 'By talking your way in.', 'With words and wit, and you want the last one.'],
          ['Cancer', 'Sideways, and only once it feels safe.', 'You go quiet or get defensive.'],
          ['Leo', 'Boldly, with some drama.', 'From pride. You want to be respected.'],
          ['Virgo', 'Carefully, with a plan.', 'By pointing out exactly what went wrong.'],
          ['Libra', 'With charm, and after weighing it up.', 'You avoid the fight, then debate it fairly.'],
          ['Scorpio', 'With complete focus.', 'Coolly, and you remember everything.'],
          ['Sagittarius', 'On impulse, for the adventure.', 'Bluntly, and you move on fast.'],
          ['Capricorn', 'Patiently, towards a long goal.', 'In control, with the facts lined up.'],
          ['Aquarius', 'In your own unusual way.', 'By stepping back and arguing the principle.'],
          ['Pisces', 'By going with the flow.', 'You withdraw, or give in to keep the peace.'],
        ] } },
        'Read your Mars row next to a partner\'s. If one of you argues loudly and briefly and the other goes quiet and remembers everything, that single difference explains a lot of evenings.',
      ] },
      { h: 'Venus and Mars between two people', blocks: [
        'When two charts are compared, astrologers look first at one person\'s Venus against the other\'s Mars. A close link between them is read as attraction: what one offers is what the other goes after.',
        'It also matters whether your two Venus signs get on, because that is whether you enjoy the same things, and whether your two Mars signs can disagree without wearing each other out.',
        'On vibesettinz, Venus with Mars is the second biggest part of the Western Vibe score, worth 24 of the 100 points. Venus with Venus adds 8 and Mars with Mars adds 6. The full method is on [how the vibe score works](/vibe-score), and [synastry](post:4) explains comparing two charts in general.',
      ] },
      { h: 'Find your Venus and Mars', blocks: [
        "One note before you look. If you read your chart in the Vedic view, your Venus and Mars may each sit one sign earlier, because the two traditions measure the zodiac differently. The tables above are written for Western signs.",
        '[Draw your chart](/#draw) on the home page with your date and place of birth. Your Venus and Mars signs are on the chart with the other planets, and you can tap either one to read what it stands for.',
        'Then look at the bigger picture in [what a birth chart shows](/birth-chart), or go back to basics with [Sun, Moon and rising](post:1). Sun signs alone are covered in [zodiac compatibility](post:7).',
      ] },
    ],
    faq: [
      ['How do I find my Venus sign?', 'You need your date of birth, and ideally the year and place too. Draw your birth chart and look for Venus among the planets: the sign it sits in is your Venus sign. On vibesettinz the chart is free to draw and your Venus sign is shown with the others.'],
      ['Can my Venus sign differ from my Sun sign?', 'Yes, and it often does. Venus is never more than about 47 degrees from the Sun, so it is always in your Sun sign or within two signs either side of it. That still leaves five possible signs, so many people have a Venus sign that is not their Sun sign.'],
      ['What do Venus and Mars mean in compatibility?', 'Venus is read as what you offer and enjoy in love, and Mars as what you pursue. Astrologers compare one person\'s Venus with the other\'s Mars for attraction, and the two Venus signs for shared tastes. On vibesettinz these pairings make up 38 of the 100 points in the Western Vibe score.'],
      ['Do Venus and Mars signs change in Vedic astrology?', 'Often, yes. Vedic astrology measures the zodiac against the stars, about 24 degrees away from the Western one, so most placements sit one sign earlier. The planets have not moved. Use your Vedic signs for Vedic readings and your Western signs for Western ones, and do not mix them.'],
    ],
  },

  // ------------------------------------------------------------------ 9
  'how-many-gunas-should-match': {
    titleTag: 'How Many Gunas Should Match for Marriage?',
    meta: 'Traditionally 18 of 36 gunas is the minimum for marriage. See what each score band means, why a low score is not a no, and how to read yours.',
    motif: 'bars',
    answer: 'If you are asking how many gunas should match for marriage, the traditional answer is 18 out of 36. That is half the points, and most families treat it as the minimum. It is a convention and not a law. Where the points were lost matters as much as the total, and no number can decide a shaadi for you.',
    cta: 'See our guna score',
    sections: [
      { h: 'The short answer: how many gunas should match', blocks: [
        'The kundli match is done and you have the number. Maybe it is 26 and everyone at home is relaxed. Maybe it is 16 and there is a silence at the dinner table. Either way, the question is the same: is this enough?',
        'By tradition, 18 of 36 is the pass mark. Below that, many families hesitate. At 18 and above, most go ahead to the next step. But the pass mark is simply half, and nobody can point to an old text that explains why 17 and 18 should be worlds apart.',
        'So start with the band, and then look at what is underneath. If you have not seen how the 36 is built, read [what the 36 gunas measure](post:2) first.',
        "It is the question pandits hear more than any other, and the honest reply has two parts.",
      ] },
      { h: 'The score bands and what families usually do in each', blocks: [
        { asset: 'bandScale' },
        { table: { caption: 'How families commonly treat each band. Customs differ by region and by household.', head: ['Score', 'How it is read', 'What usually happens next'], rows: [
          ['Below 18', 'Under the traditional minimum', 'Families ask which kootas lost points and whether a dosha is cancelled. Some stop here. Many do not.'],
          ['18 to 24', 'Acceptable', 'The match usually goes ahead, with a look at Manglik status and any dosha.'],
          ['25 to 32', 'Very good', 'Treated as a comfortable match.'],
          ['33 to 36', 'Excellent', 'Rare, and welcomed. It is still only one input.'],
        ] } },
        'These are descriptions of what people do, not instructions. A family that takes kundli seriously and a family that treats it as a formality will read the same number very differently.',
      ] },
      { h: 'Where the points were lost matters', blocks: [
        'Two couples can both score 19 and have nothing else in common. The total hides where the points went.',
        'The big ones are **Nadi (8 points)** and **Bhakoot (7 points)**. Together they hold 15 of the 36. Both are all or nothing, so losing one drops a score sharply. Here is an invented couple who score 19.',
        { asset: 'couple19' },
        'They earned everything on Gana and Bhakoot, and lost all 8 on Nadi and nearly all of Graha Maitri. Without the Nadi row they would be at 27. So this is not a "low" match across the board. It is a good match with one specific flag, and that flag has its own rules. See [Nadi and Bhakoot dosha, explained calmly](post:13).',
      ] },
      { h: 'A low score and a real couple: what to look at next', blocks: [
        'If the number is low and the two people want to go ahead, here is a calmer order to look at things in.',
        { card: { title: 'Before anyone panics', items: [
          ['Which kootas lost points?', 'One big row, or a little from everywhere? They are different situations.'],
          ['Is there a dosha, and is it cancelled?', 'Nadi, Bhakoot and Gana doshas each have traditional exceptions. A cancelled dosha is a different conversation.'],
          ['What is the Manglik status?', 'It is checked apart from the 36. Two Manglik people, or two who are not, are treated as balanced.'],
          ['Is the birth time right?', 'A wrong time can move the Moon to another birth star and change the score.'],
          ['What about the two people?', 'Values, plans, how they talk and how they disagree. None of it is in the kundli.'],
        ] } },
        'The first four are things a chart can answer. The fifth is the one that decides how a marriage actually feels, and only the couple can answer it.',
      ] },
      { h: 'High-score myths', blocks: [
        "The opposite worry deserves a word too.",
        'A high score gets treated as a guarantee. It is not one.',
        'The 36 points come from the two Moons alone. A score of 34 says those two Moons sit together very well by this method. It says nothing about the rest of each chart, and nothing about patience, money habits or in-laws. A 36 out of 36 is unusual, and some families are even wary of it, on the idea that two people who are too alike have nothing to balance. That is folklore too.',
        'Read a high score as a pleasant sign. Then have the same honest conversations you would have had anyway.',
      ] },
      { h: 'Love marriage and a low score: how to talk about it at home', blocks: [
        'This is the hard one. You have chosen each other, the families ran the kundlis, and the number came back low.',
        { list: [
          '**Bring the rows, not only the total.** "We lost Nadi, and it is cancelled under the usual rule" is a far better opening than "we got 16".',
          '**Ask which tradition the family follows.** Pandits differ on exceptions. Knowing the rule being used turns an argument into a question.',
          '**Offer the things a kundli cannot show.** How long you have known each other, how you handle disagreements, what you both want. Elders are usually worried about your happiness, not the arithmetic.',
          '**Do not ask the chart to win the argument for you.** It cannot prove you will be happy either. It is one voice in the room.',
        ] },
        'vibesettinz will never tell you that you should or should not marry someone. It shows the score, the rows and the doshas with their exceptions, and the decision stays with you. The full method is on the [kundli matching page](/kundli-matching), and Manglik has its own post: [Manglik dosha](post:5).',
      ] },
    ],
    faq: [
      ['Is 17 gunas okay for marriage?', 'Seventeen is one point under the traditional minimum of 18. Many couples with 17 marry, and families differ on how strictly they hold the line. Look at which kootas lost the points and whether any dosha is cancelled. A single point either way is not a meaningful difference between two matches.'],
      ['Is 36 out of 36 good or bad?', 'By the method it is the best possible score: every one of the eight tests gave full points. Some families hold a folk belief that a perfect score means two people are too alike. Neither view is a rule. A 36 describes two Moons that fit well, and nothing more than that.'],
      ['Can we marry with a low guna score?', 'Yes. No score can forbid a marriage, and many couples with low scores marry. Tradition itself gives exceptions for the main doshas. Look at where the points were lost, talk to your families about which rules they follow, and weigh the score beside everything else you know about each other.'],
      ['Do gunas matter in a love marriage?', 'That is up to you and your families. Some couples skip kundli matching, some do it as a formality, and some take it seriously. If you already know each other well, you have information no chart can give. The score can still be a useful, structured way to start a conversation at home.'],
      ['Which matters more: gunas or Manglik?', 'They are separate checks, and traditions weigh them differently. The gunas come from the two Moon positions. Manglik comes from where Mars sits. Many families look at both, and a good guna score does not cancel a Manglik mismatch or the other way round. On vibesettinz they are shown side by side.'],
    ],
  },

  // ------------------------------------------------------------------ 7
  'zodiac-compatibility-beyond-sun-signs': {
    titleTag: 'Zodiac Compatibility: What Sun Signs Miss',
    meta: 'Sun sign compatibility is the start, not the answer. See how the elements pair up, why Moon, Venus and Mars matter more, and test your own match free.',
    motif: 'wheels',
    answer: 'Zodiac compatibility by Sun sign gives you a broad first read: signs of the same element tend to feel easy, and some pairings take more work. But the Sun is one point among many in a birth chart (kundli). The Moon, Venus, Mars and rising signs say more about two people, which is why "incompatible" signs often work out fine.',
    cta: 'Check your vibe with someone',
    sections: [
      { h: 'The short answer', blocks: [
        'You typed two signs into a search box. You are not doing research. You are thinking about one specific person.',
        'Here is the honest version. Sun signs are sorted into four elements, and the elements give a rough idea of how two people start out: similar, complementary or quite different. That is real astrology, and it is also the thinnest slice of it. Roughly one person in twelve shares your Sun sign. A proper comparison uses several points from each chart.',
        { callout: { until: '2027-02-15', title: 'Valentine\'s Day is on Sunday', text: 'If you are about to ask someone, a Vibe check is a low-pressure way to start the conversation. Send the link, and let the score be something to laugh about together.' } },
      ] },
      { h: 'Zodiac compatibility by element: the classic Sun sign pairings', blocks: [
        'The twelve signs fall into four groups of three.',
        { cards: [['Fire', 'Aries, Leo, Sagittarius. Direct, warm, quick to act.'], ['Earth', 'Taurus, Virgo, Capricorn. Practical, steady, patient.'], ['Air', 'Gemini, Libra, Aquarius. Curious, social, led by ideas.'], ['Water', 'Cancer, Scorpio, Pisces. Feeling, private, intuitive.']] },
        'By convention, signs of the same element understand each other fastest. Fire goes well with air, and earth goes well with water: those pairs sit two signs apart or opposite each other. Fire with water and earth with air are the pairs said to take the most adjusting.',
        'The grid below is worked out from a rule and not typed by hand. It uses how far apart two signs sit, which is the same rule our Vibe score uses for each pair of placements.',
        { asset: 'signGrid' },
        'Treat it as convention. It is a starting guess about two Sun signs, not a finding about two people. Twelve of the pairs have their own page in [compatibility by sign](/compatibility).',
        "Find your two signs on the grid, then read on before you draw any conclusion from it.",
      ] },
      { h: 'Why "incompatible" signs often work fine', blocks: [
        "This is the part of zodiac compatibility that the charts and memes leave out, and it is the most useful part.",
        'Everyone knows a couple who "should not work" by their signs and have been happy for years. There are three plain reasons.',
        { list: [
          '**The Sun is one placement.** A Capricorn Sun with a Leo Moon and an Aries Venus is not going to behave like the Capricorn in the meme.',
          '**"Takes work" is not "fails".** Astrology reads signs three apart as friction. Friction is also where people notice each other and grow.',
          '**People are not their charts.** How two people were raised, what they want and how they talk matter more than any placement.',
        ] },
        'So if your grid square says "takes work", do not close the tab. Look at the next four placements.',
      ] },
      { h: 'The four placements that say more', blocks: [
        "If the Sun sign is the headline, these four are the article. Most of them need only a birth date.",
        { table: { caption: 'Four placements that add to the Sun sign.', head: ['Placement', 'What it adds', 'Needs a birth time?'], rows: [
          ['Moon sign', 'What each of you needs to feel settled. Often the strongest sign of day-to-day ease.', 'Usually not'],
          ['Venus sign', 'How you show affection and what you find attractive.', 'No'],
          ['Mars sign', 'How you go after things, and how you argue.', 'No'],
          ['Rising sign', 'How you come across, and how the first meeting feels.', 'Yes'],
        ] } },
        'Two people whose Suns clash can have Moons in the same element, and feel at home with each other from the first week. The other way round happens too: perfect Sun signs, and Mars signs that turn every small disagreement into a long one.',
        'Each of these has its own guide: [Moon sign compatibility](post:14), [Venus and Mars signs](post:8), and [synastry](post:4) for comparing whole charts.',
      ] },
      { h: 'How the Vibe score goes past Sun signs', blocks: [
        "We built the Vibe score for exactly this reason: a Sun sign pairing on its own says too little to be fair to anyone.",
        'On vibesettinz, the Western Vibe score is out of 100 and Sun with Sun is only 10 of those points.',
        'The biggest part is Sun with Moon, worth 30: your Sun against their Moon and your Moon against their Sun. Next is Venus with Mars at 24. Then Moon with Moon at 14, Sun with Sun at 10, Venus with Venus and rising with rising at 8 each, and Mars with Mars at 6.',
        'For each pairing, signs four apart earn the full points, signs two apart earn most of them, and signs three apart earn the least. So two people can have an awkward Sun pairing and still score well, because 90 of the points come from somewhere else. Every number is written out on [how the vibe score works](/vibe-score), and [what a Vibe score is](post:12) tells the story with examples.',
      ] },
      { h: 'Try it with one person', blocks: [
        "A grid can only take you so far, because it knows two Sun signs and nothing else about either of you. The useful step is to compare the actual charts.",
        'You came here with someone in mind. The quick way to find out is a Vibe check: you make a link and send it. They add their birth details, and you both see your score. They do not need an account to see it, and neither of you sees the other\'s birth details.',
        'If you would rather read about your own sign first, each sign has a page with today\'s reading and the week ahead: start from the [daily horoscope](/horoscope).',
        "If the score surprises you, open the rows and look at where the points came from. That is usually a better conversation than the total.",
      ] },
    ],
    faq: [
      ['Which zodiac signs are most compatible?', 'By convention, signs of the same element get on most easily: fire with fire, earth with earth, air with air, water with water. Fire with air and earth with water are also read as good pairings. These are broad traditions about Sun signs, and a real comparison looks at more of each chart.'],
      ['Can incompatible signs have a good relationship?', 'Yes, and many do. The Sun sign is one placement out of several, and two people with clashing Suns can have Moon, Venus or Mars signs that fit well. Astrology reads a difficult pairing as one that takes more adjusting. It does not read it as one that cannot work.'],
      ['Is the Moon sign or the Sun sign more important in love?', 'Many astrologers put the Moon first for relationships, because it is read as what you need to feel safe with someone. Vedic matching is built on the Moon entirely. The Sun still matters. On vibesettinz the largest part of the Western score compares each person\'s Sun with the other\'s Moon.'],
      ['How is a Vibe score different from Sun sign compatibility?', 'Sun sign compatibility compares one placement. A Western Vibe score compares the signs of five: Sun, Moon, Venus, Mars and rising, in seven pairings that add up to 100. Sun with Sun is worth 10 of those points. You see each pairing and its points, not only the total.'],
    ],
  },
};
