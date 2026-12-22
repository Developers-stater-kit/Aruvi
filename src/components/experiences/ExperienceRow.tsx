import Link from "next/link";
import type { Experience } from "@/types/content";
import { Picture } from "@/components/ui/Picture";
import { MonthBar } from "./MonthBar";
import s from "./ExperienceRow.module.css";

/** One row on /experiences (2.7, section 2). */
export function ExperienceRow({ experience, currentMonth }: { experience: Experience; currentMonth: number }) {
  return (
    <li>
      <Link href={`/experiences/${experience.slug}`} className={s.row}>
        <Picture id={experience.image} sizes="(max-width: 699px) 112px, 220px" className={s.picture} alt="" />
        <span className={s.text}>
          <span className={s.name}>{experience.name}</span>
          <span className={s.line}>{experience.rowLine}</span>
        </span>
        <span className={s.months}>
          <MonthBar months={experience.months} label={experience.season} current={currentMonth} />
        </span>
        <span className={s.price}>{experience.priceLabel}</span>
      </Link>
    </li>
  );
}
