"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import { site } from "@/data/data-constant";
import { todayIn, type ISODate } from "@/lib/dates";
import { quote as makeQuote, type Quote } from "@/lib/pricing";
import { bookingFromAddress } from "@/lib/booking/init";
import { bookingReducer, initialBooking, toStored, type BookingAction } from "@/lib/booking/reducer";
import { activeExtras, calendarBounds, datesReady } from "@/lib/booking/rules";
import { clearStoredBooking, readStoredBooking, writeStoredBooking } from "@/lib/booking/storage";
import type { BookingState, StepId } from "@/lib/booking/types";

interface BookingContextValue {
  state: BookingState;
  dispatch: (action: BookingAction) => void;
  go: (step: StepId) => void;
  restart: () => void;
  ready: boolean;
  today: ISODate;
  bounds: { min: ISODate; max: ISODate };
  /** Present once dates and a room are chosen. Never stored (8.6). */
  quote: Quote | null;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue {
  const value = useContext(BookingContext);
  if (!value) throw new Error("useBooking must be used inside BookingProvider");
  return value;
}

function stepInAddress(): string | null {
  return new URLSearchParams(window.location.search).get("step");
}

/**
 * Holds the booking for /book. The step lives in the address (/book?step=room)
 * so the browser's Back button moves between steps (6.8). Guest details are
 * kept in memory only.
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, undefined, initialBooking);
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState<ISODate>(() => todayIn(site.timeZone));
  const fromHistory = useRef(false);
  const started = useRef(false);

  // Read the address and this visit's storage once, in the browser. The guard
  // matters because the address is rewritten below (and Strict Mode runs effects twice).
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const now = todayIn(site.timeZone);
    const start = bookingFromAddress(new URLSearchParams(window.location.search), readStoredBooking(), now);
    setToday(now);
    dispatch({ type: "init", state: start });
    window.history.replaceState(window.history.state, "", `/book?step=${start.step}`);
    setReady(true);
  }, []);

  // Browser Back and Forward move between steps.
  useEffect(() => {
    const onPop = () => {
      const step = stepInAddress();
      fromHistory.current = true;
      dispatch({ type: "go", step: (step as StepId) ?? "dates" });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Keep the address in step with the state.
  useEffect(() => {
    if (!ready) return;
    const inAddress = stepInAddress();
    if (inAddress === state.step) {
      fromHistory.current = false;
      return;
    }
    const url = `/book?step=${state.step}`;
    if (fromHistory.current) window.history.replaceState(window.history.state, "", url);
    else window.history.pushState(window.history.state, "", url);
    fromHistory.current = false;
  }, [ready, state.step]);

  // Dates, guests, room and extras are kept for this visit; guest details are not.
  useEffect(() => {
    if (ready) writeStoredBooking(toStored(state));
  }, [ready, state]);

  const go = useCallback((step: StepId) => dispatch({ type: "go", step }), []);
  const restart = useCallback(() => {
    clearStoredBooking();
    dispatch({ type: "restart" });
  }, []);

  const quote = useMemo(() => {
    if (!state.room || !datesReady(state) || !state.arrive || !state.leave) return null;
    return makeQuote({
      room: state.room,
      arrive: state.arrive,
      leave: state.leave,
      rooms: state.rooms,
      adults: state.adults,
      children: state.children,
      extras: activeExtras(state),
    });
  }, [state]);

  const bounds = useMemo(() => calendarBounds(today), [today]);

  const value = useMemo(
    () => ({ state, dispatch, go, restart, ready, today, bounds, quote }),
    [state, go, restart, ready, today, bounds, quote],
  );
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
