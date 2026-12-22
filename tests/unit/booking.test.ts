import { describe, expect, it } from "vitest";
import { bookingFromAddress } from "@/lib/booking/init";
import { bookingReducer, initialBooking } from "@/lib/booking/reducer";
import { allowedStep, dayEnabled, extrasOffered, fitsRoom, rangeProblem, roomBySlug, sampleReference } from "@/lib/booking/rules";
import type { BookingState } from "@/lib/booking/types";

const today = "2027-11-01";
const bounds = { min: today, max: "2028-11-30" };
const withDates = (extra: Partial<BookingState> = {}): BookingState => ({
  ...initialBooking(),
  arrive: "2027-11-12",
  leave: "2027-11-15",
  ...extra,
});

describe("calendar presses, handoff 6.2", () => {
  it("first press sets arrival, a later press sets leaving", () => {
    let s = bookingReducer(initialBooking(), { type: "pick-day", date: "2027-11-12" });
    expect([s.arrive, s.leave]).toEqual(["2027-11-12", null]);
    s = bookingReducer(s, { type: "pick-day", date: "2027-11-15" });
    expect([s.arrive, s.leave]).toEqual(["2027-11-12", "2027-11-15"]);
  });

  it("the same or an earlier date becomes the new arrival", () => {
    let s = bookingReducer(initialBooking(), { type: "pick-day", date: "2027-11-12" });
    s = bookingReducer(s, { type: "pick-day", date: "2027-11-10" });
    expect([s.arrive, s.leave]).toEqual(["2027-11-10", null]);
  });

  it("a range over a full night keeps the arrival and says where to stop", () => {
    let s = bookingReducer(initialBooking(), { type: "pick-day", date: "2027-11-17" });
    s = bookingReducer(s, { type: "pick-day", date: "2027-11-22" });
    expect(s.leave).toBeNull();
    expect(s.notice).toEqual({ kind: "range-full", until: "2027-11-19" });
  });

  it("the leaving morning may be a full night (A13)", () => {
    expect(rangeProblem("2027-11-17", "2027-11-19")).toBeNull();
    expect(dayEnabled("2027-11-19", { arrive: "2027-11-17", leave: null }, bounds)).toBe(true);
    expect(dayEnabled("2027-11-19", { arrive: null, leave: null }, bounds)).toBe(false);
  });

  it("stays over 14 nights are refused", () => {
    expect(rangeProblem("2027-11-21", "2027-12-06")).toEqual({ kind: "too-long" });
  });

  it("past dates are disabled", () => {
    expect(dayEnabled("2027-10-31", { arrive: null, leave: null }, bounds)).toBe(false);
  });
});

describe("occupancy, handoff 6.3", () => {
  const stream = roomBySlug("stream-room")!;
  const long = roomBySlug("long-room")!;
  it("Stream and Grove: up to 2 adults and 1 child per room", () => {
    expect(fitsRoom(stream, 2, 1, 1)).toBe(true);
    expect(fitsRoom(stream, 3, 0, 1)).toBe(false);
    expect(fitsRoom(stream, 2, 2, 1)).toBe(false);
    expect(fitsRoom(stream, 4, 0, 2)).toBe(true);
  });
  it("Long: up to 4 people, any mix", () => {
    expect(fitsRoom(long, 4, 0, 1)).toBe(true);
    expect(fitsRoom(long, 2, 2, 1)).toBe(true);
    expect(fitsRoom(long, 4, 1, 1)).toBe(false);
  });
});

describe("extras, handoff 6.4", () => {
  it("all start off", () => {
    expect(initialBooking().extras).toEqual([]);
  });
  it("seasonal walks are offered only in their months", () => {
    const july = extrasOffered("2027-07-10", "2027-07-12").map((e) => e.id);
    expect(july).toContain("airport-car");
    expect(july).not.toContain("coffee-walk");
    const dec = extrasOffered("2027-12-20", "2027-12-22").map((e) => e.id);
    expect(dec).toContain("coffee-walk");
  });
  it("an item brought from an experience page starts on", () => {
    const s = bookingFromAddress(new URLSearchParams("extra=hill-walk"), null, today);
    expect(s.extras).toEqual([{ id: "hill-walk" }]);
  });
  it("no extra is added when the address has none", () => {
    const s = bookingFromAddress(new URLSearchParams("step=dates"), null, today);
    expect(s.extras).toEqual([]);
  });
});

describe("moving between steps, handoff 6.8", () => {
  it("steps cannot be skipped", () => {
    expect(allowedStep("details", initialBooking())).toBe("dates");
    expect(allowedStep("details", withDates())).toBe("room");
    expect(allowedStep("details", withDates({ room: "stream-room" }))).toBe("details");
    expect(allowedStep("done", withDates({ room: "stream-room" }))).toBe("details");
  });
  it("no room is preselected", () => {
    expect(initialBooking().room).toBeNull();
  });
  it("a lost session returns to step 1 with a message", () => {
    const s = bookingFromAddress(new URLSearchParams("step=extras"), null, today);
    expect(s.step).toBe("dates");
    expect(s.notice).toEqual({ kind: "session-lost" });
  });
  it("changing guests rechecks the chosen room", () => {
    let s = withDates({ room: "stream-room", step: "dates", adults: 2 });
    s = bookingReducer(s, { type: "count", key: "adults", delta: 1 });
    s = bookingReducer(s, { type: "go", step: "room" });
    expect(s.room).toBeNull();
    expect(s.notice).toEqual({ kind: "room-no-longer-free", room: "stream-room" });
  });
  it("leaving the confirmation drops the sample reference", () => {
    let s = withDates({ room: "stream-room", step: "done", reference: "ARV-1234" });
    s = bookingReducer(s, { type: "go", step: "details" });
    expect(s.reference).toBeNull();
    expect(s.step).toBe("details");
  });
});

describe("sample reference, handoff 6.9", () => {
  it("is ARV- and four digits", () => {
    expect(sampleReference(() => 0.0042)).toBe("ARV-0042");
    expect(sampleReference()).toMatch(/^ARV-\d{4}$/);
  });
});
