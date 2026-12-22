"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { home } from "@/data/data-constant";
import { formatShort } from "@/lib/dates";
import { cx, guestsText } from "@/lib/format";
import { readStoredBooking } from "@/lib/booking/storage";
import s from "./BookingBar.module.css";

interface Values {
  arrive: string;
  leave: string;
  guests: string;
}

const { bookingBar } = home;
const EMPTY: Values = { arrive: bookingBar.empty, leave: bookingBar.empty, guests: bookingBar.guestsDefault };

/**
 * Booking bar on the hero and the invitation (3.6): 76 px, clay border.
 * Shows "Add date" until dates are chosen, and opens /book.
 */
export function BookingBar({ className }: { className?: string }) {
  const [values, setValues] = useState<Values>(EMPTY);

  useEffect(() => {
    const stored = readStoredBooking();
    if (!stored?.arrive || !stored.leave) return;
    setValues({
      arrive: formatShort(stored.arrive),
      leave: formatShort(stored.leave),
      guests: guestsText(stored.adults, stored.children),
    });
  }, []);

  const cells: [string, string][] = [
    [bookingBar.arrive, values.arrive],
    [bookingBar.leave, values.leave],
    [bookingBar.guests, values.guests],
  ];

  return (
    <Link href="/book" className={cx(s.bar, className)}>
      {cells.map(([label, value]) => (
        <span key={label} className={s.cell}>
          <span className={s.label}>{label}</span>
          <span className={s.value}>{value}</span>
        </span>
      ))}
      <span className={s.cta}>{bookingBar.cta}</span>
    </Link>
  );
}
