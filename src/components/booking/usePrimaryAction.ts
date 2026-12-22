"use client";

import { bookingCopy } from "@/data/data-constant";
import { datesReady } from "@/lib/booking/rules";
import { useBooking } from "./BookingProvider";

export interface PrimaryAction {
  label: string;
  labelShort: string;
  disabled: boolean;
  /** Why the button cannot be used yet, shown beside it (6.7, Disabled). */
  reason: string;
  run: () => void;
}

/**
 * The main button of steps 1 and 3. On phones it sits in the limestone bar at
 * the bottom of the screen (6.5); on larger screens under the step.
 */
export function usePrimaryAction(): PrimaryAction | null {
  const { state, go } = useBooking();
  if (state.step === "dates") {
    const ready = datesReady(state);
    const reason = ready ? "" : state.arrive && !state.leave ? bookingCopy.dates.needLeave : bookingCopy.dates.needDates;
    return {
      label: bookingCopy.dates.cta,
      labelShort: bookingCopy.dates.ctaMobile,
      disabled: !ready,
      reason,
      run: () => {
        if (ready) go("room");
      },
    };
  }
  if (state.step === "extras") {
    return {
      label: bookingCopy.extras.continue,
      labelShort: bookingCopy.extras.continue,
      disabled: false,
      reason: "",
      run: () => go("details"),
    };
  }
  return null;
}
