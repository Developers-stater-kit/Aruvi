/**
 * Reads the SAMPLE availability file (handoff 6.2 and 6.7). Nothing here is
 * real inventory. Rooms left are taken from the sample data, never invented.
 */
import { availability, rooms as roomRecords } from "@/data/data-constant";
import type { Room, RoomSlug } from "@/types/content";
import { addDays, diffDays, monthDay, nightsOf, type ISODate } from "./dates";

const typedRooms = roomRecords as Room[];

type Limited = { from: string; to: string; rooms: Partial<Record<RoomSlug, number>> };

function inMonthDayRange(md: string, from: string, to: string): boolean {
  return from <= to ? md >= from && md <= to : md >= from || md <= to;
}

export function isFullNight(date: ISODate): boolean {
  return availability.fullNights.includes(monthDay(date));
}

export function roomCount(room: RoomSlug): number {
  return typedRooms.find((r) => r.slug === room)?.count ?? 0;
}

/** Rooms of one type free on one night. */
export function roomsFreeOn(room: RoomSlug, date: ISODate): number {
  if (isFullNight(date)) return 0;
  const md = monthDay(date);
  let free = roomCount(room);
  for (const row of availability.limited as Limited[]) {
    const value = row.rooms[room];
    if (value !== undefined && inMonthDayRange(md, row.from, row.to)) free = value;
  }
  return free;
}

/** Rooms of one type free for every night of a stay. */
export function roomsFreeForStay(room: RoomSlug, arrive: ISODate, leave: ISODate): number {
  const nights = nightsOf(arrive, leave);
  if (nights.length === 0) return roomCount(room);
  return Math.min(...nights.map((d) => roomsFreeOn(room, d)));
}

/** The first full night inside a stay. The leaving morning itself may be full (A13). */
export function firstFullNight(arrive: ISODate, leave: ISODate): ISODate | null {
  return nightsOf(arrive, leave).find(isFullNight) ?? null;
}

export interface DateOption {
  arrive: ISODate;
  leave: ISODate;
}

/**
 * Nearby stays of the same length where enough rooms are free: of one type, or
 * of any type when `room` is null. Searches outward from the asked dates.
 */
export function nearestFreeDates(
  room: RoomSlug | null,
  arrive: ISODate,
  leave: ISODate,
  roomsNeeded: number,
  bounds: { min: ISODate; max: ISODate },
  limit = 3,
): DateOption[] {
  const length = Math.max(1, diffDays(arrive, leave));
  const types: RoomSlug[] = room ? [room] : typedRooms.map((r) => r.slug);
  const found: DateOption[] = [];
  for (let offset = 1; offset <= 45 && found.length < limit; offset += 1) {
    for (const sign of [1, -1]) {
      const a = addDays(arrive, offset * sign);
      const l = addDays(a, length);
      if (a < bounds.min || l > bounds.max) continue;
      if (firstFullNight(a, l)) continue;
      if (types.some((t) => roomsFreeForStay(t, a, l) >= roomsNeeded)) {
        found.push({ arrive: a, leave: l });
        if (found.length >= limit) break;
      }
    }
  }
  return found.sort((x, y) => (x.arrive < y.arrive ? -1 : 1));
}
