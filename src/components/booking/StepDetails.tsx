"use client";

import { useRef, useState, type FormEvent } from "react";
import { bookingCopy } from "@/data/data-constant";
import { sampleReference } from "@/lib/booking/rules";
import { fill } from "@/lib/format";
import { validateGuest, type Errors, type GuestValues } from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { Field, fieldArea, fieldControl } from "@/components/ui/Field";
import { Alert } from "@/components/ui/Icons";
import { useBooking } from "./BookingProvider";
import { StepTitle } from "./StepTitle";
import { SummaryDisclosure } from "./Summary";
import s from "./StepDetails.module.css";
import st from "./steps.module.css";

const copy = bookingCopy.details;
const ORDER: (keyof GuestValues)[] = ["name", "phone", "email", "arrival", "needs"];
const MESSAGES = { name: copy.fields.name.error, phone: copy.fields.phone.error, email: copy.fields.email.error, needs: copy.fields.needs.error };

/**
 * Step 4, guest details (6.5). No card field, no payment logo, no account.
 * The details stay in the page's memory only.
 */
export function StepDetails() {
  const { state, dispatch, go } = useBooking();
  const [errors, setErrors] = useState<Errors<keyof GuestValues>>({});
  const [checked, setChecked] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const values = state.guest;

  const set = (key: keyof GuestValues, value: string) => {
    dispatch({ type: "guest", value: { [key]: value } });
    if (checked) setErrors(validateGuest({ ...values, [key]: value }, MESSAGES));
  };

  const blur = (key: keyof GuestValues) => {
    const found = validateGuest(values, MESSAGES);
    if (values[key] || checked) setErrors((e) => ({ ...e, [key]: found[key] }));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateGuest(values, MESSAGES);
    setErrors(found);
    setChecked(true);
    if (ORDER.some((k) => found[k])) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    dispatch({ type: "confirm", reference: sampleReference() });
  };

  const listed = ORDER.filter((k) => errors[k]);
  // Required fields keep the board's plain labels; optional ones say so.
  const label = (text: string, required: boolean) => (required ? text : `${text} (${copy.optional})`);

  const input = (key: keyof GuestValues, type: string, autoComplete: string, required: boolean) => (
    <Field id={`guest-${key}`} label={label(copy.fields[key].label, required)} error={errors[key]}>
      {(described, invalid) => (
        <input
          id={`guest-${key}`}
          name={key}
          type={type}
          autoComplete={autoComplete}
          className={fieldControl}
          value={values[key]}
          placeholder={"hint" in copy.fields[key] ? (copy.fields[key] as { hint: string }).hint : undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={described}
          aria-required={required || undefined}
          onChange={(e) => set(key, e.target.value)}
          onBlur={() => blur(key)}
        />
      )}
    </Field>
  );

  return (
    <form className={st.step} onSubmit={submit} noValidate>
      <StepTitle>{copy.title}</StepTitle>
      {checked && listed.length ? (
        <div ref={summaryRef} tabIndex={-1} role="alert" className={s.summary}>
          <p className={s.summaryHead}>
            <Alert />
            {fill(copy.errorSummary, { n: listed.length, s: listed.length === 1 ? "" : "s" })}
          </p>
          <ul>
            {listed.map((key) => (
              <li key={key}>
                <a href={`#guest-${key}`}>{errors[key]}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <div className={s.grid}>
        {input("name", "text", "name", true)}
        {input("phone", "tel", "tel", true)}
        {input("email", "email", "email", true)}
        {input("arrival", "text", "off", false)}
      </div>
      <Field id="guest-needs" label={label(copy.fields.needs.label, false)} error={errors.needs}>
        {(described, invalid) => (
          <textarea
            id="guest-needs"
            name="needs"
            rows={3}
            className={fieldArea}
            value={values.needs}
            placeholder={copy.fields.needs.hint}
            aria-invalid={invalid || undefined}
            aria-describedby={described}
            onChange={(e) => set("needs", e.target.value)}
            onBlur={() => blur("needs")}
          />
        )}
      </Field>
      <div className={s.cancel}>
        <strong>{copy.cancelTitle}</strong> {copy.cancelText}
      </div>
      <SummaryDisclosure className={st.mobileOnly} />
      <div className={st.actions}>
        <Button type="submit" className={s.confirm}>
          {copy.confirm}
        </Button>
        <button type="button" className={st.back} onClick={() => go("extras")}>
          {bookingCopy.back}
        </button>
      </div>
      <p className={s.memory}>{copy.memoryNote}</p>
    </form>
  );
}
