/** Formatting helpers. Prices use Indian grouping: ₹14,500 and ₹1,14,000 (3.3). */

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export function formatINR(amount: number): string {
  return `₹${inr.format(Math.round(amount))}`;
}

export function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

export function nightsText(n: number): string {
  return plural(n, "night", "nights");
}

export function guestsText(adults: number, children: number): string {
  const a = plural(adults, "adult", "adults");
  return children > 0 ? `${a}, ${plural(children, "child", "children")}` : a;
}

/** Replace {name} tokens in a copy string. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}

const MONTH_LETTERS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

export function monthLetter(month: number): string {
  return MONTH_LETTERS[month - 1];
}

export function cx(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(" ");
}
