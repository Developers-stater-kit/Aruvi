import type { Metadata } from "next";
import { experiences, experiencesPage, site } from "@/data/data-constant";
import type { Experience } from "@/types/content";
import { SteppedEdge } from "@/components/brand/SteppedEdge";
import { ExperienceRow } from "@/components/experiences/ExperienceRow";
import { Picture } from "@/components/ui/Picture";
import { parts, todayIn } from "@/lib/dates";
import s from "./experiences.module.css";

export const metadata: Metadata = {
  title: "Experiences",
  description: experiencesPage.intro,
  alternates: { canonical: "/experiences" },
};

const EDGES = {
  desktop: { stroke: 4, shape: { width: 1440, height: 820, t: 60, levels: [[440, 150], [900, 560], [1440, 700]] as const } },
  /* [R] tablet 820 x 560 and mobile 390 x 420, one step each. */
  tablet: { stroke: 4, shape: { width: 820, height: 600, t: 46, levels: [[440, 470], [820, 560]] as const } },
  mobile: { stroke: 3, shape: { width: 390, height: 440, t: 26, levels: [[200, 360], [390, 410]] as const } },
};

/** Experiences, handoff 2.7. */
export default function ExperiencesPage() {
  const month = parts(todayIn(site.timeZone)).month;
  return (
    <>
      <section className={s.hero}>
        <div className={s.media}>
          <Picture id="path" sizes="(max-width: 1199px) 100vw, 70vw" preload focal={{ desktop: "50% 60%" }} className={s.picture} />
          <SteppedEdge {...EDGES} fill="ivory" line="laterite" />
        </div>
        <p className={s.intro}>{experiencesPage.intro}</p>
        <h1 className={s.title}>{experiencesPage.title}</h1>
      </section>
      <section className={s.list} aria-label="All experiences">
        <ul>
          {(experiences as Experience[]).map((experience) => (
            <ExperienceRow key={experience.slug} experience={experience} currentMonth={month} />
          ))}
        </ul>
        <p className={s.note}>{experiencesPage.note}</p>
      </section>
    </>
  );
}
