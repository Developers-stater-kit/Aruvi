import type { ReactNode } from "react";
import { cx } from "@/lib/format";
import s from "./PageIntro.module.css";

interface PageIntroProps {
  title: string;
  /** Shorter title for mobile, if the copy gives one. */
  titleMobile?: string;
  intro?: ReactNode;
  introMobile?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/**
 * Page intro used on Stay, Seasons, Getting here and others:
 * H1 84 and text in columns 7:4 on desktop, stacked below (3.4).
 */
export function PageIntro({ title, titleMobile, intro, introMobile, children, className }: PageIntroProps) {
  return (
    <section className={cx(s.intro, className)}>
      <h1 className={s.title}>
        {titleMobile ? (
          <>
            <span className={s.wide}>{title}</span>
            <span className={s.narrow}>{titleMobile}</span>
          </>
        ) : (
          title
        )}
      </h1>
      {intro || children ? (
        <div className={s.side}>
          {intro ? (
            <p className={s.text}>
              {introMobile ? (
                <>
                  <span className={s.wide}>{intro}</span>
                  <span className={s.narrow}>{introMobile}</span>
                </>
              ) : (
                intro
              )}
            </p>
          ) : null}
          {children}
        </div>
      ) : null}
    </section>
  );
}
