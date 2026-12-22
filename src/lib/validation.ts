/** One small validation module for the two forms (handoff 2.14 and 6.5). */

export type Errors<K extends string> = Partial<Record<K, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function lengthBetween(value: string, min: number, max: number): boolean {
  const n = value.trim().length;
  return n >= min && n <= max;
}

/** 8 to 15 digits; + and spaces allowed. */
export function isPhone(value: string): boolean {
  const v = value.trim();
  if (!/^\+?[\d ]+$/.test(v)) return false;
  const digits = v.replace(/\D/g, "").length;
  return digits >= 8 && digits <= 15;
}

export interface ContactValues {
  name: string;
  email: string;
  season: string;
  question: string;
}

export function validateContact(
  v: ContactValues,
  copy: { name: string; email: string; question: string },
): Errors<keyof ContactValues> {
  const errors: Errors<keyof ContactValues> = {};
  if (!lengthBetween(v.name, 2, 80)) errors.name = copy.name;
  if (!isEmail(v.email)) errors.email = copy.email;
  if (!lengthBetween(v.question, 10, 1000)) errors.question = copy.question;
  return errors;
}

export interface GuestValues {
  name: string;
  phone: string;
  email: string;
  arrival: string;
  needs: string;
}

export function validateGuest(
  v: GuestValues,
  copy: { name: string; phone: string; email: string; needs: string },
): Errors<keyof GuestValues> {
  const errors: Errors<keyof GuestValues> = {};
  if (!lengthBetween(v.name, 2, 80)) errors.name = copy.name;
  if (!isPhone(v.phone)) errors.phone = copy.phone;
  if (!isEmail(v.email)) errors.email = copy.email;
  if (v.needs.length > 500) errors.needs = copy.needs;
  return errors;
}

/** Validates one field, for checking when the visitor leaves it. */
export function firstErrorKey<K extends string>(errors: Errors<K>, order: K[]): K | undefined {
  return order.find((k) => errors[k]);
}
