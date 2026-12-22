/**
 * Homepage copy, handoff 13 "Homepage" with rulings A20, A24 and A25 applied.
 * The "Right now…" line comes from the season records.
 */
export const home = {
  hero: {
    title: "Come for the season you need.",
    text: "A house with twelve rooms beside a stream in Wayanad, Kerala. The season decides how the day goes.",
    textShort: "Twelve rooms beside a stream in Wayanad, Kerala.",
    image: "hero",
    imageMobile: "heroP",
  },
  bookingBar: {
    arrive: "Arrive",
    leave: "Leave",
    guests: "Guests",
    empty: "Add date",
    guestsDefault: "2 adults",
    cta: "Check dates",
  },
  seasonNow: {
    text: "Four times a year this becomes a different place to stay. The water, the menu, the walks and the price all change. Pick the season first, then the dates.",
    link: { label: "See all four seasons", href: "/seasons" },
  },
  architecture: {
    title: "Built low, facing the water.",
    text: "One long building follows the stream. Thick laterite walls keep the rooms cool. A deep tiled roof lets you sit outside in heavy rain and stay dry.",
    textTablet: "Thick laterite walls, a deep tiled roof and one long veranda.",
    textMobile: "Thick laterite walls, a deep tiled roof and one long veranda you can use in any rain.",
    link: { label: "Look inside the house", href: "/house" },
    caption: "Laterite block, oiled timber and red oxide floors, all made by hand in Kerala tradition.",
    image: "facade",
    detailImage: "wall",
  },
  rooms: {
    title: "Twelve rooms, three kinds",
    cta: { label: "Compare the rooms", href: "/stay" },
    note: "Sample rates. Taxes are shown before you confirm.",
    noteMobile: "Lowest season, sample rates before tax.",
    fromLabel: "From",
    perNight: "a night",
  },
  day: {
    title: "A day in dry season",
    image: "path",
    times: [
      { time: "6.30", text: "Black coffee is on the veranda table. Walk up the hill if the sky is clear.", short: "Black coffee on the veranda, then the hill.", mobile: true },
      { time: "9.00", text: "Breakfast until half past ten. Appam, egg roast, fruit from the garden.", mobile: false },
      { time: "11.00", text: "Two hours in the coffee with a grower, or two hours with a book.", short: "Pick coffee with a grower.", mobile: true },
      { time: "1.00", text: "Lunch on a banana leaf. Nobody plans much after this.", short: "Lunch on a banana leaf.", mobile: true },
      { time: "4.00", text: "The kitchen opens. Help cook, or just taste.", mobile: false },
      { time: "7.30", text: "One long table for dinner, or a small one if you prefer.", short: "One long table for dinner.", mobile: true },
    ],
    link: { label: "All experiences", href: "/experiences" },
  },
  dining: {
    title: "Lunch is whatever ripened.",
    text: "Wayanad rice, garden vegetables, pepper from the slope. Vegetarian by default, fish and meat if you ask.",
    textShort: "Wayanad rice, garden vegetables, pepper from the slope.",
    link: { label: "See the seasonal menus", href: "/dining" },
    linkShort: "Seasonal menus",
    image: "meal",
  },
  travel: {
    /** A25 */
    title: "Three hours from the coast, with nine bends at the end.",
    text: "We can send a driver to either airport. Arrive before dark if you can: the last stretch is narrow, and the view is worth it.",
    textShort: "Nine hairpin bends from Kozhikode. We can send a driver.",
    link: { label: "Routes, times and road advice", href: "/getting-here" },
    linkShort: "Routes and road advice",
  },
  invitation: {
    title: "Which season do you need?",
    image: "overlook",
  },
};
