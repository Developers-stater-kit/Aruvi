import { home } from "@/data/data-constant";
import type { ImageId } from "@/types/content";
import { Picture } from "@/components/ui/Picture";
import { TextLink } from "@/components/ui/TextLink";
import { cx } from "@/lib/format";
import s from "./DayInSeason.module.css";

interface Time {
  time: string;
  text: string;
  short?: string;
  mobile: boolean;
}

/** "A day in dry season": six times of day; mobile shows four, shortened. */
export function DayInSeason() {
  const { day } = home;
  return (
    <section className={s.section} aria-labelledby="home-day">
      <Picture id={day.image as ImageId} sizes="(max-width: 699px) 100vw, 620px" focal={{ desktop: "45% 50%", mobile: "50% 50%" }} className={s.picture} />
      <div className={s.copy}>
        <h2 id="home-day" className={s.title}>
          {day.title}
        </h2>
        <ol className={s.rows}>
          {(day.times as Time[]).map((row) => (
            <li key={row.time} className={cx(s.row, !row.mobile && s.desktopOnly)}>
              <span className={s.time}>{row.time}</span>
              <span>
                <span className={s.long}>{row.text}</span>
                <span className={s.short}>{row.short ?? row.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <TextLink href={day.link.href}>{day.link.label}</TextLink>
      </div>
    </section>
  );
}
