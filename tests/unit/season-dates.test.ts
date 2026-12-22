import { describe, expect, it } from "vitest";
import { resolveStartSeason, seasonForDate, seasonNowLine, lowestRate } from "@/lib/season";
import { addDays, diffDays, formatRange, formatShort, isISODate, nightsOf, todayIn, weekdayMonday } from "@/lib/dates";
import { firstFullNight, roomsFreeForStay, nearestFreeDates } from "@/lib/availability";

describe("seasons by date (Q08)", () => {
  it.each([
    ["2027-04-01", "first-rains"],
    ["2027-06-01", "monsoon"],
    ["2027-10-01", "post-monsoon"],
    ["2027-12-01", "dry-season"],
    ["2028-03-31", "dry-season"],
    ["2027-09-30", "monsoon"],
  ])("%s is %s", (date, slug) => {
    expect(seasonForDate(date).slug).toBe(slug);
  });

  it("uses the parameter when valid, else today's season (Q17)", () => {
    expect(resolveStartSeason("monsoon", "2027-01-05")).toBe("monsoon");
    expect(resolveStartSeason("summer", "2027-01-05")).toBe("dry-season");
    expect(resolveStartSeason(undefined, "2027-05-05")).toBe("first-rains");
  });

  it("drops the coffee from the dry-season line in March (A16)", () => {
    expect(seasonNowLine("2027-03-10").line).not.toContain("coffee");
    expect(seasonNowLine("2027-01-10").line).toContain("the coffee is ripe");
  });

  it("works out Kolkata's date across midnight UTC", () => {
    // 20:00 UTC on 31 Dec is 01:30 on 1 Jan in Kolkata.
    expect(todayIn("Asia/Kolkata", new Date("2026-12-31T20:00:00Z"))).toBe("2027-01-01");
  });

  it("lowest season prices match the approved boards", () => {
    expect([lowestRate("stream-room"), lowestRate("grove-room"), lowestRate("long-room")]).toEqual([14500, 12500, 26000]);
  });
});

describe("plain dates", () => {
  it("handles month ends and weekdays", () => {
    expect(addDays("2027-11-30", 1)).toBe("2027-12-01");
    expect(diffDays("2027-11-12", "2027-11-15")).toBe(3);
    expect(nightsOf("2027-11-12", "2027-11-15")).toEqual(["2027-11-12", "2027-11-13", "2027-11-14"]);
    expect(weekdayMonday("2027-11-01")).toBe(0);
    expect(formatShort("2027-11-12")).toBe("Fri 12 Nov");
    expect(formatRange("2027-11-12", "2027-11-15")).toBe("Fri 12 to Mon 15 Nov");
    expect(isISODate("2027-02-30")).toBe(false);
  });
});

describe("sample availability", () => {
  it("17 to 21 November crosses a full night (Q27)", () => {
    expect(firstFullNight("2027-11-17", "2027-11-21")).toBe("2027-11-19");
  });

  it("17 to 19 November is accepted, leaving on a full night (Q28, A13)", () => {
    expect(firstFullNight("2027-11-17", "2027-11-19")).toBeNull();
  });

  it("rooms left match the prototype for 12 to 15 November", () => {
    expect(roomsFreeForStay("stream-room", "2027-11-12", "2027-11-15")).toBe(2);
    expect(roomsFreeForStay("grove-room", "2027-11-12", "2027-11-15")).toBe(3);
    expect(roomsFreeForStay("long-room", "2027-11-12", "2027-11-15")).toBe(1);
  });

  it("finds nearby free dates when a room is full", () => {
    expect(roomsFreeForStay("long-room", "2027-12-24", "2027-12-26")).toBe(0);
    const options = nearestFreeDates("long-room", "2027-12-24", "2027-12-26", 1, { min: "2027-01-01", max: "2028-12-31" });
    expect(options.length).toBeGreaterThan(0);
    for (const o of options) expect(roomsFreeForStay("long-room", o.arrive, o.leave)).toBeGreaterThan(0);
  });
});
