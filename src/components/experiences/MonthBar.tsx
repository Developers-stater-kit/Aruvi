import { cx, monthLetter } from "@/lib/format";
import s from "./MonthBar.module.css";

const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

/**
 * Month bar (2.7): twelve letters J to D. Active months have a 4 px laterite
 * line and semibold letters; others a 1 px clay line. Read aloud as
 * "Runs December to February". [R] a small dot over the current month.
 */
export function MonthBar({ months, label, current }: { months: number[]; label: string; current: number }) {
  return (
    <span role="img" aria-label={`Runs ${label}`} className={s.bar}>
      {MONTHS.map((m) => (
        <span key={m} className={cx(s.month, months.includes(m) && s.on, m === current && s.now)} aria-hidden="true">
          {monthLetter(m)}
        </span>
      ))}
    </span>
  );
}
