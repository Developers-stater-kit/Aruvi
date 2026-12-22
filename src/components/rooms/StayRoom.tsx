import Link from "next/link";
import { stay } from "@/data/data-constant";
import type { Room } from "@/types/content";
import { SteppedEdge } from "@/components/brand/SteppedEdge";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { bookingHref } from "@/lib/booking/url";
import { cx, formatINR } from "@/lib/format";
import { lowestRate } from "@/lib/season";
import { RoomImage } from "./RoomImage";
import s from "./StayRoom.module.css";

export type StayRoomLayout = "left" | "right" | "band";

const BAND_EDGE = {
  stroke: 2,
  shape: { width: 1440, height: 980, t: 60, levels: [[480, 330], [1000, 560], [1440, 610]] as const },
};

const SIZES: Record<StayRoomLayout, string> = {
  left: "(max-width: 699px) 100vw, (max-width: 1199px) 460px, 840px",
  right: "(max-width: 699px) 100vw, (max-width: 1199px) 460px, 700px",
  band: "(max-width: 699px) 100vw, (max-width: 1199px) 100vw, 1000px",
};

/** One room on /stay (2.4): Stream left, Grove right, Long on a forest band. */
export function StayRoom({ room, layout }: { room: Room; layout: StayRoomLayout }) {
  const band = layout === "band";
  const price = formatINR(lowestRate(room.slug));
  const headingId = `stay-${room.slug}`;
  const facts: [string, string][] = [
    [stay.factLabels.size, room.size],
    [stay.factLabels.beds, room.bedsStay],
    [stay.factLabels.sleeps, room.sleeps],
    [stay.factLabels.view, room.view],
  ];

  return (
    <section className={cx(s.row, s[layout])} aria-labelledby={headingId}>
      <Link href={`/stay/${room.slug}`} className={s.media} tabIndex={-1} aria-hidden="true">
        <RoomImage room={room} sizes={SIZES[layout]} className={s.picture} preload={layout === "left"} />
      </Link>
      {band ? <SteppedEdge desktop={BAND_EDGE} fill="forest" line="clay" className={s.edge} /> : null}
      <div className={s.copy}>
        <p className={s.count}>{room.countLabel}</p>
        <div className={s.head}>
          <h2 id={headingId} className={s.name}>
            {room.name}
          </h2>
          <span className={s.priceShort}>{price}</span>
        </div>
        <p className={s.summary}>{room.summary}</p>
        <dl className={s.facts}>
          {facts.map(([label, value]) => (
            <div key={label} className={cx(s.fact, label === stay.factLabels.view && s.view)}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className={s.price}>
          <span className={s.amount}>{price}</span> {stay.priceSuffix}
        </p>
        <div className={s.actions}>
          <Button href={`/stay/${room.slug}`} tone={band ? "laterite" : "charcoal"} className={s.see}>
            {stay.seeRoom}
          </Button>
          <TextLink href={bookingHref({ room: room.slug })} tone={band ? "dark" : "light"} className={s.check}>
            {stay.checkDates}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
