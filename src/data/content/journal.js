/**
 * Journal, handoff 2.12 and 2.13. Article text does not exist (U4): each page
 * shows the approved title and summary and "This story is not written yet."
 * No author names or dates are shown.
 */

export const journalPage = {
  title: "Journal",
  backLabel: "Journal",
  notWritten: "This story is not written yet.",
  moreTitle: "Two other stories",
  readSuffix: "minute read",
};

/** @type {import('@/types/content').Article[]} */
export const articles = [
  {
    slug: "nothing-in-the-monsoon",
    title: "How to do nothing in the monsoon",
    summary: "Five hours, one chair, and a list of sounds in the order they arrive.",
    season: "Monsoon",
    minutes: 6,
    image: "eaves",
    inlineImage: "monsoon",
    pullLine: "Five hours, one chair, and the sound of the roof.",
    related: { label: "See the monsoon on the Season Dial", href: "/seasons?season=monsoon" },
    body: null,
  },
  {
    slug: "ripe-coffee-cherry",
    title: "What a ripe coffee cherry tastes like",
    summary: "Red, never green, and sweeter than you expect.",
    season: "Dry season",
    minutes: 4,
    image: "coffee",
    inlineImage: "path",
    pullLine: "Red, never green.",
    related: { label: "Coffee walk with a grower", href: "/experiences/coffee-walk" },
    body: null,
  },
  {
    slug: "laterite-walls",
    title: "Why laterite walls stay cool",
    summary: "Red stone cut while soft, which hardens in air and keeps the rooms cool.",
    season: "The House",
    minutes: 5,
    image: "wall",
    inlineImage: "facade",
    pullLine: "It hardens in air and keeps the rooms cool.",
    related: { label: "Look inside the house", href: "/house" },
    body: null,
  },
];
