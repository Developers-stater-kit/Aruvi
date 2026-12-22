"use client";
/**
 * Season Dial behaviour, handoff 5.4 and M2. Owns the active season, the
 * text swap (out 150 ms, in 250 ms), picture readiness and the inputs:
 * click, mouse drag across four zones, touch swipe, and arrow/Home/End keys.
 */
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useReducedMotion } from "@/lib/hooks";

const TEXT_OUT_MS = 150;
const SWIPE_MIN = 40;

export function useSeasonDial(count: number, startIndex: number, onChange?: (index: number) => void) {
  const [active, setActive] = useState(startIndex);
  const [shown, setShown] = useState(startIndex);
  const [textPhase, setTextPhase] = useState<"in" | "out">("in");
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set());
  const [picture, setPicture] = useState(startIndex);
  const [announce, setAnnounce] = useState(false);
  const reduced = useReducedMotion();
  const timer = useRef<number | undefined>(undefined);
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeRef = useRef(startIndex);

  const select = useCallback(
    (next: number, focus = false) => {
      const index = Math.max(0, Math.min(count - 1, next));
      if (focus) tabs.current[index]?.focus();
      if (index === activeRef.current) return;
      activeRef.current = index;
      setActive(index);
      onChange?.(index);
    },
    [count, onChange],
  );

  /** Go to a season at once, without movement (start season from the address). */
  const jump = useCallback((index: number) => {
    activeRef.current = index;
    setActive(index);
    setShown(index);
    setPicture(index);
  }, []);

  // Text swap: never queue, always go to the newest choice (4.5.2).
  useEffect(() => {
    if (active === shown) return;
    window.clearTimeout(timer.current);
    setAnnounce(true);
    if (reduced) {
      setShown(active);
      setTextPhase("in");
      return;
    }
    setTextPhase("out");
    timer.current = window.setTimeout(() => {
      setShown(active);
      setTextPhase("in");
    }, TEXT_OUT_MS);
    return () => window.clearTimeout(timer.current);
  }, [active, shown, reduced]);

  // Keep the old picture until the new one has loaded (5.4).
  useEffect(() => {
    if (loaded.has(active)) setPicture(active);
  }, [active, loaded]);

  const markLoaded = useCallback((index: number) => {
    setLoaded((prev) => (prev.has(index) ? prev : new Set(prev).add(index)));
  }, []);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      const keys: Record<string, number> = {
        ArrowLeft: active - 1,
        ArrowRight: active + 1,
        Home: 0,
        End: count - 1,
      };
      if (!(event.key in keys)) return;
      event.preventDefault();
      select(keys[event.key], true);
    },
    [active, count, select],
  );

  const zoneAt = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return Math.floor(((event.clientX - rect.left) / rect.width) * count);
  };

  const pointer = {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === "mouse") {
        if (event.button === 0) select(zoneAt(event));
        return;
      }
      swipe.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === "mouse" && event.buttons === 1) select(zoneAt(event));
    },
    onPointerUp: (event: PointerEvent<HTMLElement>) => {
      const start = swipe.current;
      swipe.current = null;
      if (!start || start.id !== event.pointerId) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) select(active + (dx < 0 ? 1 : -1));
    },
    onPointerCancel: () => {
      swipe.current = null;
    },
  };

  return { active, shown, textPhase, picture, loaded, markLoaded, select, jump, onKeyDown, pointer, tabs, announce, reduced };
}
