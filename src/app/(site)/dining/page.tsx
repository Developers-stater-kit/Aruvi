import type { Metadata } from "next";
import { dining, site } from "@/data/data-constant";
import type { ImageId, Season } from "@/types/content";
import { SteppedEdge } from "@/components/brand/SteppedEdge";
import { ThreeNotes } from "@/components/layout/ThreeNotes";
import { Picture } from "@/components/ui/Picture";
import { todayIn } from "@/lib/dates";
import { cx } from "@/lib/format";
import { allSeasons, seasonForDate } from "@/lib/season";
import s from "./dining.module.css";

export const metadata: Metadata = {
  title: "Dining",
  description: dining.menu.text,
  alternates: { canonical: "/dining" },
};

const HERO_EDGES = {
  desktop: { stroke: 4, shape: { width: 1440, height: 900, t: 60, levels: [[620, 650], [1040, 740], [1440, 820]] as const } },
  tablet: { stroke: 4, shape: { width: 820, height: 600, t: 46, levels: [[430, 500], [820, 560]] as const } },
  mobile: { stroke: 3, shape: { width: 390, height: 420, t: 26, levels: [[190, 350], [390, 390]] as const } },
};

const MENU_LINE = {
  stroke: 3,
  shape: { width: 1312, height: 140, t: 26, levels: [[340, 20], [676, 56], [1010, 92], [1312, 128]] as const },
};

/** Dining, handoff 2.9. */
export default function DiningPage() {
  const current = seasonForDate(todayIn(site.timeZone)).slug;
  const seasons = allSeasons();
  const order = [...seasons].sort((a, b) => Number(b.slug === current) - Number(a.slug === current));
  const { hero, menu, leaf } = dining;

  const column = (season: Season) => (
    <div key={season.slug} className={s.column} style={{ ["--i" as string]: seasons.indexOf(season) }}>
      <h3 className={s.season}>
        {season.name}
        {season.slug === current ? <span className={s.now}>{menu.nowLabel}</span> : null}
      </h3>
      <ul className={s.dishes}>
        {season.menu.map((dish) => (
          <li key={dish}>{dish}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <section className={s.hero}>
        <div className={s.media}>
          <Picture id={hero.image as ImageId} sizes="100vw" preload focal={{ desktop: "50% 55%" }} className={s.picture} />
          <SteppedEdge {...HERO_EDGES} fill="ivory" line="laterite" />
        </div>
        <h1 className={s.title}>{hero.title}</h1>
        <p className={s.side}>{hero.text}</p>
      </section>

      <section className={s.menu} aria-labelledby="menu-title">
        <div className={s.menuHead}>
          <h2 id="menu-title" className={s.h2}>
            {menu.title}
          </h2>
          <p>{menu.text}</p>
        </div>
        <div className={s.columns}>
          <SteppedEdge desktop={MENU_LINE} line="laterite" className={s.menuLine} />
          <div className={s.byYear}>{seasons.map(column)}</div>
          <div className={s.byNow}>{order.map(column)}</div>
        </div>
      </section>

      <section className={s.leaf} aria-labelledby="leaf-title">
        <div className={s.leafText}>
          <h2 id="leaf-title" className={s.h2}>
            {leaf.title}
          </h2>
          <p>{leaf.text}</p>
          <ul className={s.meals}>
            {leaf.meals.map((meal) => (
              <li key={meal.name}>
                <strong>{meal.name}</strong> {meal.text}
              </li>
            ))}
          </ul>
        </div>
        <Picture id={leaf.image as ImageId} sizes="(max-width: 699px) 100vw, 50vw" focal={{ desktop: "42% 50%" }} className={cx(s.leafPicture)} />
      </section>

      <ThreeNotes notes={dining.notes} />
    </>
  );
}
