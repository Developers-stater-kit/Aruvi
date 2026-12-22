"use client";

import { bookingCopy, carDirections } from "@/data/data-constant";
import type { ImageId } from "@/types/content";
import { extrasOffered } from "@/lib/booking/rules";
import { cx, formatINR } from "@/lib/format";
import { extraList, type CarDirection, type ExtraRecord } from "@/lib/pricing";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { useBooking } from "./BookingProvider";
import { PreferencesForm } from "./PreferencesForm";
import { StepTitle } from "./StepTitle";
import { usePrimaryAction } from "./usePrimaryAction";
import s from "./StepExtras.module.css";
import st from "./steps.module.css";

const copy = bookingCopy.extras;

function priceLabel(extra: ExtraRecord): string {
  if (extra.price === 0) return copy.included;
  return extra.unit === "person" ? `${formatINR(extra.price)} ${copy.each}` : formatINR(extra.price);
}

/** Step 3, extras and preferences (6.4). Everything starts off (A8). */
export function StepExtras() {
  const { state, dispatch, go } = useBooking();
  const primary = usePrimaryAction();
  const offered = extrasOffered(state.arrive, state.leave);
  const someHidden = offered.length < extraList.length;
  const car = state.extras.find((x) => x.id === "airport-car");

  return (
    <div className={st.step}>
      <StepTitle>{copy.title}</StepTitle>
      <ul className={s.list}>
        {offered.map((extra) => {
          const on = state.extras.some((x) => x.id === extra.id);
          return (
            <li key={extra.id} className={s.row}>
              <Picture id={extra.image as ImageId} sizes="(max-width: 699px) 96px, 220px" className={s.picture} />
              <div className={s.text}>
                <h2 className={s.name}>{extra.name}</h2>
                <p className={s.small}>{extra.text}</p>
              </div>
              <p className={s.price}>{priceLabel(extra)}</p>
              <button
                type="button"
                className={cx(s.toggle, on && s.on)}
                aria-pressed={on}
                aria-label={`${extra.name}, ${on ? copy.added : copy.add}`}
                onClick={() => dispatch({ type: "toggle-extra", id: extra.id })}
              >
                {on ? copy.added : copy.add}
              </button>
              {extra.id === "airport-car" && car ? (
                <fieldset className={s.directions}>
                  <legend className="visually-hidden">{extra.name}</legend>
                  {carDirections.map((d) => (
                    <label key={d.id} className={s.radio}>
                      <input
                        type="radio"
                        name="car-direction"
                        value={d.id}
                        checked={(car.direction ?? "arriving") === d.id}
                        onChange={() => dispatch({ type: "car-direction", direction: d.id as CarDirection })}
                      />
                      {d.label}
                    </label>
                  ))}
                </fieldset>
              ) : null}
            </li>
          );
        })}
      </ul>
      {someHidden ? <p className={s.small}>{copy.noneInSeason}</p> : null}
      <PreferencesForm />
      <div className={st.actions}>
        {primary ? (
          <Button className={st.desktopOnly} onClick={primary.run}>
            {primary.label}
          </Button>
        ) : null}
        <button type="button" className={st.back} onClick={() => go("room")}>
          {bookingCopy.back}
        </button>
      </div>
    </div>
  );
}
