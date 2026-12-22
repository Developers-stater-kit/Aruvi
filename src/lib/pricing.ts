/**
 * Price calculation, handoff 6.6. Every night is priced by its own season
 * (ruling A12). Prices are always worked out from the booking state and never
 * stored in it (8.6).
 */
import { bookingRules, extras as extraRecords } from "@/data/data-constant";
import type { RoomSlug, SeasonSlug } from "@/types/content";
import { nightsOf, type ISODate } from "./dates";
import { seasonForDate } from "./season";

export type CarDirection = "arriving" | "leaving" | "both";

export interface ExtraSelection {
  id: string;
  direction?: CarDirection;
}

export interface ExtraRecord {
  id: string;
  name: string;
  text: string;
  price: number;
  unit: "direction" | "person";
  maxPeople?: number;
  image: string;
  months: number[] | null;
  experience: string | null;
}

export interface QuoteInput {
  room: RoomSlug;
  arrive: ISODate;
  leave: ISODate;
  rooms: number;
  adults: number;
  children: number;
  extras: ExtraSelection[];
}

export interface NightPrice {
  date: ISODate;
  season: SeasonSlug;
  rate: number;
}

export interface ExtraLine {
  id: string;
  name: string;
  amount: number;
}

export interface Quote {
  nights: NightPrice[];
  nightCount: number;
  roomTotal: number;
  extraLines: ExtraLine[];
  extrasTotal: number;
  tax: number;
  total: number;
  seasons: SeasonSlug[];
}

export const extraList = extraRecords as ExtraRecord[];

export function extraById(id: string): ExtraRecord | undefined {
  return extraList.find((e) => e.id === id);
}

export function priceNights(room: RoomSlug, arrive: ISODate, leave: ISODate): NightPrice[] {
  return nightsOf(arrive, leave).map((date) => {
    const season = seasonForDate(date);
    return { date, season: season.slug, rate: season.rates[room] };
  });
}

/** Room total = the sum of the nights × number of rooms. */
export function roomTotal(room: RoomSlug, arrive: ISODate, leave: ISODate, rooms = 1): number {
  return priceNights(room, arrive, leave).reduce((sum, n) => sum + n.rate, 0) * rooms;
}

export function directionCount(direction: CarDirection | undefined): number {
  return direction === "both" ? 2 : 1;
}

/** Extras total = car price × directions + each per-person extra × people. U9: everyone is counted. */
export function extraAmount(extra: ExtraRecord, selection: ExtraSelection, people: number): number {
  if (extra.unit === "direction") return extra.price * directionCount(selection.direction);
  const counted = extra.maxPeople ? Math.min(people, extra.maxPeople) : people;
  return extra.price * counted;
}

export function taxOn(amount: number): number {
  return Math.round(amount * bookingRules.taxRate);
}

export function quote(input: QuoteInput): Quote {
  const nights = priceNights(input.room, input.arrive, input.leave);
  const rooms = Math.max(1, input.rooms);
  const rTotal = nights.reduce((sum, n) => sum + n.rate, 0) * rooms;
  const people = input.adults + input.children;
  const extraLines: ExtraLine[] = input.extras.flatMap((sel) => {
    const record = extraById(sel.id);
    return record ? [{ id: record.id, name: record.name, amount: extraAmount(record, sel, people) }] : [];
  });
  const extrasTotal = extraLines.reduce((sum, l) => sum + l.amount, 0);
  const tax = taxOn(rTotal + extrasTotal);
  const seasons = Array.from(new Set(nights.map((n) => n.season)));
  return {
    nights,
    nightCount: nights.length,
    roomTotal: rTotal,
    extraLines,
    extrasTotal,
    tax,
    total: rTotal + extrasTotal + tax,
    seasons,
  };
}
