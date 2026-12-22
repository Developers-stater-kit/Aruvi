import type { Metadata } from "next";
import { privacyPage } from "@/data/data-constant";
import { RowsPage } from "@/components/layout/RowsPage";

export const metadata: Metadata = {
  title: "Privacy",
  description: privacyPage.intro,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <RowsPage title={privacyPage.title} intro={privacyPage.intro} items={privacyPage.items} small />;
}