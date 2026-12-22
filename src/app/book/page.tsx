import type { Metadata } from "next";
import { bookingCopy } from "@/data/data-constant";
import { BookingApp } from "@/components/booking/BookingApp";
import { BookingHeader } from "@/components/booking/BookingHeader";
import { BookingProvider } from "@/components/booking/BookingProvider";
import s from "./book.module.css";

export const metadata: Metadata = {
  title: "Check dates",
  description: bookingCopy.notice,
  alternates: { canonical: "/book" },
  robots: { index: false, follow: true },
};

/**
 * Reservations, handoff 6. One route with five screens; the step is kept in
 * the address. A design prototype: no booking is made, no payment is taken.
 */
export default function BookPage() {
  return (
    <BookingProvider>
      <a href="#main" className="skip-link">
        Skip to the booking
      </a>
      <BookingHeader />
      <main id="main" tabIndex={-1}>
        <noscript>
          <p className={s.noscript}>{bookingCopy.noScript}</p>
        </noscript>
        <BookingApp />
      </main>
    </BookingProvider>
  );
}
