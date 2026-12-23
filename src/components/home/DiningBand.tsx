import { home } from "@/data/data-constant";
import type { ImageId } from "@/types/content";
import { Picture } from "@/components/ui/Picture";
import { TextLink } from "@/components/ui/TextLink";
import s from "./DiningBand.module.css";

/** "Lunch is whatever ripened." Homepage section 8. */
export function DiningBand() {
  const { dining } = home;
  return (
    <section className={s.section} aria-labelledby="home-dining">
      <div className={s.media}>
        <Picture id={dining.image as ImageId} sizes="100vw" focal={{ desktop: "50% 60%", mobile: "42% 50%" }} className={s.picture} />
      </div>
      <h2 id="home-dining" className={s.title}>
        {dining.title}
      </h2>
      <p className={s.text}>
        <span className={s.long}>{dining.text}</span>
        <span className={s.short}>{dining.textShort}</span>
      </p>
      <TextLink href={dining.link.href} className={s.link}>
        <span className={s.long}>{dining.link.label}</span>
        <span className={s.short}>{dining.linkShort}</span>
      </TextLink>
    </section>
  );
}
