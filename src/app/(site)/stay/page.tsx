import type { Metadata } from "next";
import { rooms, stay } from "@/data/data-constant";
import type { Room } from "@/types/content";
import { PageIntro } from "@/components/layout/PageIntro";
import { HousePlan } from "@/components/rooms/HousePlan";
import { PriceTable } from "@/components/rooms/PriceTable";
import { StayRoom, type StayRoomLayout } from "@/components/rooms/StayRoom";
import s from "./stay.module.css";

export const metadata: Metadata = {
  title: "Rooms",
  description: stay.intro,
  alternates: { canonical: "/stay" },
};

const LAYOUTS: StayRoomLayout[] = ["left", "right", "band"];

/** Stay, handoff 2.4: compare the three rooms and choose one. */
export default function StayPage() {
  return (
    <>
      <PageIntro title={stay.title} titleMobile={stay.titleMobile} intro={stay.intro} introMobile={stay.introMobile} />
      {(rooms as Room[]).map((room, i) => (
        <StayRoom key={room.slug} room={room} layout={LAYOUTS[i]} />
      ))}
      <section className={s.plan}>
        <HousePlan headingId="stay-plan" title={stay.plan.title} />
      </section>
      <PriceTable />
    </>
  );
}
