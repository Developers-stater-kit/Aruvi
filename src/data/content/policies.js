/**
 * Policies (approved board, word for word), questions (2.15, approved facts
 * only), privacy and terms (2.16, prototype statements; real text is U5).
 */

export const policiesPage = {
  title: "Before you book",
  intro: "Short answers in plain words. These are sample policies for the concept.",
  /** @type {(import('@/types/content').TitledText & { id?: string })[]} */
  items: [
    {
      title: "Changing your dates",
      text: "Free up to 7 days before arrival, if a room is open. Any time, if a weather alert affects travel.",
    },
    { title: "Cancelling", text: "Full refund until 14 days before arrival. After that we keep the first night." },
    { title: "Arrival and departure", text: "Rooms are ready from 2 pm. Please leave by 11 am. Bags can stay all day." },
    { title: "Children", text: "Any age. Under 6 stay free in your room. The stream is unfenced." },
    {
      id: "access",
      title: "Access",
      text: "Room 1, the dining table and the library are step-free. Paths by the water are not.",
    },
    { title: "Pets", text: "Sorry, no. Leopard cats and civets live nearby and we want to keep both sides safe." },
    {
      title: "Paying",
      text: "In a real site you would pay a deposit by card or UPI. This prototype takes no payment.",
    },
    { title: "Your details", text: "A real site would list here what is collected, why, and how to delete it." },
  ],
  links: [
    { label: "Common questions", href: "/faq" },
    { label: "Check dates", href: "/book" },
    { label: "Ask us anything", href: "/contact" },
  ],
};

export const faqPage = {
  title: "Questions",
  intro: "Short answers from what we know about the house. These are answers for the concept.",
  items: [
    { title: "When should I come for the first time?", text: "October and November. The paths are open and the stream runs clear." },
    {
      title: "Is it safe in the monsoon?",
      text: "Often, but not always. Heavy rain can close roads and make slopes unsafe. Check the district weather alert, and call us if it is red or orange.",
    },
    {
      title: "Can we swim in the stream?",
      text: "You can paddle at the lower pool from October to May, when the guide says it is calm. In the rains, please keep to the bank.",
    },
    { title: "Is the stream fenced?", text: "No. Small children need an adult close by." },
    {
      title: "Is there a step-free room?",
      text: "Yes, Room 1. The dining table and library are step-free too. Paths by the water are not.",
    },
    { title: "Is breakfast included?", text: "Yes, from 8.00 to 10.30." },
    {
      title: "Do you cook vegetarian and vegan food?",
      text: "Yes. The kitchen is vegetarian by default. Tell us about allergies when you book.",
    },
    {
      title: "Can you collect us from the airport?",
      text: "Yes, from Kozhikode or Kannur. The sample price is ₹5,500 each way for up to four people.",
    },
    { title: "Is this a real hotel?", text: "No. Aruvi House is a fictional portfolio concept." },
  ],
  links: [
    { label: "Before you book", href: "/policies" },
    { label: "Ask us anything", href: "/contact" },
  ],
};

export const privacyPage = {
  title: "Privacy",
  intro: "What this prototype does with your information. The real legal text would need a lawyer if the site ever became real.",
  items: [
    { title: "No account", text: "There is no sign-in and no account. Nothing about you is kept on a server." },
    { title: "No tracking", text: "The site uses no analytics, no advertising tags and no tracking cookies." },
    {
      title: "Forms",
      text: "The contact form and the booking form never leave your browser. Nothing is sent, stored or shared.",
    },
    {
      title: "Booking choices",
      text: "Your dates, guests, room and extras are kept in this browser tab so a refresh does not lose them. Your name, phone and email are kept only in the page’s memory and are gone when the tab closes.",
    },
    { title: "Questions", text: "Aruvi House is a fictional concept, so there is no company to contact about your data." },
  ],
};

export const termsPage = {
  title: "Terms",
  intro: "The terms for using this prototype. The real legal text would need a lawyer if the site ever became real.",
  items: [
    {
      title: "A concept, not a hotel",
      text: "Aruvi House is a fictional portfolio concept. It is not a real property and cannot be booked.",
    },
    {
      title: "Pictures",
      text: "Every picture is a computer-made concept image. None of them shows a real building.",
    },
    {
      title: "Prices and availability",
      text: "All rates, taxes, extras and available nights are samples for the prototype.",
    },
    { title: "Bookings", text: "No booking is made and no payment is taken. A sample reference is only an example." },
    {
      title: "Real places",
      text: "Wayanad, Kozhikode, Kannur, Mysuru, Bengaluru, the Thamarassery ghat and Lakkidi are real. Distances and times are estimates. Check them before you travel.",
    },
  ],
};
