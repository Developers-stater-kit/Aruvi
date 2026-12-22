"use client";

import { preferences as copy } from "@/data/data-constant";
import { useBooking } from "./BookingProvider";
import s from "./StepExtras.module.css";

/**
 * Preferences under the extras (6.4): food, step-free Room 1 (Stream Room
 * only) and bed (Grove Room only). Nothing is ticked to begin with.
 */
export function PreferencesForm() {
  const { state, dispatch } = useBooking();
  const { food, stepFree, bed } = state.preferences;
  const toggleFood = (item: string) =>
    dispatch({ type: "preferences", value: { food: food.includes(item) ? food.filter((f) => f !== item) : [...food, item] } });

  return (
    <section className={s.prefs} aria-labelledby="prefs-title">
      <h2 id="prefs-title" className={s.prefsTitle}>
        {copy.title}
      </h2>
      <fieldset className={s.group}>
        <legend className={s.legend}>{copy.foodLabel}</legend>
        <div className={s.options}>
          {copy.food.map((item) => (
            <label key={item} className={s.check}>
              <input type="checkbox" checked={food.includes(item)} onChange={() => toggleFood(item)} />
              {item}
            </label>
          ))}
        </div>
      </fieldset>
      {state.room === copy.stepFree.room ? (
        <label className={s.check}>
          <input
            type="checkbox"
            checked={stepFree}
            aria-describedby="step-free-hint"
            onChange={(e) => dispatch({ type: "preferences", value: { stepFree: e.target.checked } })}
          />
          <span>
            {copy.stepFree.label}
            <span id="step-free-hint" className={s.hint}>
              {copy.stepFree.hint}
            </span>
          </span>
        </label>
      ) : null}
      {state.room === copy.bed.room ? (
        <fieldset className={s.group}>
          <legend className={s.legend}>{copy.bed.label}</legend>
          <div className={s.options}>
            {copy.bed.options.map((option) => (
              <label key={option} className={s.check}>
                <input
                  type="radio"
                  name="bed"
                  checked={bed === option}
                  onChange={() => dispatch({ type: "preferences", value: { bed: option } })}
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
    </section>
  );
}
