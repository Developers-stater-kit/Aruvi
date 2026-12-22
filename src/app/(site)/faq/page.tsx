import type { Metadata } from "next";
import { faqPage } from "@/data/data-constant";
import { RowsPage } from "@/components/layout/RowsPage";

export const metadata: Metadata = {
  title: "Questions",
  description: faqPage.intro,
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return <RowsPage title={faqPage.title} intro={faqPage.intro} items={faqPage.items} links={faqPage.links} />;
}