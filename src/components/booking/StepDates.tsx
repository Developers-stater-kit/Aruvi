"use client";

import Link from "next/link";
import { bookingCopy } from "@/data/data-constant";
import { formatDayMonth } from "@/lib/dates";
import { fill } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Icons";
import { useBooking } from "./BookingProvider";
import { Calendar } from "./Calendar";
import { GuestSteppers } from "./GuestSteppers";
import { StepTitle } from "./StepTitle";
import { usePrimaryAction } from "./usePrimaryAction";
import s from "./steps.module.css";

const copy = bookingCopy.dates;

/** Step 1, dates and guests (6.2). */
export function StepDates() {
  const { state } = useBooking();
  const primary = usePrimaryAction();
  const notice = state.notice;

  return (
    <div className={s.step}>
      <StepTitle>{copy.title}</StepTitle>
      {notice?.kind === "session-lost" ? <p className={s.notice}>{copy.sessionLost}</p> : null}
      <Calendar />
      <div aria-live="polite">
        {notice?.kind === "range-full" ? (
          <p className={s.problem}>
            <Alert />
            {fill(copy.invalidRange, { date: formatDayMonth(notice.until) })}
          </p>
        ) : null}
        {notice?.kind === "too-long" ? (
          <p className={s.problem}>
            <Alert />
            <span>
              {copy.tooLong}{" "}
              <Link href={copy.tooLongLink.href} className={s.inlineLink}>
                {copy.tooLongLink.label}
              </Link>
            </span>
          </p>
        ) : null}
      </div>
      <GuestSteppers />
      {primary ? (
        <div className={s.actions}>
          <Button className={s.desktopOnly} aria-disabled={primary.disabled || undefined} onClick={primary.run} aria-describedby="dates-why">
            {primary.label}
          </Button>
          <span id="dates-why" className={s.why}>
            {primary.reason}
          </span>
        </div>
      ) : null}
    </div>
  );
}
