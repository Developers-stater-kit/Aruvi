import { describe, expect, it } from "vitest";
import { quote } from "@/lib/pricing";
import { formatINR } from "@/lib/format";

/** Test cases from handoff 6.6. Year 2027 matches the prototype calendar. */
const base = { rooms: 1, adults: 2, children: 0, extras: [] };

describe("price calculation, handoff 6.6", () => {
  it("Stream, 12 to 15 Nov, 2 adults, no extras", () => {
    const q = quote({ ...base, room: "stream-room", arrive: "2027-11-12", leave: "2027-11-15" });
    expect([q.roomTotal, q.extrasTotal, q.tax, q.total]).toEqual([67500, 0, 12150, 79650]);
  });

  it("Stream, 12 to 15 Nov, car one way and kitchen", () => {
    const q = quote({
      ...base,
      room: "stream-room",
      arrive: "2027-11-12",
      leave: "2027-11-15",
      extras: [{ id: "airport-car", direction: "arriving" }, { id: "kitchen-afternoon" }],
    });
    expect([q.roomTotal, q.extrasTotal, q.tax, q.total]).toEqual([67500, 7900, 13572, 88972]);
  });

  it("Grove, 12 to 15 Nov, no extras", () => {
    const q = quote({ ...base, room: "grove-room", arrive: "2027-11-12", leave: "2027-11-15" });
    expect([q.roomTotal, q.tax, q.total]).toEqual([61500, 11070, 72570]);
  });

  it("Long, 12 to 15 Nov, 4 adults", () => {
    const q = quote({ ...base, adults: 4, room: "long-room", arrive: "2027-11-12", leave: "2027-11-15" });
    expect([q.roomTotal, q.tax, q.total]).toEqual([114000, 20520, 134520]);
    expect(formatINR(q.roomTotal)).toBe("₹1,14,000");
  });

  it("Stream, 29 Nov to 2 Dec, across two seasons", () => {
    const q = quote({ ...base, room: "stream-room", arrive: "2027-11-29", leave: "2027-12-02" });
    expect([q.roomTotal, q.tax, q.total]).toEqual([69000, 12420, 81420]);
    expect(q.seasons).toEqual(["post-monsoon", "dry-season"]);
  });

  it("Grove, one night in July", () => {
    const q = quote({ ...base, room: "grove-room", arrive: "2027-07-10", leave: "2027-07-11" });
    expect([q.roomTotal, q.tax, q.total]).toEqual([12500, 2250, 14750]);
  });

  it("Stream, two rooms, 12 to 15 Nov, 4 adults", () => {
    const q = quote({ ...base, rooms: 2, adults: 4, room: "stream-room", arrive: "2027-11-12", leave: "2027-11-15" });
    expect([q.roomTotal, q.tax, q.total]).toEqual([135000, 24300, 159300]);
  });

  it("airport car both ways counts two directions", () => {
    const q = quote({
      ...base,
      room: "stream-room",
      arrive: "2027-11-12",
      leave: "2027-11-15",
      extras: [{ id: "airport-car", direction: "both" }],
    });
    expect(q.extrasTotal).toBe(11000);
  });
});
