"use client";

import { useEffect, useRef, useState } from "react";
import { bookingCopy } from "@/data/data-constant";
import type { Quote } from "@/lib/pricing";
import { fill } from "@/lib/format";
import { seasonBySlug } from "@/lib/season";

export interface PriceChange {
  message: string;
  /** Changes on every update, to restart the M5h highlight. */
  key: number;
}

/**
 * The total never changes without a message (6.6, 6.7). When new nights fall
 * in another season the message names it; otherwise it is general.
 */
export function usePriceChange(quote: Quote | null): PriceChange | null {
  const previous = useRef<Quote | null>(null);
  const [change, setChange] = useState<PriceChange | null>(null);

  useEffect(() => {
    // Compare with the last real total, so going back to change dates still counts.
    const before = previous.current;
    if (!quote) return;
    previous.current = quote;
    if (!before || before.total === quote.total) return;
    const added = quote.seasons.find((x) => !before.seasons.includes(x));
    const message = added
      ? fill(bookingCopy.summary.priceUpdated, { season: seasonBySlug(added).name.toLowerCase() })
      : bookingCopy.summary.priceChanged;
    setChange((c) => ({ message, key: (c?.key ?? 0) + 1 }));
  }, [quote]);

  return change;
}
