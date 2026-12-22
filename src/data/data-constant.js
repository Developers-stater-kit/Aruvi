/**
 * ARUVI HOUSE — CENTRAL CONTENT CONFIGURATION
 *
 * This file is the single entry point for every piece of client-specific
 * content and configuration. Components import from here, never from the
 * modules below directly, and never hold business copy or prices in JSX.
 *
 * The content is split into modules under ./content because one file would
 * pass the 400-line limit. To customise the site for another client, edit the
 * modules listed here; nothing else needs to change.
 *
 *   content/site.js                 brand, navigation, footer, contact, notices
 *   content/images.js               asset manifest: files, sizes, alt text, focal points
 *   content/seasons.js              four season records: copy, rates, menus, lines
 *   content/rooms.js                three room records
 *   content/experiences.js          six experience records and page copy
 *   content/journal.js              articles
 *   content/policies.js             policies, questions, privacy, terms
 *   content/booking.js              booking rules, extras, preferences, copy
 *   content/availability.js        SAMPLE availability
 *   content/pages/home.js           homepage copy
 *   content/pages/stay.js           stay, room page, seasons page, dial labels
 *   content/pages/house-dining-travel.js   dining, the house, getting here
 *
 * Calculations (prices, dates, seasons, availability) live in src/lib.
 */

export { site, navigation, footer, contact, notices, errorPages } from "./content/site.js";
export { images } from "./content/images.js";
export { seasons, marchOverrides, defaultSeasonSlug } from "./content/seasons.js";
export { rooms } from "./content/rooms.js";
export { experiences, experiencesPage } from "./content/experiences.js";
export { articles, journalPage } from "./content/journal.js";
export { policiesPage, faqPage, privacyPage, termsPage } from "./content/policies.js";
export { bookingRules, extras, carDirections, preferences, bookingCopy } from "./content/booking.js";
export { availability } from "./content/availability.js";
export { home } from "./content/pages/home.js";
export { stay, roomPage, seasonsPage, dial } from "./content/pages/stay.js";
export { dining, house, housePlan, travel } from "./content/pages/house-dining-travel.js";
