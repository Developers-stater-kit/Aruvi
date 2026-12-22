/**
 * Booking configuration and copy, handoff section 6. This is a prototype: it
 * never takes payment, never asks for a card and never sends a booking.
 * All prices, the tax rate and availability are samples.
 */

export const bookingRules = {
  /** U8: sample rate, shown as "Tax, 18% sample". */
  taxRate: 0.18,
  minNights: 1,
  maxNights: 14,
  monthsAhead: 12,
  adults: { min: 1, max: 4, start: 2 },
  children: { min: 0, max: 2, start: 0 },
  rooms: { min: 1, max: 3, start: 1 },
  /** Rooms left is shown when 3 or fewer (6.3). */
  showRoomsLeftAt: 3,
  /** Loading rows appear only if a search takes longer than this (M5j). */
  loadingDelayMs: 300,
  referencePrefix: "ARV-",
};

/**
 * Extras, 6.4. All start off (A8). `months` limits when an item is offered:
 * it is shown when any night of the stay falls in one of those months.
 * `unit` decides the count: "direction" for the car, "person" per guest.
 */
export const extras = [
  {
    id: "airport-car",
    name: "Airport car",
    text: "Kozhikode or Kannur, up to four people, one way.",
    price: 5500,
    unit: "direction",
    image: "overlook",
    months: null,
    experience: null,
  },
  {
    id: "kitchen-afternoon",
    name: "Afternoon in the kitchen",
    text: "Cook two dishes for dinner with the team.",
    price: 1200,
    unit: "person",
    maxPeople: 4,
    image: "meal",
    months: null,
    experience: "kitchen-afternoon",
  },
  {
    id: "lower-pool",
    name: "Walk to the lower pool",
    text: "With a guide, one hour, on your first morning.",
    price: 0,
    unit: "person",
    image: "waterline",
    months: [10, 11, 12, 1, 2, 3, 4, 5],
    experience: "lower-pool",
  },
  {
    id: "coffee-walk",
    name: "Coffee walk with a grower",
    text: "Two hours in the coffee with a grower.",
    price: 0,
    unit: "person",
    image: "path",
    months: [12, 1, 2],
    experience: "coffee-walk",
  },
  {
    id: "pick-pulp-and-dry",
    name: "Pick, pulp and dry",
    text: "Follow the cherry from the branch to the drying yard.",
    price: 1200,
    unit: "person",
    image: "coffee",
    months: [12, 1, 2],
    experience: "pick-pulp-and-dry",
  },
  {
    id: "hill-walk",
    name: "Hill walk at first light",
    text: "Leave in the dark, arrive with the sun, come back for breakfast.",
    price: 1500,
    unit: "person",
    image: "dry",
    months: [10, 11, 12, 1, 2, 3],
    experience: "hill-walk",
  },
];

export const carDirections = [
  { id: "arriving", label: "Arriving" },
  { id: "leaving", label: "Leaving" },
  { id: "both", label: "Both ways" },
];

export const preferences = {
  food: ["Vegetarian", "Vegan", "Jain", "Halal", "Gluten free"],
  foodLabel: "Food",
  stepFree: { label: "Step-free Room 1", hint: "Level access, a wide door and a seat in the shower. One room only.", room: "stream-room" },
  bed: { label: "Bed", options: ["King", "Twin"], room: "grove-room" },
  title: "Preferences",
};

