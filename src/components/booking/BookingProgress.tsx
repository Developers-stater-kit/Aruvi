"use client";

import { bookingCopy } from "@/data/data-constant";
import { fill } from "@/lib/format";
import { linePath, type Level } from "@/lib/stepped";
import { STEP_ORDER, type StepId } from "@/lib/booking/types";
import { useBooking } from "./BookingProvider";
import s from "./BookingProgress.module.css";

/** Reserve board: four levels on a 1440 x 230 line, label 10 px under each level. */
const WIDE = { width: 1440, height: 230, t: 24, levels: [[328, 108], [656, 132], [984, 156], [1440, 180]] as Level[] };
const WIDE_KNOB = [[164, 108], [492, 132], [820, 156], [1148, 180], [1242, 180]];
const WIDE_LABEL_X = [64, 392, 720, 1048];
/** ReserveMobile board: 390 x 54, no labels. */
const NARROW = { width: 390, height: 54, t: 14, levels: [[97, 10], [195, 20], [292, 30], [390, 40]] as Level[] };
const NARROW_KNOB = [[48, 10], [146, 20], [244, 30], [342, 40], [366, 40]];

const pct = (x: number, w: number) => `${(x / w) * 100}%`;

/**
 * The booking progress on the stream line (6.8, M5f). Finished steps can be
 * pressed; the current step is announced. The marker moves in 500 ms.
 */
export function BookingProgress() {
  const { state, go } = useBooking();
  const index = STEP_ORDER.indexOf(state.step);
  const current = bookingCopy.steps[Math.min(index, 3)];
  const wide = WIDE_KNOB[index];
  const narrow = NARROW_KNOB[index];

  return (
    <nav className={s.progress} aria-label={bookingCopy.progressLabel}>
      <svg className={s.wide} viewBox={`0 0 ${WIDE.width} ${WIDE.height}`} preserveAspectRatio="none" aria-hidden="true">
        <path d={linePath(WIDE.levels, WIDE.t, WIDE.width)} vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className={s.narrow} viewBox={`0 0 ${NARROW.width} ${NARROW.height}`} preserveAspectRatio="none" aria-hidden="true">
        <path d={linePath(NARROW.levels, NARROW.t, NARROW.width)} vectorEffect="non-scaling-stroke" />
      </svg>
      <span
        className={s.knob}
        aria-hidden="true"
        style={{
          ["--kx" as string]: pct(wide[0], WIDE.width),
          ["--ky" as string]: `${wide[1]}px`,
          ["--mx" as string]: pct(narrow[0], NARROW.width),
          ["--my" as string]: `${narrow[1]}px`,
        }}
      />
      <ol className={s.steps}>
        {bookingCopy.steps.map((step, i) => {
          const id = step.id as StepId;
          const done = i < index && state.step !== "done";
          const style = { ["--x" as string]: pct(WIDE_LABEL_X[i], WIDE.width), ["--y" as string]: `${WIDE.levels[i][1] + 10}px` };
          return (
            <li key={id} className={s.step} style={style}>
              {done ? (
                <button type="button" className={s.label} onClick={() => go(id)}>
                  {step.label}
                </button>
              ) : (
                <span className={s.label} data-current={i === index || undefined} aria-current={i === index ? "step" : undefined}>
                  {step.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <p className={s.announce} aria-live="polite">
        {state.step === "done" ? "" : fill(bookingCopy.currentStep, { n: index + 1, label: current.label })}
      </p>
    </nav>
  );
}
