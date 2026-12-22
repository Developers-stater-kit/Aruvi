import Link from "next/link";
import { footer, site } from "@/data/data-constant";
import { Lockup } from "@/components/brand/Wordmark";
import s from "./SiteFooter.module.css";

/**
 * Footer, handoff 3.6. Forest, columns 5:2:2:3. The fictional-concept notice
 * stays on every page (Q02). Links are 44 px high everywhere (ruling A3).
 */
export function SiteFooter() {
  return (
    <footer className={s.footer} data-tone="dark">
      <div className={s.grid}>
        <div className={s.brand}>
          <Lockup className={s.wordmark} label={site.name} />
          <div lang="ml" className={s.malayalam}>
            {site.nameMalayalam}
          </div>
        </div>
        {footer.columns.map((column) => (
          <div key={column.title} className={s.column}>
            <h2 className={s.title}>{column.title}</h2>
            <ul>
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={s.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <nav aria-label="Footer" className={s.mobileLinks}>
          <ul>
            {footer.mobileLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={s.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={s.bottom}>
        <p id="footer-notice" className={s.notice}>
          <span className={s.noticeFull}>{footer.notice}</span>
          <span className={s.noticeShort}>{footer.noticeMobile}</span>
        </p>
        <ul className={s.legal}>
          {footer.legal.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={s.link}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
