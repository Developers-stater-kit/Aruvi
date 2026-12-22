/**
 * Session storage for the booking (handoff 8.6, 10.4). Dates, guests, room and
 * extras may be kept for the visit; guest details never are. If storage is
 * blocked, booking still works until the page is refreshed.
 */
import { isISODate } from "@/lib/dates";
import type { StoredBooking } from "./types";

const KEY = "aruvi-booking";

export function readStoredBooking(): StoredBooking | null {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as StoredBooking;
    if (data.arrive && !isISODate(data.arrive)) return null;
    if (data.leave && !isISODate(data.leave)) return null;
    return data;
  } catch {
    return null;
  }
}

export function writeStoredBooking(data: StoredBooking): void {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(data));
    window.dispatchEvent(new Event("aruvi-booking"));
  } catch {
    /* storage blocked: keep going in memory */
  }
}

export function clearStoredBooking(): void {
  try {
    window.sessionStorage.removeItem(KEY);
    window.dispatchEvent(new Event("aruvi-booking"));
  } catch {
    /* ignore */
  }
}
