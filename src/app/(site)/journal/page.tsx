import type { Metadata } from "next";
import { articles, journalPage } from "@/data/data-constant";
import type { Article } from "@/types/content";
import { StoryCard } from "@/components/journal/StoryCard";
import { StoryPair } from "@/components/journal/StoryPair";
import s from "./journal.module.css";

export const metadata: Metadata = {
  title: "Journal",
  description: "Slow reading from Aruvi House: the monsoon, ripe coffee and laterite walls.",
  alternates: { canonical: "/journal" },
};

/** Journal, handoff 2.12. Stories are not written yet (U4). */
export default function JournalPage() {
  const [lead, ...rest] = articles as Article[];
  return (
    <>
      <h1 className={s.title}>{journalPage.title}</h1>
      <StoryCard article={lead} layout="lead" />
      <StoryPair stories={rest} />
    </>
  );
}
