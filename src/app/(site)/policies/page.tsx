import type { Metadata } from "next";
import { policiesPage } from "@/data/data-constant";
import { RowsPage } from "@/components/layout/RowsPage";

export const metadata: Metadata = {
  title: "Policies",
  description: policiesPage.intro,
  alternates: { canonical: "/policies" },
};

export default function PoliciesPage() {
  return <RowsPage title={policiesPage.title} intro={policiesPage.intro} items={policiesPage.items} links={policiesPage.links} />;
}