import type { Metadata } from "next";
import { travel } from "@/data/data-constant";
import type { ImageId } from "@/types/content";
import { ForestSplit } from "@/components/layout/ForestSplit";
import { PageIntro } from "@/components/layout/PageIntro";
import { ThreeNotes } from "@/components/layout/ThreeNotes";
import { ClimbDrawing } from "@/components/travel/ClimbDrawing";
import { RouteTable } from "@/components/travel/RouteTable";
import { Button } from "@/components/ui/Button";
import s from "./getting-here.module.css";

export const metadata: Metadata = {
  title: "Getting here",
  description: travel.intro,
  alternates: { canonical: "/getting-here" },
};

/** Getting here, handoff 2.11. The rain section keeps id="rain" for links. */
export default function GettingHerePage() {
  const { rain } = travel;
  return (
    <>
      <PageIntro title={travel.title} intro={travel.intro} />
      <section className={s.climb} aria-label="The climb">
        <ClimbDrawing />
      </section>
      <RouteTable />
      <ForestSplit id="rain" variant="travel" image={rain.image as ImageId} focal="40% 50%" title={rain.title} headingId="rain-title">
        {rain.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <Button href={rain.cta.href} tone="ivory">
          {rain.cta.label}
        </Button>
      </ForestSplit>
      <ThreeNotes notes={travel.notes} size="m" />
    </>
  );
}
