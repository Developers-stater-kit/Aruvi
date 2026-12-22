"use client";

import { useId, useState } from "react";
import { bookingCopy } from "@/data/data-constant";
import { roomBySlug, roomList } from "@/lib/booking/rules";
import { formatRange, formatShort } from "@/lib/dates";
import { cx, fill, formatINR, guestsText, nightsText } from "@/lib/format";
import { priceNights } from "@/lib/pricing";
import { seasonForDate } from "@/lib/season";
import { Button } from "@/components/ui/Button";
import { useBooking } from "./BookingProvider";
import type { PriceChange } from "./usePriceChange";
import type { PrimaryAction } from "./usePrimaryAction";
import s from "./Summary.module.css";

const copy = bookingCopy.summary;

/** Arrival, leaving, guests, nights, season, room, extras, tax and total (6.5). */
function SummaryList({ change }: { change?: PriceChange | null }) {
  const { state, quote } = useBooking();
  const room = roomBySlug(state.room);
  const nights = state.arrive && state.leave ? priceNights(roomList[0].slug, state.arrive, state.leave).length : 0;

  return (
    <div className={s.list}>
      <dl className={s.dates}>
        <div>
          <dt>{copy.arrive}</dt>
          <dd>{state.arrive ? formatShort(state.arrive) : copy.chooseDates}</dd>
        </div>
        <div>
          <dt>{copy.leave}</dt>
          <dd>{state.leave ? formatShort(state.leave) : copy.choose}</dd>
        </div>
      </dl>
      <p>
        {guestsText(state.adults, state.children)}
        {nights ? `, ${nightsText(nights)}` : ""}
        {state.rooms > 1 ? `, ${state.rooms} rooms` : ""}
        {state.arrive ? (
          <>
            <br />
            {seasonForDate(state.arrive).name}
          </>
        ) : null}
      </p>
      {quote && room ? (
        <>
          <p className={s.line}>
            <span>
              {room.name}
              {state.rooms > 1 ? ` × ${state.rooms}` : ""}
            </span>
            <span>{formatINR(quote.roomTotal)}</span>
          </p>
          {quote.extraLines.map((line) => (
            <p key={line.id} className={s.line}>
              <span>{line.name}</span>
              <span>{line.amount ? formatINR(line.amount) : bookingCopy.extras.included}</span>
            </p>
          ))}
          <p className={s.line}>
            <span>{copy.tax}</span>
            <span>{formatINR(quote.tax)}</span>
          </p>
          <p className={s.total}>
            <span>{copy.total}</span>
            <span key={change?.key} className={cx(s.amount, change && s.flash)}>
              {formatINR(quote.total)}
            </span>
          </p>
          {change ? <p className={s.change}>{change.message}</p> : null}
        </>
      ) : state.arrive && state.leave ? (
        <p>{copy.chooseRoom}</p>
      ) : null}
      <p className={s.note}>{copy.note}</p>
    </div>
  );
}

/** Desktop: 372 px limestone panel on the right. */
export function SummaryAside({ change }: { change: PriceChange | null }) {
  return (
    <aside className={s.aside} aria-labelledby="summary-title">
      <h2 id="summary-title" className={s.title}>
        {copy.title}
      </h2>
      <SummaryList change={change} />
    </aside>
  );
}

/** The full list behind a button: tablet bar, phone bar and phone step 4 (6.5, 6.10). */
export function SummaryDisclosure({ className, change, children }: { className?: string; change?: PriceChange | null; children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={cx(s.disclosure, className)}>
      <button type="button" className={s.toggle} aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {children ?? <BarText />}
        <span className={s.toggleLabel}>{open ? copy.close : copy.open}</span>
      </button>
      <div id={id} hidden={!open} className={s.panel}>
        <SummaryList change={change} />
      </div>
    </div>
  );
}

/** Dates, nights, guests and price, in one or two short lines. */
function BarText() {
  const { state, quote } = useBooking();
  const guests = guestsText(state.adults, state.children);
  if (!state.arrive || !state.leave) {
    return (
      <span className={s.barText}>
        <strong>{copy.chooseDates}</strong>
        <br />
        {guests}
      </span>
    );
  }
  const { arrive, leave } = state;
  const nights = priceNights(roomList[0].slug, arrive, leave);
  // The lowest first-night rate of any room, as on the ReserveMobile board.
  const from = Math.min(...roomList.map((r) => priceNights(r.slug, arrive, leave)[0]?.rate ?? Infinity));
  return (
    <span className={s.barText}>
      <strong>{formatRange(state.arrive, state.leave)}</strong>
      <br />
      {nightsText(nights.length)}, {guests}.{" "}
      {quote ? `${copy.total} ${formatINR(quote.total)}` : fill(copy.roomsFrom, { price: formatINR(from) })}
    </span>
  );
}

/** Tablet: a bar under the progress line with the total, opening the full list. */
export function SummaryBar({ change }: { change: PriceChange | null }) {
  return <SummaryDisclosure className={s.tabletBar} change={change} />;
}

/** Phone: the limestone bar at the bottom of the screen with the main button (6.5). */
export function MobileBar({ change, primary }: { change: PriceChange | null; primary: PrimaryAction | null }) {
  return (
    <div className={s.mobileBar}>
      <SummaryDisclosure change={change} />
      {primary ? (
        <Button wide className={s.barButton} aria-disabled={primary.disabled || undefined} onClick={primary.run}>
          {primary.labelShort}
        </Button>
      ) : null}
      {primary?.reason ? <p className={s.why}>{primary.reason}</p> : null}
    </div>
  );
}
