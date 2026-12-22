"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { bookingCopy } from "@/data/data-constant";
import { isFullNight } from "@/lib/availability";
import { dayEnabled, firstMonthOfSeason } from "@/lib/booking/rules";
import { addDays, addMonths, daysInMonth, formatLong, makeDate, monthName, parts, shiftMonths, weekdayMonday, type ISODate } from "@/lib/dates";
import { MOBILE_QUERY, useMediaQuery } from "@/lib/hooks";
import { cx } from "@/lib/format";
import { allSeasons, monthInSeason, seasonForMonth } from "@/lib/season";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { useBooking } from "./BookingProvider";
import s from "./Calendar.module.css";

const firstOf = (date: ISODate) => makeDate(parts(date).year, parts(date).month, 1);
const copy = bookingCopy.dates;

/** Where the calendar opens: the arrival month, the dial's season, or this month (2.2). */
function startMonth(arrive: ISODate | null, seasonHint: string | null, today: ISODate): ISODate {
  if (arrive) return firstOf(arrive);
  const season = allSeasons().find((x) => x.slug === seasonHint);
  if (season) {
    const months = Array.from({ length: 12 }, (_, i) => i + 1).filter((m) => monthInSeason(m, season));
    return firstMonthOfSeason(months, today);
  }
  return firstOf(today);
}

/**
 * Step 1 calendar (6.2). Two months side by side, one on phones, weeks start
 * on Monday. Arrow keys move by day and week, Page Up and Page Down by month.
 */
export function Calendar() {
  const { state, dispatch, today, bounds, ready } = useBooking();
  const single = useMediaQuery(MOBILE_QUERY);
  const [view, setView] = useState<ISODate>(() => firstOf(today));
  const [focusDate, setFocusDate] = useState<ISODate>(today);
  const grid = useRef<HTMLDivElement>(null);
  const wantFocus = useRef(false);

  useEffect(() => {
    if (!ready) return;
    const start = startMonth(state.arrive, state.seasonHint, today);
    setView(start);
    setFocusDate(state.arrive ?? (start > today ? start : today));
    // The opening month is decided once, when the booking is ready.
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const shown = single ? 1 : 2;
  const lastView = firstOf(addMonths(firstOf(bounds.max), 1 - shown));
  const months = Array.from({ length: shown }, (_, i) => addMonths(view, i));
  const canBack = view > firstOf(bounds.min);
  const canForward = view < lastView;

  useEffect(() => {
    if (!wantFocus.current) return;
    wantFocus.current = false;
    grid.current?.querySelector<HTMLButtonElement>(`[data-date="${focusDate}"]`)?.focus();
  }, [focusDate, view]);

  const move = (date: ISODate) => {
    if (date < bounds.min || date > bounds.max) return;
    const month = firstOf(date);
    if (month < view) setView(month);
    else if (month > addMonths(view, shown - 1)) setView(firstOf(addMonths(month, 1 - shown)));
    wantFocus.current = true;
    setFocusDate(date);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, () => ISODate> = {
      ArrowLeft: () => addDays(focusDate, -1),
      ArrowRight: () => addDays(focusDate, 1),
      ArrowUp: () => addDays(focusDate, -7),
      ArrowDown: () => addDays(focusDate, 7),
      Home: () => addDays(focusDate, -weekdayMonday(focusDate)),
      End: () => addDays(focusDate, 6 - weekdayMonday(focusDate)),
      PageUp: () => shiftMonths(focusDate, -1),
      PageDown: () => shiftMonths(focusDate, 1),
    };
    const next = steps[e.key];
    if (!next) return;
    e.preventDefault();
    const date = next();
    move(date < bounds.min ? bounds.min : date > bounds.max ? bounds.max : date);
  };

  const shiftView = (delta: number) => {
    const next = addMonths(view, delta);
    setView(next);
    setFocusDate(next < bounds.min ? bounds.min : next);
  };

  const seasonsLine = months
    .map((m) => `${monthName(parts(m).month)} is ${seasonForMonth(parts(m).month).name.toLowerCase()}`)
    .join(", ");

  return (
    <div className={s.calendar}>
      <div className={s.months} ref={grid} onKeyDown={onKey}>
        {months.map((month, i) => {
          const { year, month: m } = parts(month);
          const lead = weekdayMonday(month);
          const titleId = `month-${year}-${m}`;
          return (
            <div key={month} className={s.month}>
              <div className={s.head}>
                {i === 0 ? (
                  <button type="button" className={s.arrow} aria-label={copy.previousMonth} disabled={!canBack} onClick={() => shiftView(-1)}>
                    <ArrowLeft />
                  </button>
                ) : null}
                <h2 id={titleId} className={s.title} aria-live={i === 0 ? "polite" : undefined}>
                  {monthName(m)} {year}
                </h2>
                {i === shown - 1 ? (
                  <button type="button" className={s.arrow} aria-label={copy.nextMonth} disabled={!canForward} onClick={() => shiftView(1)}>
                    <ArrowRight />
                  </button>
                ) : null}
              </div>
              <div className={s.grid} role="group" aria-labelledby={titleId}>
                {copy.weekdays.map((d) => (
                  <span key={d} className={s.weekday} aria-hidden="true">
                    {d}
                  </span>
                ))}
                {Array.from({ length: lead }, (_, k) => (
                  <span key={`blank-${k}`} />
                ))}
                {Array.from({ length: daysInMonth(year, m) }, (_, k) => {
                  const date = makeDate(year, m, k + 1);
                  const full = isFullNight(date);
                  const enabled = dayEnabled(date, state, bounds);
                  const isEnd = date === state.arrive || date === state.leave;
                  const between = Boolean(state.arrive && state.leave && date > state.arrive && date < state.leave);
                  const role = date === state.arrive ? ", arrival" : date === state.leave ? ", leaving" : "";
                  return (
                    <button
                      key={date}
                      type="button"
                      data-date={date}
                      className={cx(s.day, isEnd && s.end, between && s.between, full && s.full)}
                      tabIndex={date === focusDate ? 0 : -1}
                      aria-disabled={!enabled || undefined}
                      aria-pressed={isEnd}
                      aria-label={`${formatLong(date)}${full ? `, ${copy.full}` : ""}${role}`}
                      onClick={() => {
                        setFocusDate(date);
                        if (enabled) dispatch({ type: "pick-day", date });
                      }}
                    >
                      {k + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <p className={s.note}>
        {copy.fullNote} {seasonsLine}.
      </p>
    </div>
  );
}
