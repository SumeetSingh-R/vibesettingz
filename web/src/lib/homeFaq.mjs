// The home page's questions and answers. They live here, outside the page, so the page that draws
// them and the facts given to search engines (the FAQPage block in app/page.jsx) are the same list.
import { msg } from './msg.js';

const FAQS = [
  [msg('What do I need to get started?'), msg('Your date, time and place of birth. You enter them once in your profile and vibesettinz uses them for everything: your chart, your daily reading and your questions.')],
  [msg('How is the vibe score worked out?'), msg('The vibe score is the traditional 36-point kundli match: eight tests that compare the two Moon positions, plus a Manglik check. You see each test and its score, not only the total. 18 is the traditional pass mark.')],
  [msg('Is it for marriage or for dating?'), msg('You choose. Your profile says whether you are looking for marriage, something long-term, or are still figuring it out, and you can filter other people by the same.')],
  [msg('Can my parents use it for me?'), msg('Yes, if you invite them. You make your profile yourself, then send a parent a link and choose what they can do. You can change that, or remove them, at any time.')],
  [msg('Who can see my profile and photos?'), msg('A Vibe match profile is optional. If you make one, signed-in people see what you put on it, and your photos once a person on our team has checked them. Nobody else sees your date, time or place of birth, or your saved charts.')],
  [msg('What if I don\'t know my birth time?'), msg('Tick "I don\'t know my birth time". Your chart is still drawn from your Moon sign. A few details that depend on the exact time are left out.')],
  [msg('How does "Ask your chart" work?'), msg('The app first works out the facts of your chart. An AI model then writes the answer in plain words from those facts only. Timing is given as ranges of months, never as a date or a promise.')],
  [msg('Why is my Vedic sign different from my Western sign?'), msg('Vedic astrology measures the zodiac against the stars and Western astrology against the seasons. The two are about 24 degrees apart today, so many people have a different sign in each.')],
  [msg('Is it free?'), msg('Yes. vibesettinz is free to use.')],
];

const PARENTS_FAQ = 'Can my parents use it for me?';
const SWITCH_FAQ = [msg('Can I switch between Western and Vedic astrology?'), msg('Yes. The app opens in the system most people use where you are: Vedic in India, Western elsewhere. Switch at any time: your charts, horoscope and vibe score follow your choice.')];

/** The one answer that reads differently for someone who sees Western astrology first. */
export const WESTERN_FAQ = {
  'The vibe score is the traditional 36-point kundli match: eight tests that compare the two Moon positions, plus a Manglik check. You see each test and its score, not only the total. 18 is the traditional pass mark.': msg('The vibe score compares the signs of the Sun, Moon, Venus, Mars and rising sign in your two charts. Signs that sit easily together add the most points; signs at odds add the fewest. You see each pairing, not only the total. The traditional Vedic score out of 36 is one switch away.'),
};

/** The questions in the order the page shows them. Family help is not on the page for Western-first readers. */
export const faqList = (western) => [...FAQS.slice(0, 2), SWITCH_FAQ, ...FAQS.slice(2)].filter(([q]) => !(western && q === PARENTS_FAQ));
/** The same list with the answers as that reader sees them, in English: what the search markup carries. */
export const faqText = (western) => faqList(western).map(([q, a]) => [q, western ? WESTERN_FAQ[a] ?? a : a]);
