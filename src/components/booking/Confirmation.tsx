"use client";

import Link from "next/link";
import { bookingCopy } from "@/data/data-constant";
import { roomBySlug } from "@/lib/booking/rules";
import { formatRange } from "@/lib/dates";
import { formatINR, guestsText } from "@/lib/format";
import { seasonForDate } from "@/lib/season";
import { SteppedEdge } from "@/components/brand/SteppedEdge";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { useBooking } from "./BookingProvider";
import { StepTitle } from "./StepTitle";
import s from "./Confirmation.module.css";

const copy = bookingCopy.confirmation;

const EDGES = {
  desktop: { stroke: 4, shape: { width: 1440, height: 640, t: 60, levels: [[960, 390], [1440, 570]] as const } },
  mobile: { stroke: 3, shape: { width: 390, height: 320, t: 26, levels: [[200, 250], [390, 290]] as const } },
};

/**
 * Confirmation (6.9). The picture and headline follow the arrival season. The
 * reference is a sample and the page says plainly that nothing was booked.
 */
export function Confirmation() {
  const { state, quote, restart } = useBooking();
  const room = roomBySlug(state.room);
  if (!state.arrive || !state.leave || !room) return null;
  const season = seasonForDate(state.arrive);

  return (
    <div className={s.done}>
      <div className={s.media}>
        <Picture id={season.image} sizes="100vw" preload focal={{ desktop: "50% 60%" }} className={s.picture} />
        <SteppedEdge {...EDGES} fill="ivory" line="laterite" />
      </div>
      <div className={s.head}>
        <StepTitle className={s.title}>{season.confirmationLine}</StepTitle>
      </div>
      <div className={s.columns}>
        <section>
          <h2 className={s.h2}>{copy.stayTitle}</h2>
          <p>
            {formatRange(state.arrive, state.leave)}
            <br />
            {room.name}
            {state.rooms > 1 ? ` × ${state.rooms}` : ""}, {guestsText(state.adults, state.children)}
            {quote ? (
              <>
                <br />
                {copy.total} {formatINR(quote.total)}
              </>
            ) : null}
            <br />
            {copy.reference} {state.reference}
          </p>
        </section>
        <section>
          <h2 className={s.h2}>{copy.travelTitle}</h2>
          <p>
            {season.packReminder} {copy.travelText}
          </p>
        </section>
        <section>
          <h2 className={s.h2}>{copy.changeTitle}</h2>
          <p>
            {copy.changeText}{" "}
            <Link href={copy.policiesLink.href} className={s.link}>
              {copy.policiesLink.label}
            </Link>
          </p>
        </section>
      </div>
      <div className={s.actions}>
        <Button onClick={restart}>{copy.restart}</Button>
        <p>{copy.prototype}</p>
      </div>
    </div>
  );
}
