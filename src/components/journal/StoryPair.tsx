import type { Article } from "@/types/content";
import { StoryCard } from "./StoryCard";
import s from "./StoryPair.module.css";

/** Two stories side by side, 7:5, the first starting 120 px lower (2.12). */
export function StoryPair({ stories, heading }: { stories: Article[]; heading?: string }) {
  const [first, second] = stories;
  return (
    <section className={s.pair} aria-label={heading ?? "More stories"}>
      {heading ? <h2 className={s.heading}>{heading}</h2> : null}
      {first ? <StoryCard article={first} layout="pairFirst" as={heading ? "h3" : "h2"} /> : null}
      {second ? <StoryCard article={second} layout="pairSecond" as={heading ? "h3" : "h2"} /> : null}
    </section>
  );
}
