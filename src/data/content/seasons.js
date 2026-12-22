/**
 * Season records, handoff 5.2 and 5.5. One record per season. The dial, the
 * homepage line, price tables, room pages, the menu and booking all read these.
 * Rates are sample nightly prices for two guests with breakfast, before tax.
 * Rulings applied: A6 (no "long baths"), A17 (line by date), A18 (one
 * confirmation line per season), 5.3 (monsoon safety line).
 */

/** @type {import('@/types/content').Season[]} */
export const seasons = [
  {
    slug: "first-rains",
    name: "First rains",
    startMonth: 4,
    endMonth: 5,
    months: "April to May",
    headline: "The rain comes at four o’clock.",
    text: "Mornings are bright and warm. Clouds build after lunch, then the first showers cross the valley and the garden wakes up.",
    streamStatus: "Rising, clear by morning",
    activities: [
      { label: "Fruit walk: mango and jackfruit" },
      { label: "Storm watching from the veranda" },
      { label: "Frog calls after dark, with a guide" },
    ],
    table: "Raw mango curry, jackfruit stir-fry, iced ginger lime",
    pack: "Light cotton, a thin rain layer, sandals that can get wet",
    suggestedDates: "Any weekday in late April",
    links: [
      { label: "An afternoon in the kitchen", href: "/experiences/kitchen-afternoon" },
      { label: "Dining", href: "/dining" },
    ],
    image: "first",
    rates: { "stream-room": 18500, "grove-room": 16500, "long-room": 31000 },
    confirmationLine: "Your room is held. See you when the first rain comes.",
    packReminder: "Pack light cotton and a thin rain layer.",
    nowLine: "Right now the first rains are here. Mornings are bright, and the storms arrive in the afternoon.",
    nowLineShort: "Right now the first rains are here. Bright mornings, storms in the afternoon.",
    compare: {
      weather: "Warm, storms by late afternoon",
      stream: "Rising",
      bestFor: "A short break",
      thinkTwice: "You dislike heat",
    },
    menu: ["Raw mango curry with coconut", "Tender jackfruit stir-fry", "Iced ginger and lime"],
  },
  {
    slug: "monsoon",
    name: "Monsoon",
    startMonth: 6,
    endMonth: 9,
    months: "June to September",
    headline: "Stay in. Let it rain.",
    text: "The stream is loud and brown, and the hills disappear for hours. This is the season for reading, cooking and long afternoons, not for sightseeing.",
    streamStatus: "High and fast. View from the bank only",
    activities: [
      { label: "Cook with the kitchen, 3 to 5 pm", experience: "kitchen-afternoon" },
      { label: "Books and board games by the lamps", experience: "rain-hours" },
      { label: "Short garden walks between showers" },
    ],
    table: "Rice kanji with green gram, pepper rasam, hot banana fritters",
    pack: "Rain shell, quick-dry clothes, leech socks, a small torch",
    suggestedDates: "A stay of three nights or more, with flexible travel",
    links: [
      { label: "Rain hours on the veranda", href: "/experiences/rain-hours" },
      { label: "An afternoon in the kitchen", href: "/experiences/kitchen-afternoon" },
    ],
    safetyNote: {
      text: "Heavy rain can close roads and make slopes unsafe. Check the district weather alert before you travel.",
      href: "/getting-here#rain",
    },
    image: "monsoon",
    rates: { "stream-room": 14500, "grove-room": 12500, "long-room": 26000 },
    confirmationLine: "Your room is held. Check the weather alert before you leave.",
    packReminder: "Pack a rain shell, leech socks and a torch.",
    nowLine: "Right now it is monsoon. The stream is high, the hills come and go, and the kitchen is busy.",
    nowLineShort: "Right now it is monsoon. A high stream, and a busy kitchen.",
    compare: {
      weather: "Rain most days, cool",
      stream: "High and fast",
      bestFor: "Rest, reading, couples",
      thinkTwice: "You want to sightsee",
    },
    menu: ["Rice kanji, green gram, roast papad", "Pepper rasam", "Banana fritters, straight from the pan"],
  },
  {
    slug: "post-monsoon",
    name: "Post-monsoon",
    startMonth: 10,
    endMonth: 11,
    months: "October to November",
    headline: "Everything is green, and the water is clear.",
    text: "The rain lets go. Paths open again, the pools settle, and you can see the hills from bed. The easiest season for a first visit.",
    streamStatus: "Full and clear. Paddling at the lower pool",
    activities: [
      { label: "Stream walk to the lower pool", experience: "lower-pool" },
      { label: "Birdwatching at 6.30 am" },
      { label: "Paddy fields before the harvest" },
    ],
    table: "Banana-leaf lunch, fresh greens thoran, fish in green mango",
    pack: "Walking shoes, swimwear, one warm layer, binoculars",
    suggestedDates: "Mid October to mid November",
    links: [
      { label: "Down to the lower pool", href: "/experiences/lower-pool" },
      { label: "Hill walk at first light", href: "/experiences/hill-walk" },
    ],
    image: "post",
    rates: { "stream-room": 22500, "grove-room": 20500, "long-room": 38000 },
    confirmationLine: "Your room is held. See you when the stream is clear.",
    packReminder: "Pack walking shoes and one warm layer.",
    nowLine: "Right now the rain has let go. The paths are open and the stream runs clear.",
    nowLineShort: "Right now the rain has let go. Open paths, a clear stream.",
    compare: {
      weather: "Mild and clear",
      stream: "Full and clear",
      bestFor: "First visits, walkers",
      thinkTwice: "You need the lowest price",
    },
    menu: ["Banana-leaf lunch with nine sides", "Garden greens thoran", "Fish in green mango"],
  },
  {
    slug: "dry-season",
    name: "Dry season",
    startMonth: 12,
    endMonth: 3,
    months: "December to March",
    headline: "Cold mornings, coffee on the branch.",
    text: "Days are golden and nights need a blanket. Coffee is picked and pepper dries in the yard. The stream drops low enough to hear each stone.",
    streamStatus: "Low and quiet. Stepping stones open",
    activities: [
      { label: "Pick and dry coffee with the growers", experience: "pick-pulp-and-dry" },
      { label: "Hill walk at first light", experience: "hill-walk" },
      { label: "Dinner outside by the fire" },
    ],
    table: "Tapioca with fish curry, smoked pepper chicken or yam, black coffee",
    pack: "A proper jumper, sun hat, walking shoes",
    suggestedDates: "January, for coffee and clear mornings",
    links: [
      { label: "Coffee walk with a grower", href: "/experiences/coffee-walk" },
      { label: "Hill walk at first light", href: "/experiences/hill-walk" },
    ],
    image: "dry",
    rates: { "stream-room": 24000, "grove-room": 22000, "long-room": 40000 },
    confirmationLine: "Your room is held. See you on a cold, clear morning.",
    packReminder: "Pack a proper jumper and walking shoes.",
    nowLine:
      "Right now it is dry season. Mornings are cold, the coffee is ripe and the stream is low enough to cross on stones.",
    nowLineShort: "Right now it is dry season. Cold mornings, ripe coffee, a low stream.",
    compare: {
      weather: "Cold mornings, dry days",
      stream: "Low and quiet",
      bestFor: "Families, coffee lovers",
      thinkTwice: "You want waterfalls",
    },
    menu: ["Tapioca and red fish curry", "Yam roasted in smoked pepper", "Black coffee, jaggery on the side"],
  },
];

/**
 * Ruling A16 and 2.3: in March the coffee harvest is over, although dry season
 * runs to the end of the month.
 */
export const marchOverrides = {
  nowLine: "Right now it is dry season. Mornings are cold and the stream is low enough to cross on stones.",
  nowLineShort: "Right now it is dry season. Cold mornings, a low stream.",
  coffeeNote: "Coffee season ends in February",
};

/** Used when no season can be worked out (5.4). */
export const defaultSeasonSlug = "dry-season";
