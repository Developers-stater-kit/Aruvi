import { home } from "@/data/data-constant";
import type { ImageId } from "@/types/content";
import { Picture } from "@/components/ui/Picture";
import { TextLink } from "@/components/ui/TextLink";
import s from "./Architecture.module.css";

/** "Built low, facing the water." Homepage section 5, forest. */
export function Architecture() {
  const { architecture: a } = home;
  return (
    <section className={s.section} data-tone="dark" aria-labelledby="home-architecture">
      <div className={s.media}>
        <Picture
          id={a.image as ImageId}
          sizes="(max-width: 699px) 100vw, (max-width: 1199px) 50vw, 78vw"
          focal={{ desktop: "60% 50%", tablet: "32% 50%", mobile: "30% 50%" }}
          className={s.facade}
        />
      </div>
      <div className={s.copy}>
        <h2 id="home-architecture" className={s.title}>
          {a.title}
        </h2>
        <p className={s.text}>
          <span className={s.desktopText}>{a.text}</span>
          <span className={s.tabletText}>{a.textTablet}</span>
          <span className={s.mobileText}>{a.textMobile}</span>
        </p>
        <TextLink href={a.link.href} tone="dark">
          {a.link.label}
        </TextLink>
      </div>
      <Picture id={a.detailImage as ImageId} sizes="420px" className={s.wall} />
      <p className={s.caption}>{a.caption}</p>
    </section>
  );
}
