import { home, notices } from "@/data/data-constant";
import type { ImageId } from "@/types/content";
import { ArtPicture } from "@/components/ui/ArtPicture";
import { BookingBar } from "./BookingBar";
import { HeroEdge } from "./HeroEdge";
import s from "./Hero.module.css";

/** Homepage hero, section 2 of the homepage table (2.3). */
export function Hero() {
  const { hero } = home;
  return (
    <section className={s.hero} data-hero="" aria-labelledby="home-title">
      <ArtPicture
        wide={hero.image as ImageId}
        narrow={hero.imageMobile as ImageId}
        tabletFocal="58% 50%"
        className={s.picture}
        priority
      />
      <div className={s.shade} aria-hidden="true" />
      <HeroEdge />
      <div className={s.copy}>
        <h1 id="home-title" className={s.title}>
          {hero.title}
        </h1>
        <p className={s.text}>
          <span className={s.long}>{hero.text}</span>
          <span className={s.short}>{hero.textShort}</span>
        </p>
      </div>
      <BookingBar className={s.bar} />
      <p className={s.notice}>{notices.heroConcept}</p>
    </section>
  );
}
