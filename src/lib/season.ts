/**
 * Season rules, handoff 5.4 and 5.5. A date belongs to the season whose month
 * range contains it; dry season wraps from December to March.
 */
import { seasons, marchOverrides, defaultSeasonSlug } from "@/data/data-constant";
import type { RoomSlug, Season, SeasonSlug } from "@/types/content";
import { parts, todayIn, type ISODate } from "./dates";

const typedSeasons = seasons as Season[];

export function allSeasons(): Season[] {
  return typedSeasons;
}

export function isSeasonSlug(value: unknown): value is SeasonSlug {
  return typeof value === "string" && typedSeasons.some((s) => s.slug === value);
}

export function seasonBySlug(slug: SeasonSlug): Season {
  return typedSeasons.find((s) => s.slug === slug) ?? typedSeasons[typedSeasons.length - 1];
}

export function monthInSeason(month: number, season: Season): boolean {
  const { startMonth: a, endMonth: b } = season;
  return a <= b ? month >= a && month <= b : month >= a || month <= b;
}

export function seasonForMonth(month: number): Season {
  return typedSeasons.find((s) => monthInSeason(month, s)) ?? seasonBySlug(defaultSeasonSlug as SeasonSlug);
}

export function seasonForDate(date: ISODate): Season {
  return seasonForMonth(parts(date).month);
}

/** Start season: the parameter if valid, else today's season in Kolkata, else dry season (5.4). */
export function resolveStartSeason(param: unknown, today: ISODate = todayIn()): SeasonSlug {
  if (isSeasonSlug(param)) return param;
  try {
    return seasonForDate(today).slug;
  } catch {
    return defaultSeasonSlug as SeasonSlug;
  }
}

export function seasonIndex(slug: SeasonSlug): number {
  return Math.max(0, typedSeasons.findIndex((s) => s.slug === slug));
}

/** The season after the given one, used for the room panel's "next season" price (2.5). */
export function nextSeason(slug: SeasonSlug): Season {
  const i = seasonIndex(slug);
  return typedSeasons[(i + 1) % typedSeasons.length];
}

export function rateFor(room: RoomSlug, season: Season): number {
  return season.rates[room];
}

/** Lowest sample rate of a room across the year ("lowest season"). */
export function lowestRate(room: RoomSlug): number {
  return Math.min(...typedSeasons.map((s) => s.rates[room]));
}

/** Lowest rate of any room in any season, for the fixed mobile bar. */
export function lowestRateOverall(): number {
  return Math.min(...typedSeasons.flatMap((s) => Object.values(s.rates)));
}

export function isMarch(date: ISODate): boolean {
  return parts(date).month === 3;
}

/** Homepage "Right now…" line, with the March rule (2.3, A16). */
export function seasonNowLine(date: ISODate): { line: string; short: string; season: Season } {
  const season = seasonForDate(date);
  if (season.slug === "dry-season" && isMarch(date)) {
    return { line: marchOverrides.nowLine, short: marchOverrides.nowLineShort, season };
  }
  return { line: season.nowLine, short: season.nowLineShort, season };
}
