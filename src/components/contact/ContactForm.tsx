"use client";

import { useRef, useState, type FormEvent } from "react";
import { contact } from "@/data/data-constant";
import { Button } from "@/components/ui/Button";
import { Field, fieldArea, fieldControl } from "@/components/ui/Field";
import { Alert } from "@/components/ui/Icons";
import { validateContact, type ContactValues, type Errors } from "@/lib/validation";
import s from "./ContactForm.module.css";

const ORDER: (keyof ContactValues)[] = ["name", "email", "season", "question"];
const EMPTY: ContactValues = { name: "", email: "", season: contact.form.fields.season.options[0], question: "" };

/**
 * Contact form (2.14). Checked in the browser only. There is no backend, so it
 * never says the message was delivered: it says plainly that nothing was sent.
 */
export function ContactForm() {
  const { form } = contact;
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<Errors<keyof ContactValues>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactValues, boolean>>>({});
  const [summary, setSummary] = useState(false);
  const [done, setDone] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const copy = { name: form.fields.name.error, email: form.fields.email.error, question: form.fields.question.error };

  const update = (key: keyof ContactValues, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key]) setErrors(validateContact(next, copy));
  };

  const blur = (key: keyof ContactValues) => {
    setTouched((t) => ({ ...t, [key]: true }));
    const all = validateContact(values, copy);
    setErrors((e) => ({ ...e, [key]: all[key] }));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateContact(values, copy);
    setErrors(found);
    setTouched({ name: true, email: true, question: true });
    if (ORDER.some((k) => found[k])) {
      setSummary(true);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setSummary(false);
    setDone(true);
    requestAnimationFrame(() => doneRef.current?.focus());
  };

  if (done) {
    return (
      <div className={s.form}>
        <h2 className={s.title}>{form.title}</h2>
        <div ref={doneRef} tabIndex={-1} role="status" className={s.done}>
          <p>{form.success}</p>
        </div>
        <Button
          tone="outline-dark"
          onClick={() => {
            setValues(EMPTY);
            setErrors({});
            setTouched({});
            setDone(false);
          }}
        >
          {form.writeAgain}
        </Button>
      </div>
    );
  }

  const listed = ORDER.filter((k) => errors[k]);

  return (
    <form className={s.form} onSubmit={submit} noValidate aria-labelledby="contact-form-title">
      <h2 id="contact-form-title" className={s.title}>
        {form.title}
      </h2>
      {summary && listed.length ? (
        <div ref={summaryRef} tabIndex={-1} role="alert" className={s.summary}>
          <p className={s.summaryHead}>
            <Alert />
            {form.errorSummary}
          </p>
          <ul>
            {listed.map((key) => (
              <li key={key}>
                <a href={`#contact-${key}`}>{errors[key]}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <div className={s.pair}>
        <Field id="contact-name" label={form.fields.name.label} error={errors.name}>
          {(described, invalid) => (
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              className={fieldControl}
              value={values.name}
              maxLength={80}
              aria-invalid={invalid || undefined}
              aria-describedby={described}
              onChange={(e) => update("name", e.target.value)}
              onBlur={() => blur("name")}
            />
          )}
        </Field>
        <Field id="contact-email" label={form.fields.email.label} error={errors.email}>
          {(described, invalid) => (
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              className={fieldControl}
              value={values.email}
              aria-invalid={invalid || undefined}
              aria-describedby={described}
              onChange={(e) => update("email", e.target.value)}
              onBlur={() => blur("email")}
            />
          )}
        </Field>
      </div>
      <Field id="contact-season" label={form.fields.season.label}>
        {() => (
          <select id="contact-season" name="season" className={fieldControl} value={values.season} onChange={(e) => update("season", e.target.value)}>
            {form.fields.season.options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        )}
      </Field>
      <Field id="contact-question" label={form.fields.question.label} error={errors.question}>
        {(described, invalid) => (
          <textarea
            id="contact-question"
            name="question"
            rows={6}
            maxLength={1000}
            className={fieldArea}
            value={values.question}
            aria-invalid={invalid || undefined}
            aria-describedby={described}
            onChange={(e) => update("question", e.target.value)}
            onBlur={() => blur("question")}
          />
        )}
      </Field>
      <div className={s.actions}>
        <Button type="submit" className={s.send}>
          {form.submit}
        </Button>
        <p className={s.note}>{form.note}</p>
      </div>
    </form>
  );
}
