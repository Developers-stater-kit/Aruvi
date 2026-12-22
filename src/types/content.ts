/**
 * Content types for Aruvi House. Records follow handoff 5.5 and 8.5.
 * The data itself lives in src/data (data-constant.js is the entry point).
 */

export type SeasonSlug = "first-rains" | "monsoon" | "post-monsoon" | "dry-season";
export type RoomSlug = "stream-room" | "grove-room" | "long-room";
export type ExperienceSlug =
  | "coffee-walk"
  | "pick-pulp-and-dry"
  | "hill-walk"
  | "lower-pool"
  | "kitchen-afternoon"
  | "rain-hours";

export type ImageId =
  | "hero"
  | "heroP"
  | "facade"
  | "first"
  | "monsoon"
  | "post"
  | "dry"
  | "roomA"
  | "roomA2"
  | "roomB"
  | "roomC"
  | "dining"
  | "meal"
  | "path"
  | "coffee"
  | "overlook"
  | "waterline"
  | "eaves"
  | "wall";

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position values, desktop and mobile (section 9.1). */
  focal: { desktop: string; mobile: string };
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface SeasonActivity {
  label: string;
  /** Only activities with their own page are links (ruling A15). */
  experience?: ExperienceSlug;
}

export interface Season {
  slug: SeasonSlug;
  name: string;
  /** 1 = January. Ranges may not wrap past December except dry season. */
  startMonth: number;
  endMonth: number;
  months: string;
  headline: string;
  text: string;
  streamStatus: string;
  activities: SeasonActivity[];
  table: string;
  pack: string;
  suggestedDates: string;
  links: LinkItem[];
  safetyNote?: { text: string; href: string };
  image: ImageId;
  rates: Record<RoomSlug, number>;
  confirmationLine: string;
  packReminder: string;
  /** Homepage "Right now…" line, desktop and mobile. */
  nowLine: string;
  nowLineShort: string;
  /** Comparison table on /seasons. */
  compare: { weather: string; stream: string; bestFor: string; thinkTwice: string };
  /** Dining menu, three sample dishes. */
  menu: string[];
}

export interface RoomNote {
  title: string;
  text: string;
}

export interface Room {
  slug: RoomSlug;
  name: string;
  count: number;
  countLabel: string;
  roomNumbers: string;
  size: string;
  bedsStay: string;
  bedFact: string;
  bedShort: string;
  sleeps: string;
  sleepsShort: string;
  maxAdults: number;
  maxChildren: number;
  maxPeople: number;
  view: string;
  viewShort: string;
  floor: string;
  summary: string;
  openingLine: string;
  homeLine: string;
  homeTabletLine: string;
  bookingFacts: string;
  features: string[];
  featuresMobile: string[];
  gallery: { image: ImageId; caption: string }[];
  card: ImageId;
  hasFloorPlan: boolean;
  stepFree: string | null;
  notes: RoomNote[];
  notesMobile: string[];
}

export interface ExperienceStep {
  time: string | null;
  text: string;
}

export interface Experience {
  slug: ExperienceSlug;
  name: string;
  /** Months it runs, 1 to 12. */
  months: number[];
  season: string;
  length: string;
  effort: string;
  group: string;
  rowLine: string;
  price: number | null;
  priceLabel: string;
  priceNote: string;
  intro: string;
  stepsHeading: string;
  steps: ExperienceStep[];
  details: { label: string; value: string }[];
  rainPlan: string;
  weatherRule: string | null;
  image: ImageId;
  closingImage: ImageId;
  closingLine: string;
  /** Can be added to a booking in step 3. */
  bookable: boolean;
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  season: string;
  minutes: number;
  image: ImageId;
  inlineImage: ImageId;
  pullLine: string;
  related: LinkItem;
  body: string[] | null;
}

export interface Route {
  from: string;
  distance: string;
  time: string;
  road: string;
  confirmed: boolean;
}

export interface TitledText {
  title: string;
  text: string;
}
