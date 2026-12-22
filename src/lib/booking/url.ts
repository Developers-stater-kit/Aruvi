/**
 * Booking links, handoff 2.2. "Check dates" carries what the visitor has
 * already chosen: room, season, arrive, leave, adults, children, extra.
 */
export interface BookingLinkParams {
  room?: string;
  season?: string;
  arrive?: string;
  leave?: string;
  adults?: number;
  children?: number;
  extra?: string;
}

export function bookingHref(params: BookingLinkParams = {}): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") query.set(key, String(value));
  }
  const qs = query.toString();
  return qs ? `/book?${qs}` : "/book";
}
