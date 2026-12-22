/**
 * Starting state for /book from the address and this visit's storage (2.2, 6.8).
 * Address values (from "Check dates" links) win over stored ones.
 */
import { bookingRules } from "@/data/data-constant";
import type { RoomSlug } from "@/types/content";
import { isISODate, type ISODate } from "@/lib/dates";
import { extraList } from "@/lib/pricing";
import { isSeasonSlug } from "@/lib/season";
import { initialBooking } from "./reducer";
import { allowedStep, roomList } from "./rules";
import { STEP_ORDER, type BookingState, type StepId, type StoredBooking } from "./types";

function count(value: string | null, rule: { min: number; max: number }): number | undefined {
  if (value === null || !/^\d+$/.test(value)) return undefined;
  return Math.max(rule.min, Math.min(rule.max, Number(value)));
}

function isStep(value: unknown): value is StepId {
  return typeof value === "string" && (STEP_ORDER as string[]).includes(value);
}

function isRoom(value: unknown): value is RoomSlug {
  return roomList.some((r) => r.slug === value);
}

export function bookingFromAddress(
  query: URLSearchParams,
  stored: StoredBooking | null,
  today: ISODate,
): BookingState {
  const base = initialBooking();
  const state: BookingState = stored
    ? { ...base, ...stored, guest: base.guest, notice: null, seasonHint: null }
    : base;

  const arrive = query.get("arrive");
  const leave = query.get("leave");
  if (isISODate(arrive) && arrive >= today) {
    state.arrive = arrive;
    state.leave = isISODate(leave) && leave > arrive ? leave : null;
  }
  state.adults = count(query.get("adults"), bookingRules.adults) ?? state.adults;
  state.children = count(query.get("children"), bookingRules.children) ?? state.children;

  const room = query.get("room");
  if (isRoom(room)) {
    state.room = room;
    state.roomFromPage = true;
  }
  const extra = query.get("extra");
  const record = extra ? extraList.find((e) => e.id === extra || e.experience === extra) : undefined;
  if (record && !state.extras.some((x) => x.id === record.id)) {
    // An item brought from an experience page starts on (6.4).
    state.extras = [...state.extras, record.id === "airport-car" ? { id: record.id, direction: "arriving" } : { id: record.id }];
  }
  const season = query.get("season");
  if (isSeasonSlug(season)) state.seasonHint = season;

  // A stored past date cannot be booked.
  if (state.arrive && state.arrive < today) {
    state.arrive = null;
    state.leave = null;
  }

  const wanted = query.get("step");
  const step: StepId = isStep(wanted) ? wanted : "dates";
  state.step = allowedStep(step, state);
  if (step !== "dates" && state.step === "dates" && !state.arrive) state.notice = { kind: "session-lost" };
  return state;
}
