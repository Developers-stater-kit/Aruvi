import type { ReactNode } from "react";
import type { ImageId } from "@/types/content";
import { Picture } from "@/components/ui/Picture";
import { cx } from "@/lib/format";
import s from "./ForestSplit.module.css";

interface ForestSplitProps {
  id?: string;
  image: ImageId;
  focal?: string;
  title: string;
  headingId: string;
  children: ReactNode;
  /** "seasons": 640 picture, gap 90. "travel": 720 picture, padded text. */
  variant?: "seasons" | "travel";
}

/**
 * Picture left, text on forest right: "An honest word about the rain"
 * (Seasons) and "In the rains" (Getting here). Picture on top below 700 px.
 */
export function ForestSplit({ id, image, focal, title, headingId, children, variant = "seasons" }: ForestSplitProps) {
  return (
    <section id={id} className={cx(s.band, s[variant])} data-tone="dark" aria-labelledby={headingId}>
      <Picture
        id={image}
        sizes="(max-width: 699px) 100vw, (max-width: 1199px) 45vw, 720px"
        focal={focal ? { desktop: focal } : undefined}
        className={s.picture}
      />
      <div className={s.copy}>
        <h2 id={headingId} className={s.title}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
