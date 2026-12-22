import type { ReactNode } from "react";
import s from "./steps.module.css";

export const STEP_TITLE_ID = "book-title";

/** The step heading. BookingApp moves focus here when the step changes (6.8). */
export function StepTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h1 id={STEP_TITLE_ID} tabIndex={-1} className={className ?? s.title}>
      {children}
    </h1>
  );
}
