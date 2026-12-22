import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "@/lib/format";
import s from "./Button.module.css";

export type ButtonTone = "laterite" | "charcoal" | "ivory" | "outline" | "outline-dark";
export type ButtonSize = 52 | 48 | 44;

interface BaseProps {
  children: ReactNode;
  tone?: ButtonTone;
  size?: ButtonSize;
  wide?: boolean;
  className?: string;
}

type LinkButtonProps = BaseProps & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className">;
type ActionButtonProps = BaseProps & { href?: undefined } & Omit<ComponentProps<"button">, "className">;

/**
 * Button, handoff 3.6 and 8.4. A link when it navigates, a button when it acts.
 * Square, 17 px medium, 52 px high by default. Hover darkens in 200 ms (M5a),
 * press moves 1 px down in 80 ms (M5b).
 */
export function Button(props: LinkButtonProps | ActionButtonProps) {
  const { children, tone = "laterite", size = 52, wide = false, className, ...rest } = props;
  const classes = cx(s.button, s[tone], s[`h${size}`], wide && s.wide, className);
  if (typeof props.href === "string") {
    const { href, ...linkRest } = rest as Omit<LinkButtonProps, keyof BaseProps>;
    return (
      <Link href={href} className={classes} data-btn="" {...linkRest}>
        {children}
      </Link>
    );
  }
  const buttonRest = rest as Omit<ActionButtonProps, keyof BaseProps>;
  return (
    <button type="button" className={classes} data-btn="" {...buttonRest}>
      {children}
    </button>
  );
}
