/**
 * Site-wide content: brand, navigation, footer, contact details, notices and
 * settings. Phone, WhatsApp and email are unresolved (U3) and stay as
 * bracketed blanks. The site URL is a setting (U14).
 */

export const site = {
  name: "Aruvi House",
  nameMalayalam: "അരുവി",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aruvi-house.example",
  homeTitle: "Aruvi House, a concept house in Wayanad",
  titleTemplate: "%s, Aruvi House",
  description:
    "Aruvi House is a fictional concept: twelve rooms beside a stream in Wayanad, Kerala, where the season decides how the day goes.",
  locale: "en_IN",
  timeZone: "Asia/Kolkata",
  /** U1: owner decides. Safe default is not to index, so nobody mistakes it for a real hotel. */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
};

export const navigation = {
  main: [
    { label: "Stay", href: "/stay" },
    { label: "Seasons", href: "/seasons" },
    { label: "Experiences", href: "/experiences" },
    { label: "Dining", href: "/dining" },
    { label: "The House", href: "/house" },
  ],
  menuSmall: [
    { label: "Getting here", href: "/getting-here" },
    { label: "Contact", href: "/contact" },
    { label: "Journal", href: "/journal" },
    { label: "Policies", href: "/policies" },
  ],
  checkDates: { label: "Check dates", href: "/book" },
  callHouse: { label: "Call the house", href: "/contact" },
  homeLabel: "Aruvi House, home",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  skipLink: "Skip to content",
};

export const footer = {
  columns: [
    {
      title: "Stay",
      links: [
        { label: "Rooms", href: "/stay" },
        { label: "Seasons", href: "/seasons" },
        { label: "Dining", href: "/dining" },
        { label: "Experiences", href: "/experiences" },
      ],
    },
    {
      title: "Visit",
      links: [
        { label: "The House", href: "/house" },
        { label: "Getting here", href: "/getting-here" },
        { label: "Journal", href: "/journal" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Before you book",
      links: [
        { label: "Questions and policies", href: "/policies" },
        { label: "Common questions", href: "/faq" },
        { label: "Access at the house", href: "/policies#access" },
        { label: "Rain and road safety", href: "/getting-here#rain" },
      ],
    },
  ],
  /** Mobile footer, two columns. A19 adds The House. */
  mobileLinks: [
    { label: "Stay", href: "/stay" },
    { label: "Getting here", href: "/getting-here" },
    { label: "Seasons", href: "/seasons" },
    { label: "Journal", href: "/journal" },
    { label: "Experiences", href: "/experiences" },
    { label: "Contact", href: "/contact" },
    { label: "Dining", href: "/dining" },
    { label: "Policies", href: "/policies" },
    { label: "The House", href: "/house" },
    { label: "Questions", href: "/faq" },
  ],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  notice:
    "Aruvi House is a fictional portfolio concept. It is not a real property. Pictures are computer-made concept images and all rates are samples.",
  noticeMobile:
    "Aruvi House is a fictional portfolio concept. Pictures are concept renders and rates are samples.",
};

export const contact = {
  title: "Ask us anything",
  intro: "A person answers, usually within a day. For dates and prices, checking online is faster.",
  rows: [
    { label: "Phone", value: "[Phone number]" },
    { label: "WhatsApp", value: "[WhatsApp number]" },
    { label: "Email", value: "[Email address]" },
    { label: "Desk hours", value: "8 am to 9 pm, every day" },
    { label: "At night", value: "The guard answers the phone" },
  ],
  bookInstead: { label: "Book dates instead", href: "/book" },
  faqLink: { label: "Read the common questions", href: "/faq" },
  form: {
    title: "Write to the house",
    fields: {
      name: { label: "Name", min: 2, max: 80, error: "Please tell us your name." },
      email: { label: "Email", error: "Please check the email address." },
      season: {
        label: "Which season are you thinking of?",
        options: ["Not sure yet", "First rains", "Monsoon", "Post-monsoon", "Dry season"],
      },
      question: {
        label: "Your question",
        min: 10,
        max: 1000,
        error: "Please write a little more, so we can help.",
      },
    },
    submit: "Send",
    note: "Prototype form. Nothing is sent or stored.",
    success: "Thank you. This is a prototype, so nothing was sent.",
    writeAgain: "Write another question",
    errorSummary: "Please check the highlighted fields.",
  },
};

export const notices = {
  heroConcept: "Fictional concept. Images are renders.",
  sampleRate: "Sample rate",
  fixedBarFrom: "a night",
  prototypeNoPayment: "Prototype. No payment is taken.",
};

export const errorPages = {
  notFound: {
    title: "The path ends here.",
    text: "This page does not exist, or it has moved.",
    image: "waterline",
    primary: { label: "Go to the homepage", href: "/" },
    secondary: { label: "See the seasons", href: "/seasons" },
  },
  error: {
    title: "Something went wrong. Please try again.",
    retry: "Try again",
    home: { label: "Go to the homepage", href: "/" },
  },
};
