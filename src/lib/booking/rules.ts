/**
 * Booking rules, handoff 6.2 to 6.4. Pure functions, so they can be tested and
 * shared by every step.
 */
import { bookingRules, rooms as roomRecords } from "@/data/data-constant";
import type { Room, RoomSlug } from "@/types/content";
import { firstFullNight, isFullNight, roomsFreeForStay } from "@/lib/availability";
import { addDays, addMonths, diffDays, makeDate, nightsOf, parts, type ISODate } from "@/lib/dates";
import { extraList, type ExtraRecord, type ExtraSelection } from "@/lib/pricing";
import type { BookingState, StepId } from "./types";

export const roomList = roomRecords as Room[];

export function roomBySlug(slug: RoomSlug | null): Room | undefined {
  return roomList.find((r) => r.slug === slug);
}

/** Up to 2 adults and 1 child per Stream or Grove room; up to 4 people per Long Room (6.3). */
export function fitsRoom(room: Room, adults: number, children: number, rooms: number): boolean {
  return (
    adults <= room.maxAdults * rooms &&
    children <= room.maxChildren * rooms &&
    adults + children <= room.maxPeople * rooms
  );
}

export type RoomStatus = "free" | "too-small" | "sold-out";

export function roomStatus(room: Room, s: Pick<BookingState, "arrive" | "leave" | "adults" | "children" | "rooms">): RoomStatus {
  if (!s.arrive || !s.leave) return "free";
  if (roomsFreeForStay(room.slug, s.arrive, s.leave) < s.rooms) return "sold-out";
  if (!fitsRoom(room, s.adults, s.children, s.rooms)) return "too-small";
  return "free";
}

/** Extras offered for a stay: always, or when any night falls in their months (6.4). */
export function extrasOffered(arrive: ISODate | null, leave: ISODate | null): ExtraRecord[] {
  if (!arrive || !leave) return extraList.filter((e) => !e.months);
  const months = new Set(nightsOf(arrive, leave).map((d) => parts(d).month));
  return extraList.filter((e) => !e.months || e.months.some((m) => months.has(m)));
}

/** Only extras that are offered for these dates are counted. */
export function activeExtras(s: Pick<BookingState, "arrive" | "leave" | "extras">): ExtraSelection[] {
  const offered = new Set(extrasOffered(s.arrive, s.leave).map((e) => e.id));
  return s.extras.filter((x) => offered.has(x.id));
}

/** Calendar bounds: from today, up to 12 months ahead. */
export function calendarBounds(today: ISODate): { min: ISODate; max: ISODate } {
  const { year, month } = parts(addMonths(today, bookingRules.monthsAhead));
  return { min: today, max: makeDate(year, month, new Date(Date.UTC(year, month, 0)).getUTCDate()) };
}

export type RangeProblem = { kind: "full"; until: ISODate } | { kind: "too-long" } | null;

/** Whether a stay may be chosen. The leaving morning may itself be a full night (A13). */
export function rangeProblem(arrive: ISODate, leave: ISODate): RangeProblem {
  const full = firstFullNight(arrive, leave);
  if (full) return { kind: "full", until: full };
  if (diffDays(arrive, leave) > bookingRules.maxNights) return { kind: "too-long" };
  return null;
}

/** A day can be pressed if it is in range, and, when full, only as a leaving day. */
export function dayEnabled(date: ISODate, s: Pick<BookingState, "arrive" | "leave">, bounds: { min: ISODate; max: ISODate }): boolean {
  if (date < bounds.min || date > bounds.max) return false;
  if (!isFullNight(date)) return true;
  if (!s.arrive || s.leave || date <= s.arrive) return false;
  return firstFullNight(s.arrive, date) === null;
}

export function datesReady(s: Pick<BookingState, "arrive" | "leave">): boolean {
  return Boolean(s.arrive && s.leave && s.leave > s.arrive && !rangeProblem(s.arrive, s.leave));
}

/** The furthest step the visitor may open. Steps cannot be skipped (6.8). */
export function furthestStep(s: BookingState): StepId {
  if (s.reference) return "done";
  if (!datesReady(s)) return "dates";
  const room = roomBySlug(s.room);
  if (!room || roomStatus(room, s) !== "free") return "room";
  return "details";
}

const ORDER: StepId[] = ["dates", "room", "extras", "details", "done"];

export function allowedStep(wanted: StepId, s: BookingState): StepId {
  const limit = ORDER.indexOf(furthestStep(s));
  if (wanted === "done") return s.reference ? "done" : ORDER[Math.min(limit, 3)];
  return ORDER[Math.min(ORDER.indexOf(wanted), limit)];
}

/** "ARV-" and four digits, made in the browser, always labelled as a sample (6.9). */
export function sampleReference(random: () => number = Math.random): string {
  return `${bookingRules.referencePrefix}${String(Math.floor(random() * 10000)).padStart(4, "0")}`;
}

/** First month of a season, at or after the current month, that has a free night. */
export function firstMonthOfSeason(months: number[], today: ISODate): ISODate {
  const { year, month } = parts(today);
  for (let i = 0; i <= bookingRules.monthsAhead; i += 1) {
    const m = ((month - 1 + i) % 12) + 1;
    const y = year + Math.floor((month - 1 + i) / 12);
    if (!months.includes(m)) continue;
    const start = i === 0 ? today : makeDate(y, m, 1);
    for (let d = start; parts(d).month === m; d = addDays(d, 1)) {
      if (!isFullNight(d)) return makeDate(y, m, 1);
    }
  }
  return makeDate(year, month, 1);
}
