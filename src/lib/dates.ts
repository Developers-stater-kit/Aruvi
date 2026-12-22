/**
 * Plain calendar dates as "YYYY-MM-DD" strings (handoff 8.1). Arithmetic runs
 * in UTC on these values, so time zones can never shift a night.
 */

export type ISODate = string;

const DAY_MS = 86_400_000;
const ISO_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isISODate(value: unknown): value is ISODate {
  if (typeof value !== "string" || !ISO_RE.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

function toUTC(date: ISODate): number {
  return Date.parse(`${date}T00:00:00Z`);
}

function fromUTC(ms: number): ISODate {
  return new Date(ms).toISOString().slice(0, 10);
}

export function makeDate(year: number, month: number, day: number): ISODate {
  return fromUTC(Date.UTC(year, month - 1, day));
}

export function addDays(date: ISODate, days: number): ISODate {
  return fromUTC(toUTC(date) + days * DAY_MS);
}

/** The first day of the month `months` away. */
export function addMonths(date: ISODate, months: number): ISODate {
  const { year, month } = parts(date);
  return makeDate(year, month + months, 1);
}

/** The same day `months` away, kept inside shorter months (31 Jan + 1 → 28 Feb). */
export function shiftMonths(date: ISODate, months: number): ISODate {
  const { year, month, day } = parts(date);
  const first = addMonths(date, months);
  const target = parts(first);
  return makeDate(target.year, target.month, Math.min(day, daysInMonth(target.year, target.month)));
}

/** Whole days from a to b. */
export function diffDays(a: ISODate, b: ISODate): number {
  return Math.round((toUTC(b) - toUTC(a)) / DAY_MS);
}

export function parts(date: ISODate): { year: number; month: number; day: number } {
  const [year, month, day] = date.split("-").map(Number);
  return { year, month, day };
}

export function monthDay(date: ISODate): string {
  return date.slice(5);
}

/** Monday = 0 … Sunday = 6 (the week starts on Monday, 6.2). */
export function weekdayMonday(date: ISODate): number {
  return (new Date(toUTC(date)).getUTCDay() + 6) % 7;
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** Every night of a stay: the arrival date up to, not including, the leaving date. */
export function nightsOf(arrive: ISODate, leave: ISODate): ISODate[] {
  const count = diffDays(arrive, leave);
  return Array.from({ length: Math.max(0, count) }, (_, i) => addDays(arrive, i));
}

/** Today's date in a time zone, by default India (Asia/Kolkata). */
export function todayIn(timeZone = "Asia/Kolkata", now: Date = new Date()): ISODate {
  // QA only: pretend today is another date, e.g. NEXT_PUBLIC_ARUVI_TODAY=2027-06-01 (handoff Q08).
  const override = process.env.NEXT_PUBLIC_ARUVI_TODAY;
  if (override && isISODate(override)) return override;
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  return fmt.format(now);
}

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function monthName(month: number): string {
  return MONTHS[month - 1];
}

/** "Fri 12 Nov" */
export function formatShort(date: ISODate): string {
  const { month, day } = parts(date);
  return `${WEEKDAYS[weekdayMonday(date)]} ${day} ${MONTHS[month - 1].slice(0, 3)}`;
}

/** "12 November" */
export function formatDayMonth(date: ISODate): string {
  const { month, day } = parts(date);
  return `${day} ${MONTHS[month - 1]}`;
}

/** "Friday 12 November 2027", for screen readers. */
export function formatLong(date: ISODate): string {
  const { year, month, day } = parts(date);
  const long = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  return `${long[weekdayMonday(date)]} ${day} ${MONTHS[month - 1]} ${year}`;
}

/** "Fri 12 to Mon 15 Nov" or "Sun 29 Nov to Wed 2 Dec" */
export function formatRange(arrive: ISODate, leave: ISODate): string {
  const a = parts(arrive);
  const l = parts(leave);
  if (a.month === l.month && a.year === l.year) {
    return `${WEEKDAYS[weekdayMonday(arrive)]} ${a.day} to ${formatShort(leave)}`;
  }
  return `${formatShort(arrive)} to ${formatShort(leave)}`;
}
