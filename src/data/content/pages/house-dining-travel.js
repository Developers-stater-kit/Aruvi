/** Dining, The House and Getting Here copy (handoff 2.9 to 2.11 and 13). */

export const dining = {
  hero: {
    title: "One kitchen, one long table",
    text: "Sit with everyone, or ask for a table at the quiet end.",
    image: "dining",
  },
  menu: {
    title: "The menu follows the rain",
    text: "Most of what we cook grows within an hour of the house. When something is finished for the year, it leaves the menu. These are sample dishes from each season.",
    nowLabel: "Now",
  },
  leaf: {
    title: "Lunch on a leaf",
    text: "Start from the left with the pickles, eat with your right hand if you like, and fold the leaf towards you when you are done. Someone will always offer more rice.",
    image: "meal",
    meals: [
      { name: "Breakfast", text: "8.00 to 10.30, included" },
      { name: "Lunch", text: "1.00 to 2.30, sample ₹1,100" },
      { name: "Dinner", text: "7.30 to 9.30, sample ₹1,600" },
    ],
  },
  notes: [
    {
      title: "Tell us once",
      text: "Allergies, vegan, Jain, halal, coeliac. Say it when you book and the kitchen plans for it.",
    },
    { title: "Children eat early", text: "Mild food from 6.30 pm, so parents can have dinner in peace." },
    {
      title: "Not staying?",
      text: "Lunch is open to visitors when the house is not full. Call the day before.",
      link: { label: "Contact the house", href: "/contact" },
    },
  ],
};

export const house = {
  hero: {
    title: "A long roof beside the water",
    text: "Thick walls and a deep roof keep the rooms cool, and let you sit outside in any weather.",
    image: "facade",
  },
  materials: {
    title: "Four materials, all from Kerala",
    image: "wall",
    items: [
      { name: "Laterite", text: "Red stone cut in blocks while soft. It hardens in air and keeps rooms cool." },
      {
        name: "Oxide floor",
        text: "Red pigment rubbed into cement by hand, then polished for days. It looks better every year.",
      },
      { name: "Timber", text: "Posts, rafters and shutters, oiled and not varnished, so they can be repaired." },
      { name: "Clay tile", text: "Curved tiles on a steep roof. In heavy rain the whole house hums." },
    ],
  },
  /** A7 */
  planTitle: "Twelve rooms under one roof",
  host: {
    title: "How we host",
    paragraphs: [
      "You are met by name. Nobody follows you around with a tray. If you need something, the kitchen door is open.",
      "The veranda is the living room. Books, umbrellas and coffee are left out for anyone.",
    ],
    image: "hero",
    notes: [
      {
        title: "The people around us.",
        text: "Wayanad is home to farming families and Adivasi communities. We do not sell village visits or performances. Guides set their own routes, limits and fees.",
      },
      {
        title: "What we have not claimed.",
        text: "This is a concept, so there are no awards, reviews or founding story here. Those would have to be earned by a real house.",
      },
    ],
  },
  links: [
    { label: "See the rooms", href: "/stay" },
    { label: "Check dates", href: "/book" },
  ],
};

/** House plan labels, shared by Stay and The House. */
export const housePlan = {
  description:
    "Plan of the house: Stream Rooms 1 to 6 and Long Rooms 7 and 8 face the stream, Grove Rooms 9 to 12 face the palms. The library, kitchen and welcome sit on the grove side, with the veranda and long table along the stream side.",
  labels: {
    library: "Library",
    kitchen: "Kitchen",
    welcome: "Welcome",
    veranda: "Veranda and long table",
    stream: "The stream",
    groveSide: "Grove side",
    streamSide: "Stream side",
  },
  key: [
    { room: "stream-room", label: "Stream Room", colour: "laterite" },
    { room: "grove-room", label: "Grove Room", colour: "clay" },
    { room: "long-room", label: "Long Room", colour: "forest" },
  ],
};

export const travel = {
  title: "Up nine bends, then follow the water",
  intro:
    "The house is in the hills of Wayanad in north Kerala. The last part of the drive is slow, so arrive before dark if you can.",
  /** A24: "near sea level" removed until checked (U7). */
  climb: {
    description:
      "Side view of the drive from Kozhikode airport, past the foot of the ghat and up nine hairpin bends to Lakkidi viewpoint, then on to the house at about 800 m.",
    stops: [
      { name: "Kozhikode airport", note: null },
      { name: "Foot of the ghat", note: "last fuel and tea" },
      { name: "Lakkidi viewpoint", note: "nine hairpins done" },
      { name: "Aruvi House", note: "about 800 m up" },
    ],
    annotation: ["The Thamarassery ghat road has nine hairpin bends.", "Most of the climb happens here."],
  },
  routes: {
    headings: { from: "From", distance: "Distance", time: "By car", road: "The road" },
    note: "Distances are approximate. Check the route on the day you travel.",
    /** @type {import('@/types/content').Route[]} All estimates (U7). */
    items: [
      { from: "Kozhikode airport", distance: "About 100 km", time: "About 3 hours", road: "Thamarassery ghat. Slow, scenic, busy at weekends", confirmed: false },
      { from: "Kannur airport", distance: "About 100 km", time: "About 3 hours", road: "Quieter road through the hills", confirmed: false },
      { from: "Kozhikode railway station", distance: "About 90 km", time: "About 3 hours", road: "Same ghat road as the airport", confirmed: false },
      { from: "Mysuru", distance: "About 130 km", time: "About 3½ hours", road: "Forest road. Closed to private cars at night", confirmed: false },
      { from: "Bengaluru", distance: "About 270 km", time: "About 6½ hours", road: "Leave early to pass the forest in daylight", confirmed: false },
    ],
  },
  rain: {
    title: "In the rains",
    paragraphs: [
      "From June to September, check the district weather alert before you leave. If it is red or orange, call us first.",
      "We will tell you if the road is open, hold your room, and move your dates free of charge if travel is not advised.",
    ],
    image: "overlook",
    cta: { label: "Call the house", href: "/contact" },
  },
  notes: [
    { title: "We can drive you", text: "Airport car for up to four people. Sample price ₹5,500 each way. Child seats on request." },
    { title: "Driving yourself", text: "Parking is free. The last 2 km is a single lane, fine for any car. Electric car charging at the gate." },
    { title: "Arriving late", text: "Tell us your time. Someone will wait up, and there will be rice and curry kept warm." },
  ],
};
