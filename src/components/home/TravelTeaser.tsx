import { home } from "@/data/data-constant";
import { TextLink } from "@/components/ui/TextLink";
import { ClimbDrawing } from "@/components/travel/ClimbDrawing";
import s from "./TravelTeaser.module.css";

/** "Three hours from the coast…" (A25) with the climb drawing. */
export function TravelTeaser() {
  const { travel } = home;
  return (
    <section className={s.section} aria-labelledby="home-travel">
      <div className={s.head}>
        <h2 id="home-travel" className={s.title}>
          {travel.title}
        </h2>
        <div className={s.side}>
          <p>
            <span className={s.long}>{travel.text}</span>
            <span className={s.short}>{travel.textShort}</span>
          </p>
          <TextLink href={travel.link.href}>
            <span className={s.long}>{travel.link.label}</span>
            <span className={s.short}>{travel.linkShort}</span>
          </TextLink>
        </div>
      </div>
      <ClimbDrawing className={s.drawing} />
    </section>
  );
}
