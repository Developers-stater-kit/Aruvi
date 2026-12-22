import { roomPage } from "@/data/data-constant";
import type { Room } from "@/types/content";
import { Picture } from "@/components/ui/Picture";
import { FloorPlan } from "./FloorPlan";
import { RoomPanel } from "./RoomPanel";
import s from "./RoomBody.module.css";

/**
 * Room page body (2.5): opening line, four facts, in the room, floor plan,
 * good to know, and the booking panel in the right column.
 */
export function RoomBody({ room }: { room: Room }) {
  const facts: { label: string; value: string; short: string }[] = [
    { label: roomPage.facts.size, value: room.size, short: room.size },
    { label: roomPage.facts.sleeps, value: room.sleeps, short: room.sleepsShort },
    { label: roomPage.facts.bed, value: room.bedFact, short: room.bedShort },
    { label: roomPage.facts.rooms, value: room.roomNumbers, short: room.roomNumbers },
  ];
  const second = room.gallery[1];

  return (
    <div className={s.body}>
      <div className={s.main}>
        <p className={s.opening}>{room.openingLine}</p>
        <dl className={s.facts}>
          {facts.map((fact) => (
            <div key={fact.label} className={s.fact}>
              <dt>{fact.label}</dt>
              <dd>
                <span className={s.wide}>{fact.value}</span>
                <span className={s.narrow}>{fact.short}</span>
              </dd>
            </div>
          ))}
        </dl>

        {second ? <Picture id={second.image} sizes="(max-width: 699px) 100vw, 1px" className={s.mobilePicture} /> : null}

        <div className={s.twoCols}>
          <div>
            <h2 className={s.h2}>{roomPage.inTheRoom}</h2>
            <ul className={s.list}>
              {room.features.map((item, i) => (
                <li key={item}>
                  <span className={s.wide}>{item}</span>
                  <span className={s.narrow}>{room.featuresMobile[i] ?? item}</span>
                </li>
              ))}
            </ul>
          </div>
          {room.hasFloorPlan ? <FloorPlan /> : null}
        </div>

        <div className={s.good}>
          <h2 className={s.h2}>{roomPage.goodToKnow}</h2>
          <div className={s.notes}>
            {room.notes.map((note) => (
              <p key={note.title} className={s.wide}>
                <strong>{note.title}</strong> {note.text}
              </p>
            ))}
            {room.notesMobile.map((note) => (
              <p key={note} className={s.narrow}>
                {note}
              </p>
            ))}
          </div>
        </div>
      </div>
      <aside className={s.aside} aria-label="Booking">
        <RoomPanel room={room} />
      </aside>
    </div>
  );
}
