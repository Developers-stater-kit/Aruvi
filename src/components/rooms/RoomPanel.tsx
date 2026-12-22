"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { bookingRules, home, roomPage } from "@/data/data-constant";
import type { Room } from "@/types/content";
import { Button } from "@/components/ui/Button";
import { formatShort, todayIn, type ISODate } from "@/lib/dates";
import { fill, formatINR, guestsText, nightsText } from "@/lib/format";
import { quote, type Quote } from "@/lib/pricing";
import { nextSeason, seasonForDate } from "@/lib/season";
import { readStoredBooking } from "@/lib/booking/storage";
import { bookingHref } from "@/lib/booking/url";
import type { StoredBooking } from "@/lib/booking/types";
import s from "./RoomPanel.module.css";

interface Chosen {
  stored: StoredBooking & { arrive: ISODate; leave: ISODate };
  quote: Quote;
}

/**
 * Booking panel on the room page (2.5). No dates: the next season's nightly
 * price and "Choose dates". With dates from this visit: nights, tax and total
 * by the rules in section 6. Opens /book with the room and dates.
 */
export function RoomPanel({ room }: { room: Room }) {
  const [chosen, setChosen] = useState<Chosen | null>(null);
  const { panel } = roomPage;

  useEffect(() => {
    const stored = readStoredBooking();
    if (!stored?.arrive || !stored.leave) return;
    const people = stored.adults + stored.children;
    if (stored.adults > room.maxAdults || stored.children > room.maxChildren || people > room.maxPeople) return;
    const q = quote({
      room: room.slug,
      arrive: stored.arrive,
      leave: stored.leave,
      rooms: 1,
      adults: stored.adults,
      children: stored.children,
      extras: [],
    });
    setChosen({ stored: stored as Chosen["stored"], quote: q });
  }, [room]);

  const season = chosen ? seasonForDate(chosen.stored.arrive) : nextSeason(seasonForDate(todayIn()).slug);
  const nightly = chosen ? chosen.quote.nights[0]?.rate ?? season.rates[room.slug] : season.rates[room.slug];
  const href = chosen
    ? bookingHref({
        room: room.slug,
        arrive: chosen.stored.arrive,
        leave: chosen.stored.leave,
        adults: chosen.stored.adults,
        children: chosen.stored.children,
      })
    : bookingHref({ room: room.slug });

  return (
    <div className={s.panel}>
      <p className={s.price}>
        <span className={s.amount}>{formatINR(nightly)}</span> {panel.perNight}
      </p>
      <p>{fill(panel.rateNote, { season: season.name })}</p>
      <Link href={href} className={s.dates}>
        <span className={s.cell}>
          <span className={s.label}>{home.bookingBar.arrive}</span>
          {chosen ? formatShort(chosen.stored.arrive) : panel.chooseDates}
        </span>
        <span className={s.cell}>
          <span className={s.label}>{home.bookingBar.leave}</span>
          {chosen ? formatShort(chosen.stored.leave) : panel.chooseDates}
        </span>
        <span className={s.guests}>
          <span className={s.label}>{home.bookingBar.guests}</span>
          {chosen ? guestsText(chosen.stored.adults, chosen.stored.children) : home.bookingBar.guestsDefault}
        </span>
      </Link>
      {chosen ? (
        <dl className={s.lines}>
          <div>
            <dt>{nightsText(chosen.quote.nightCount)}</dt>
            <dd>{formatINR(chosen.quote.roomTotal)}</dd>
          </div>
          <div>
            <dt>{fill(panel.tax, { rate: bookingRules.taxRate * 100 })}</dt>
            <dd>{formatINR(chosen.quote.tax)}</dd>
          </div>
          <div className={s.total}>
            <dt>{panel.total}</dt>
            <dd>{formatINR(chosen.quote.total)}</dd>
          </div>
        </dl>
      ) : null}
      <Button href={href} wide>
        {panel.cta}
      </Button>
      <p className={s.note}>{panel.prototype}</p>
    </div>
  );
}
