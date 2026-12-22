import Link from "next/link";
import { roomPage, rooms } from "@/data/data-constant";
import type { Room } from "@/types/content";
import { formatINR } from "@/lib/format";
import { lowestRate } from "@/lib/season";
import { RoomImage } from "./RoomImage";
import s from "./OtherRooms.module.css";

/** The other two rooms, at the foot of a room page (2.5, section 7). */
export function OtherRooms({ current }: { current: Room }) {
  const others = (rooms as Room[]).filter((r) => r.slug !== current.slug);
  return (
    <section className={s.section} aria-labelledby="other-rooms">
      <h2 id="other-rooms" className="visually-hidden">
        {roomPage.otherRoomsLabel}
      </h2>
      <ul className={s.list}>
        {others.map((room) => (
          <li key={room.slug}>
            <Link href={`/stay/${room.slug}`} className={s.card}>
              <RoomImage room={room} sizes="(max-width: 699px) 120px, 300px" className={s.image} />
              <span className={s.text}>
                <span className={s.name}>{room.name}</span>
                <span>{room.homeTabletLine}</span>
                <span className={s.price}>
                  {roomPage.fromLabel} {formatINR(lowestRate(room.slug))}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