export const bookingCopy = {
  notice: "Design prototype. No booking is made and no payment details are collected.",
  noticeMobile: "Prototype. No booking or payment.",
  concept: "Aruvi House is a fictional portfolio concept. Pictures are concept renders and rates are samples.",
  steps: [
    { id: "dates", label: "Dates and guests" },
    { id: "room", label: "Room" },
    { id: "extras", label: "Extras" },
    { id: "details", label: "Your details" },
  ],
  progressLabel: "Booking steps",
  /** [R] Shown only when JavaScript is off. */
  noScript: "The booking prototype needs JavaScript. You can still read the rooms, seasons and policies, or contact the house.",
  currentStep: "Step {n} of 4: {label}",
  back: "Back",
  dates: {
    title: "When would you like to come?",
    weekdays: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    previousMonth: "Previous month",
    nextMonth: "Next month",
    adults: "Adults",
    adultsHint: "13 and over",
    children: "Children",
    childrenHint: "Up to 12. Under 6 stay free",
    rooms: "Rooms",
    roomsHint: "All rooms of the same type",
    cta: "See rooms for these dates",
    ctaMobile: "See rooms",
    needDates: "Choose the day you arrive and the day you leave.",
    needLeave: "Now choose the day you leave.",
    fullNote: "Crossed-out nights are full.",
    full: "full",
    tooLong: "For stays over 14 nights, please contact us.",
    tooLongLink: { label: "Contact the house", href: "/contact" },
    invalidRange: "Those dates include a full night. Try leaving on or before {date}.",
    sessionLost: "Please choose your dates again.",
  },
  room: {
    title: "Rooms free on your dates",
    terms: "Breakfast included. Free to cancel until 14 days before.",
    rateName: "Flexible, breakfast included",
    roomsLeft: "{n} rooms left",
    roomLeft: "1 room left",
    perNight: "a night",
    forNights: "{total} for {nights}",
    choose: "Choose",
    chosen: "Chosen",
    tooSmall: "Too small for your group",
    tooSmallHint: "The {room} sleeps {sleeps}. Try the Long Room, or add a second room in step 1.",
    soldOut: "Full on these dates",
    nearest: "Nearest free dates: {dates}",
    nothingFree: "No rooms are free on these dates.",
    tryDates: "Try these dates instead",
    loading: "Looking for rooms",
    noLongerFree: "The {room} is no longer free on your new dates. Please choose again.",
    priceFromNight: "{price} a night",
    mixedSeasons: "Price changes with the season. Average {price} a night",
  },
  extras: {
    title: "Anything to add?",
    add: "Add",
    added: "Added",
    each: "each",
    included: "Included",
    oneWay: "one way",
    continue: "Continue",
    noneInSeason: "Some walks run only in their season, so they are not shown for these dates.",
  },
  details: {
    title: "Who is coming?",
    fields: {
      name: { label: "Full name", error: "Please tell us your full name." },
      phone: { label: "Phone or WhatsApp", error: "Please give a phone number of 8 to 15 digits." },
      email: { label: "Email", error: "Please check the email address." },
      arrival: { label: "When do you expect to arrive?", hint: "Around 3 pm" },
      needs: { label: "Food, allergies or access needs", hint: "Vegetarian, no nuts, step-free room", error: "Please keep this under 500 characters." },
    },
    optional: "optional",
    required: "required",
    errorSummary: "Please check {n} field{s} before you confirm.",
    cancelTitle: "Before you confirm.",
    cancelText:
      "Free to cancel until 14 days before arrival. After that we keep the first night. If a weather alert affects travel, you can move your dates free of charge.",
    confirm: "Confirm sample booking",
    memoryNote: "Your details stay in this page’s memory and are removed when the tab closes.",
  },
  summary: {
    title: "Your stay",
    arrive: "Arrive",
    leave: "Leave",
    choose: "Choose",
    chooseDates: "Choose dates",
    chooseRoom: "Choose a room",
    tax: "Tax, 18% sample",
    total: "Total",
    note: "Sample rates in Indian rupees. Breakfast included.",
    /** ReserveMobile board, bottom bar before a room is chosen. */
    roomsFrom: "Rooms from {price}",
    open: "Show the full price",
    close: "Hide the full price",
    priceUpdated: "The price changed because your stay now includes {season} nights.",
    priceChanged: "The price changed with your new choices.",
  },
  confirmation: {
    stayTitle: "Your stay",
    travelTitle: "Before you travel",
    travelText: "A real booking would send the road, weather and driver details three days before.",
    changeTitle: "Need to change something?",
    changeText: "Move your dates until 7 days before, or cancel free until 14 days before.",
    policiesLink: { label: "Read the policies", href: "/policies" },
    reference: "Sample reference",
    total: "Total",
    restart: "Start again",
    prototype: "This is a prototype. Nothing has been booked.",
  },
};
