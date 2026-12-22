"use client";

import { useEffect } from "react";
import { errorPages } from "@/data/data-constant";
import { Button } from "@/components/ui/Button";
import s from "./error.module.css";

/** Error boundary for site pages. The header and footer stay in place. */
export default function SiteError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const page = errorPages.error;
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className={s.page}>
      <h1 className={s.title}>{page.title}</h1>
      <div className={s.actions}>
        <Button onClick={() => retry()}>{page.retry}</Button>
        <Button href={page.home.href} tone="outline-dark">
          {page.home.label}
        </Button>
      </div>
    </section>
  );
}
