import { home } from "@/data/data-constant";
import { TextLink } from "@/components/ui/TextLink";
import s from "./SeasonNow.module.css";

/** "Right now…" (homepage section 3). The line follows the date in Kolkata (A17). */
export function SeasonNow({ line, short }: { line: string; short: string }) {
  const { seasonNow } = home;
  return (
    <section className={s.section} aria-label="This season">
      <h2 className={s.line}>
        <span className={s.long}>{line}</span>
        <span className={s.short}>{short}</span>
      </h2>
      <div className={s.side}>
        <p>{seasonNow.text}</p>
        <TextLink href={seasonNow.link.href}>{seasonNow.link.label}</TextLink>
      </div>
    </section>
  );
}
