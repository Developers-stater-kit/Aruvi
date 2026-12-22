"use client";

import { bookingCopy, bookingRules } from "@/data/data-constant";
import type { Room } from "@/types/content";
import { nearestFreeDates, roomsFreeForStay, type DateOption } from "@/lib/availability";
import { roomList, roomStatus, type RoomStatus } from "@/lib/booking/rules";
import { formatRange } from "@/lib/dates";
import { cx, fill, formatINR, guestsText, nightsText } from "@/lib/format";
import { priceNights } from "@/lib/pricing";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { useBooking } from "./BookingProvider";
import { StepTitle } from "./StepTitle";
import s from "./StepRoom.module.css";
import st from "./steps.module.css";

const copy = bookingCopy.room;

function DateChoices({ options, onPick }: { options: DateOption[]; onPick: (o: DateOption) => void }) {
  return (
    <span className={s.choices}>
      {options.map((o) => (
        <button key={o.arrive} type="button" className={st.inlineButton} onClick={() => onPick(o)}>
          {formatRange(o.arrive, o.leave)}
        </button>
      ))}
    </span>
  );
}

/** Step 2, rooms free on the chosen dates (6.3, 6.7). */
export function StepRoom() {
  const { state, dispatch, go, bounds } = useBooking();
  const { arrive, leave } = state;
  if (!arrive || !leave) return null;

  const pickDates = (o: DateOption) => {
    dispatch({ type: "set-dates", arrive: o.arrive, leave: o.leave });
    go("room");
  };

  const rows = roomList
    .map((room) => ({ room, status: roomStatus(room, state) as RoomStatus }))
    .sort((a, b) => Number(a.status === "sold-out") - Number(b.status === "sold-out"));
  const nothingFree = rows.every((r) => r.status === "sold-out");
  const nights = priceNights(roomList[0].slug, arrive, leave).length;
  const lost = state.notice?.kind === "room-no-longer-free" ? roomList.find((r) => r.slug === (state.notice as { room: string }).room) : null;

  const row = ({ room, status }: { room: Room; status: RoomStatus }) => {
    const prices = priceNights(room.slug, arrive, leave);
    const total = prices.reduce((sum, n) => sum + n.rate, 0) * state.rooms;
    const mixed = new Set(prices.map((n) => n.rate)).size > 1;
    const average = Math.round(prices.reduce((sum, n) => sum + n.rate, 0) / prices.length);
    const left = roomsFreeForStay(room.slug, arrive, leave);
    const chosen = state.room === room.slug;
    const nearest = status === "sold-out" ? nearestFreeDates(room.slug, arrive, leave, state.rooms, bounds, 2) : [];

    return (
      <li key={room.slug} className={cx(s.row, status === "sold-out" && s.soldOut)}>
        <Picture id={room.card} sizes="(max-width: 699px) 100vw, 300px" className={s.picture} />
        <div className={s.info}>
          <h2 className={s.name}>{room.name}</h2>
          <p>{room.bookingFacts}</p>
          <p className={s.small}>{copy.terms}</p>
          {status !== "sold-out" && left <= bookingRules.showRoomsLeftAt ? (
            <p className={s.left}>{left === 1 ? copy.roomLeft : fill(copy.roomsLeft, { n: left })}</p>
          ) : null}
          {status === "too-small" ? (
            <p className={s.small}>{fill(copy.tooSmallHint, { room: room.name, sleeps: room.sleeps })}</p>
          ) : null}
          {status === "sold-out" && nearest.length ? (
            <p className={s.small}>
              {fill(copy.nearest, { dates: "" })}
              <DateChoices options={nearest} onPick={pickDates} />
            </p>
          ) : null}
        </div>
        <div className={s.price}>
          {status === "sold-out" ? (
            <p className={s.full}>{copy.soldOut}</p>
          ) : (
            <>
              {mixed ? (
                <p className={s.mixed}>{fill(copy.mixedSeasons, { price: formatINR(average) })}</p>
              ) : (
                <p>
                  <span className={s.rate}>{formatINR(prices[0].rate)}</span>
                  <span className={s.small}> {copy.perNight}</span>
                </p>
              )}
              <p className={s.small}>{fill(copy.forNights, { total: formatINR(total), nights: nightsText(nights) })}</p>
              <Button
                size={48}
                className={s.choose}
                tone={chosen ? "charcoal" : "laterite"}
                disabled={status === "too-small"}
                aria-pressed={chosen}
                aria-label={status === "too-small" ? undefined : `${chosen ? copy.chosen : copy.choose}, ${room.name}`}
                onClick={() => dispatch({ type: "choose-room", room: room.slug })}
              >
                {status === "too-small" ? copy.tooSmall : chosen ? copy.chosen : copy.choose}
              </Button>
            </>
          )}
        </div>
      </li>
    );
  };

  const nearby = nothingFree ? nearestFreeDates(null, arrive, leave, state.rooms, bounds, 3) : [];

  return (
    <div className={st.step}>
      <StepTitle>{copy.title}</StepTitle>
      <p className={s.stay}>
        {formatRange(arrive, leave)}, {guestsText(state.adults, state.children)}
        {state.rooms > 1 ? `, ${state.rooms} rooms` : ""}
      </p>
      {lost ? <p className={st.notice}>{fill(copy.noLongerFree, { room: lost.name })}</p> : null}
      {nothingFree ? (
        <div className={st.notice}>
          <p>{copy.nothingFree}</p>
          {nearby.length ? (
            <p>
              {copy.tryDates}: <DateChoices options={nearby} onPick={pickDates} />
            </p>
          ) : null}
        </div>
      ) : null}
      <ul className={s.list}>{rows.map(row)}</ul>
      <div className={st.actions}>
        <button type="button" className={st.back} onClick={() => go("dates")}>
          {bookingCopy.back}
        </button>
      </div>
    </div>
  );
}
