import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/format";
import s from "./TextLink.module.css";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  /** "light" for laterite on ivory or limestone, "dark" for ivory on forest. */
  tone?: "light" | "dark" | "plain";
  className?: string;
}

/** Text link, handoff 3.6: 17 px medium, 1 px underline 6 px below, 44 px high. */
export function TextLink({ href, children, tone = "light", className }: TextLinkProps) {
  return (
    <Link href={href} className={cx(s.link, s[tone], className)}>
      {children}
    </Link>
  );
}
