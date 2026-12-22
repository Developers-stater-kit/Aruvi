import type { ReactNode } from "react";
import { Alert } from "./Icons";
import { cx } from "@/lib/format";
import s from "./Field.module.css";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  /** The control, given the ids it must use for aria-describedby. */
  children: (describedBy: string | undefined, invalid: boolean) => ReactNode;
}

/**
 * Label, control and message (3.6). Errors are words plus an icon, never colour
 * alone, and fade in below the field (M5i).
 */
export function Field({ id, label, error, hint, className, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cx(s.field, error && s.invalid, className)}>
      <label htmlFor={id} className={s.label}>
        {label}
      </label>
      {hint ? (
        <span id={hintId} className={s.hint}>
          {hint}
        </span>
      ) : null}
      {children(describedBy, Boolean(error))}
      {error ? (
        <span id={errorId} className={s.error}>
          <Alert />
          {error}
        </span>
      ) : null}
    </div>
  );
}

/** Class names for inputs, selects and text areas inside a Field. */
export const fieldControl = s.control;
export const fieldArea = cx(s.control, s.area);
