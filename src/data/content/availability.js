/**
 * SAMPLE AVAILABILITY — not real inventory (handoff 6.2 and 8.5).
 *
 * Dates are month-day ("MM-DD") and repeat every year, so the sample keeps
 * working whatever today's date is. The November pattern reproduces the
 * approved prototype: 19 and 20 November and 10 and 11 December are full,
 * and in November 2 Stream, 3 Grove and 1 Long Room are free.
 * The late-December rows exist so the "sold out" and "nothing free" states
 * can be seen and tested.
 */
export const availability = {
  isSample: true,
  label: "Sample availability for the prototype. It is not real inventory.",
  /** Nights when every room is taken. Struck through in the calendar. */
  fullNights: ["11-19", "11-20", "12-10", "12-11"],
  /** Fewer rooms free than the house has. Later rows win where they overlap. */
  limited: [
    { from: "11-01", to: "11-30", rooms: { "stream-room": 2, "grove-room": 3, "long-room": 1 } },
    { from: "12-24", to: "12-26", rooms: { "long-room": 0 } },
    { from: "12-27", to: "12-27", rooms: { "grove-room": 0 } },
    { from: "12-28", to: "12-29", rooms: { "stream-room": 0 } },
  ],
};
