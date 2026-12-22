import type { Metadata } from "next";
import { seasonsPage, site } from "@/data/data-constant";
import type { ImageId } from "@/types/content";
import { ForestSplit } from "@/components/layout/ForestSplit";
import { PageIntro } from "@/components/layout/PageIntro";
import { CompareTable } from "@/components/season/CompareTable";
import { SeasonDial } from "@/components/season/SeasonDial";
import { TextLink } from "@/components/ui/TextLink";
import { todayIn } from "@/lib/dates";
import { allSeasons, isMarch, seasonForDate } from "@/lib/season";

export const metadata: Metadata = {
  title: "Seasons",
  description: seasonsPage.intro,
  alternates: { canonical: "/seasons" },
};

/** Seasons, handoff 2.6. The dial reads ?season=, else the date in Kolkata. */
export default function SeasonsPage() {
  const today = todayIn(site.timeZone);
  const { rain } = seasonsPage;
  return (
    <>
      <PageIntro title={seasonsPage.title} intro={seasonsPage.intro} />
      <SeasonDial seasons={allSeasons()} start={seasonForDate(today).slug} updatesUrl showSuggested isMarch={isMarch(today)} />
      <CompareTable />
      <ForestSplit image={rain.image as ImageId} focal="60% 50%" title={rain.title} headingId="seasons-rain">
        <p>{rain.text}</p>
        <TextLink href={rain.link.href} tone="dark">
          {rain.link.label}
        </TextLink>
      </ForestSplit>
    </>
  );
}
