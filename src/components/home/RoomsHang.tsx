import Link from "next/link";
import { home, rooms } from "@/data/data-constant";
import type { Room } from "@/types/content";
import { SteppedEdge } from "@/components/brand/SteppedEdge";
import { Button } from "@/components/ui/Button";
import { RoomImage } from "@/components/rooms/RoomImage";
import { formatINR } from "@/lib/format";
import { lowestRate } from "@/lib/season";
import s from "./RoomsHang.module.css";

const LINE = {
  stroke: 4,
  shape: { width: 1440, height: 300, t: 16, levels: [[540, 110], [950, 180], [1440, 250]] as const },
};

const SIZES = [
  "(max-width: 699px) 100vw, (max-width: 1199px) 90vw, 460px",
  "(max-width: 699px) 95vw, (max-width: 1199px) 45vw, 360px",
  "(max-width: 699px) 90vw, (max-width: 1199px) 45vw, 400px",
];

/** "Twelve rooms, three kinds": three cards hanging from the stepped line (2.3). */
export function RoomsHang() {
  const { rooms: copy } = home;
  return (
    <section className={s.section} aria-labelledby="home-rooms">
      <SteppedEdge desktop={LINE} line="laterite" className={s.line} />
      <h2 id="home-rooms" className={s.title}>
        {copy.title}
      </h2>
      <ul className={s.cards}>
        {(rooms as Room[]).map((room, i) => {
          const price = formatINR(lowestRate(room.slug));
          return (
            <li key={room.slug} className={s.card}>
              <Link href={`/stay/${room.slug}`} className={s.link}>
                <RoomImage room={room} sizes={SIZES[i]} className={s.image} />
                <span className={s.head}>
                  <span className={s.name}>{room.name}</span>
                  <span className={s.priceShort}>
                    <span className={s.from}>{copy.fromLabel} </span>
                    {price}
                  </span>
                </span>
                <span className={s.line1}>{room.homeLine}</span>
                <span className={s.line2}>{room.homeTabletLine}</span>
                <span className={s.price}>
                  {copy.fromLabel} {price} {copy.perNight}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className={s.foot}>
        <Button href={copy.cta.href} tone="charcoal">
          {copy.cta.label}
        </Button>
        <p>
          <span className={s.noteLong}>{copy.note}</span>
          <span className={s.noteShort}>{copy.noteMobile}</span>
        </p>
      </div>
    </section>
  );
}
