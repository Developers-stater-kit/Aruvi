import type { Metadata } from "next";
import { site } from "@/data/data-constant";
import { Hero } from "@/components/home/Hero";
import { SeasonNow } from "@/components/home/SeasonNow";
import { Architecture } from "@/components/home/Architecture";
import { RoomsHang } from "@/components/home/RoomsHang";
import { DayInSeason } from "@/components/home/DayInSeason";
import { DiningBand } from "@/components/home/DiningBand";
import { TravelTeaser } from "@/components/home/TravelTeaser";
import { Invitation } from "@/components/home/Invitation";
import { SeasonDial } from "@/components/season/SeasonDial";
import { todayIn } from "@/lib/dates";
import { allSeasons, isMarch, seasonNowLine } from "@/lib/season";

export const metadata: Metadata = {
  title: { absolute: site.homeTitle },
  alternates: { canonical: "/" },
};

/** Homepage, handoff 2.3. The season line and the dial follow the date in Kolkata. */
export default function HomePage() {
  const today = todayIn(site.timeZone);
  const now = seasonNowLine(today);
  return (
    <>
      <Hero />
      <SeasonNow line={now.line} short={now.short} />
      <SeasonDial seasons={allSeasons()} start={now.season.slug} isMarch={isMarch(today)} />
      <Architecture />
      <RoomsHang />
      <DayInSeason />
      <DiningBand />
      <TravelTeaser />
      <Invitation />
    </>
  );
}
