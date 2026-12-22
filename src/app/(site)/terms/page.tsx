import type { Metadata } from "next";
import { termsPage } from "@/data/data-constant";
import { RowsPage } from "@/components/layout/RowsPage";

export const metadata: Metadata = {
  title: "Terms",
  description: termsPage.intro,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <RowsPage title={termsPage.title} intro={termsPage.intro} items={termsPage.items} small />;
}