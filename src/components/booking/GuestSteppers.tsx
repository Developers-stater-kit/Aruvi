"use client";

import { bookingCopy, bookingRules } from "@/data/data-constant";
import type { CountKey } from "@/lib/booking/reducer";
import { Minus, Plus } from "@/components/ui/Icons";
import { useBooking } from "./BookingProvider";
import s from "./GuestSteppers.module.css";

const ROWS: { key: CountKey; label: string; hint: string }[] = [
  { key: "adults", label: bookingCopy.dates.adults, hint: bookingCopy.dates.adultsHint },
  { key: "children", label: bookingCopy.dates.children, hint: bookingCopy.dates.childrenHint },
  { key: "rooms", label: bookingCopy.dates.rooms, hint: bookingCopy.dates.roomsHint },
];

/** Adults 1 to 4, children 0 to 2, rooms 1 to 3 (6.2). Buttons are 48 px. */
export function GuestSteppers() {
  const { state, dispatch } = useBooking();
  return (
    <div className={s.steppers}>
      {ROWS.map(({ key, label, hint }) => {
        const rule = bookingRules[key];
        const value = state[key];
        const name = label.toLowerCase();
        return (
          <div key={key} className={s.row} role="group" aria-labelledby={`count-${key}`}>
            <div className={s.text}>
              <span id={`count-${key}`} className={s.label}>
                {label}
              </span>
              <span className={s.hint}>{hint}</span>
            </div>
            <button
              type="button"
              className={s.button}
              aria-label={`Fewer ${name}`}
              disabled={value <= rule.min}
              onClick={() => dispatch({ type: "count", key, delta: -1 })}
            >
              <Minus />
            </button>
            <output className={s.value} aria-live="polite" aria-label={`${value} ${name}`}>
              {value}
            </output>
            <button
              type="button"
              className={s.button}
              aria-label={`More ${name}`}
              disabled={value >= rule.max}
              onClick={() => dispatch({ type: "count", key, delta: 1 })}
            >
              <Plus />
            </button>
          </div>
        );
      })}
    </div>
  );
}
