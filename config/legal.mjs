// The facts the Terms, Privacy Policy and Cookie page are built around. Shared by the web app.
// Anything left as null shows on the pages as "to be added before launch": fill these in, and have the
// pages read by a lawyer, before the site takes real members. The pages are a careful first draft
// written from how the app actually works; they are not legal advice.
export const LEGAL = {
  product: 'vibesettinz',
  // Bump `version` whenever the Terms or the Privacy Policy change in a way people should see again.
  version: '2026-11-30',
  effective: '30 November 2026',
  operator: null,          // legal name of the person or company that runs the service
  address: null,           // postal address of the operator
  email: null,             // where privacy and support requests go
  governingLaw: null,      // for example "the laws of India"
  euRepresentative: null,  // an EU representative is usually needed when a service outside the EU is offered to people in the EU
  sourceUrl: 'https://github.com/SumeetSingh-R/astro-book-app',
};
