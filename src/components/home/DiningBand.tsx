import { home } from "@/data/data-constant";
import type { ImageId } from "@/types/content";
import { SteppedEdge } from "@/components/brand/SteppedEdge";
import { Picture } from "@/components/ui/Picture";
import { TextLink } from "@/components/ui/TextLink";
import s from "./DiningBand.module.css";

const EDGES = {
  desktop: { stroke: 4, shape: { width: 1440, height: 900, t: 60, levels: [[560, 560], [980, 700], [1440, 810]] as const } },
  /* [R] tablet: picture 560 high, one step. */
  tablet: { stroke: 4, shape: { width: 820, height: 600, t: 46, levels: [[430, 500], [820, 560]] as const } },
  mobile: { stroke: 3, shape: { width: 390, height: 420, t: 26, levels: [[190, 350], [390, 390]] as const } },
};

/** "Lunch is whatever ripened." Homepage section 8. */
export function DiningBand() {
  const { dining } = home;
  return (
    <section className={s.section} aria-labelledby="home-dining">
      <div className={s.media}>
        <Picture id={dining.image as ImageId} sizes="100vw" focal={{ desktop: "50% 60%", mobile: "42% 50%" }} className={s.picture} />
        <SteppedEdge desktop={EDGES.desktop} tablet={EDGES.tablet} mobile={EDGES.mobile} fill="ivory" line="laterite" />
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
