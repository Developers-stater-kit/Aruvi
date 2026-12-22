/**
 * Booking state changes (handoff 6 and 8.6). Prices are never kept in state;
 * they are worked out from it. Guest details live only in memory.
 */
import { bookingRules } from "@/data/data-constant";
import type { RoomSlug } from "@/types/content";
import type { ISODate } from "@/lib/dates";
import type { CarDirection, ExtraSelection } from "@/lib/pricing";
import type { GuestValues } from "@/lib/validation";
import { allowedStep, rangeProblem, roomBySlug, roomStatus } from "./rules";
import type { BookingNotice, BookingState, Preferences, StepId, StoredBooking } from "./types";

export const EMPTY_GUEST: GuestValues = { name: "", phone: "", email: "", arrival: "", needs: "" };
export const EMPTY_PREFERENCES: Preferences = { food: [], stepFree: false, bed: null };

export function initialBooking(): BookingState {
  return {
    step: "dates",
    arrive: null,
    leave: null,
    adults: bookingRules.adults.start,
    children: bookingRules.children.start,
    rooms: bookingRules.rooms.start,
    room: null,
    roomFromPage: false,
    extras: [],
    preferences: EMPTY_PREFERENCES,
    guest: EMPTY_GUEST,
    reference: null,
    notice: null,
    seasonHint: null,
  };
}

export type CountKey = "adults" | "children" | "rooms";

export type BookingAction =
  | { type: "init"; state: BookingState }
  | { type: "pick-day"; date: ISODate }
  | { type: "set-dates"; arrive: ISODate; leave: ISODate }
  | { type: "count"; key: CountKey; delta: number }
  | { type: "go"; step: StepId }
  | { type: "choose-room"; room: RoomSlug }
  | { type: "toggle-extra"; id: string }
  | { type: "car-direction"; direction: CarDirection }
  | { type: "preferences"; value: Partial<Preferences> }
  | { type: "guest"; value: Partial<GuestValues> }
  | { type: "confirm"; reference: string }
  | { type: "notice"; notice: BookingNotice }
  | { type: "restart" };

/** First press sets arrival; a later press sets leaving; same or earlier restarts (6.2). */
function pickDay(s: BookingState, date: ISODate): BookingState {
  if (s.arrive && !s.leave && date > s.arrive) {
    const problem = rangeProblem(s.arrive, date);
    // Keep the arrival and say why (6.7).
    if (problem?.kind === "full") return { ...s, notice: { kind: "range-full", until: problem.until } };
    if (problem) return { ...s, notice: { kind: "too-long" } };
    return { ...s, leave: date, notice: null };
  }
  return { ...s, arrive: date, leave: null, notice: null };
}

/** Recheck a chosen room after dates or guests change (6.8). */
function recheckRoom(s: BookingState): BookingState {
  const room = roomBySlug(s.room);
  if (!room || !s.arrive || !s.leave) return s;
  if (roomStatus(room, s) === "free") return s;
  return { ...s, room: null, notice: { kind: "room-no-longer-free", room: room.slug } };
}

export function bookingReducer(s: BookingState, a: BookingAction): BookingState {
  switch (a.type) {
    case "init":
      return a.state;
    case "pick-day":
      return pickDay(s, a.date);
    case "set-dates":
      return { ...s, arrive: a.arrive, leave: a.leave, notice: null };
    case "count": {
      const rule = bookingRules[a.key];
      const value = Math.max(rule.min, Math.min(rule.max, s[a.key] + a.delta));
      return { ...s, [a.key]: value };
    }
    case "go": {
      // Leaving the confirmation means the stay is being changed: the sample reference goes.
      const open = s.step === "done" && a.step !== "done" ? { ...s, reference: null } : s;
      const next = a.step === "room" ? recheckRoom(open) : open;
      const notice = a.step === "room" ? next.notice : a.step === "dates" ? s.notice : null;
      return { ...next, step: allowedStep(a.step, next), notice };
    }
    case "choose-room": {
      const next = { ...s, room: a.room, roomFromPage: false, notice: null };
      // Preferences that belong to another room type are dropped.
      const preferences = {
        ...s.preferences,
        stepFree: a.room === "stream-room" ? s.preferences.stepFree : false,
        bed: a.room === "grove-room" ? s.preferences.bed : null,
      };
      return { ...next, preferences, step: allowedStep("extras", next) };
    }
    case "toggle-extra": {
      const on = s.extras.some((x) => x.id === a.id);
      const extras: ExtraSelection[] = on
        ? s.extras.filter((x) => x.id !== a.id)
        : [...s.extras, a.id === "airport-car" ? { id: a.id, direction: "arriving" } : { id: a.id }];
      return { ...s, extras };
    }
    case "car-direction":
      return { ...s, extras: s.extras.map((x) => (x.id === "airport-car" ? { ...x, direction: a.direction } : x)) };
    case "preferences":
      return { ...s, preferences: { ...s.preferences, ...a.value } };
    case "guest":
      return { ...s, guest: { ...s.guest, ...a.value } };
    case "confirm":
      return { ...s, reference: a.reference, step: "done", notice: null };
    case "notice":
      return { ...s, notice: a.notice };
    case "restart":
      return initialBooking();
  }
}

/** What may be kept in session storage: never the guest's details. */
export function toStored(s: BookingState): StoredBooking {
  return {
    step: s.step,
    arrive: s.arrive,
    leave: s.leave,
    adults: s.adults,
    children: s.children,
    rooms: s.rooms,
    room: s.room,
    roomFromPage: s.roomFromPage,
    extras: s.extras,
    preferences: s.preferences,
    reference: s.reference,
  };
}
