// Lines that only the phone app shows (the vibesettingz-mobile repository). They are listed here so
// they are translated along with everything else: the app reads its words from this site's catalogue.
// When the app gains a line the website does not have, add it here and to i18n/seed/hi.mjs.
import { msg } from './msg.js';

export const APP_STRINGS = [
  msg('About'), msg('Back'), msg('Close'), msg('Share'), msg('Lower'), msg('Higher'), msg('Day'), msg('Month'), msg('Year'),
  msg('vibesettinz draws your kundli, explains it in plain words, and shows you people whose charts fit yours.'),
  msg('Enter your email address.'), msg('Use a password of at least 8 characters.'), msg('Check your email to confirm your address, then sign in.'),
  msg('Sign-in did not finish. Try again.'), msg('One account for your charts, your daily reading and Vibe match.'), msg('Sign in to see your day and your matches.'),
  msg('I already have an account'), msg('Create an account instead'), msg('By continuing you agree to the Terms and the Privacy Policy.'),
  msg('Enter their name.'), msg('Enter your name.'), msg('Enter the date of birth as day, month and year.'),
];
