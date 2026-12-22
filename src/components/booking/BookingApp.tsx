"use client";

import { useEffect, useRef } from "react";
import { bookingCopy } from "@/data/data-constant";
import { useBooking } from "./BookingProvider";
import { Confirmation } from "./Confirmation";
import { StepDates } from "./StepDates";
import { StepDetails } from "./StepDetails";
import { StepExtras } from "./StepExtras";
import { StepRoom } from "./StepRoom";
import { STEP_TITLE_ID } from "./StepTitle";
import { MobileBar, SummaryAside, SummaryBar } from "./Summary";
import { usePriceChange } from "./usePriceChange";
import { usePrimaryAction } from "./usePrimaryAction";
import s from "./BookingApp.module.css";

/** The five screens of /book: four steps on the stream line, then the confirmation (6.1). */
export function BookingApp() {
  const { state, ready, quote } = useBooking();
  const change = usePriceChange(quote);
  const primary = usePrimaryAction();
  const shownStep = useRef<string | null>(null);

  // Move focus to the new heading when the step changes, not on first load.
  useEffect(() => {
    if (!ready) return;
    if (shownStep.current && shownStep.current !== state.step) {
      document.getElementById(STEP_TITLE_ID)?.focus();
    }
    shownStep.current = state.step;
  }, [ready, state.step]);

  if (!ready) return <div className={s.placeholder} aria-busy="true" />;

  if (state.step === "done") {
    return (
      <div className={s.app}>
        <Confirmation />
      </div>
    );
  }

  return (
    <div className={s.app} data-step={state.step}>
      <SummaryBar change={change} />
      <div className={s.layout}>
        <div key={state.step} className={s.main}>
          {state.step === "dates" ? <StepDates /> : null}
          {state.step === "room" ? <StepRoom /> : null}
          {state.step === "extras" ? <StepExtras /> : null}
          {state.step === "details" ? <StepDetails /> : null}
        </div>
        <SummaryAside change={change} />
      </div>
      {state.step !== "details" ? <MobileBar change={change} primary={primary} /> : null}
      <p className="visually-hidden" aria-live="polite">
        {change?.message ?? ""}
      </p>
      <p className={s.concept}>{bookingCopy.concept}</p>
    </div>
  );
}
