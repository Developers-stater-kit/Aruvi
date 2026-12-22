import type { Metadata } from "next";
import { contact } from "@/data/data-constant";
import { ContactForm } from "@/components/contact/ContactForm";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import s from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: contact.intro,
  alternates: { canonical: "/contact" },
};

/**
 * Contact, handoff 2.14. Phone, WhatsApp and email are placeholders (U) and are
 * shown as written, not as links, because there is no real number to call.
 */
export default function ContactPage() {
  return (
    <section className={s.page}>
      <div className={s.side}>
        <h1 className={s.title}>{contact.title}</h1>
        <p className={s.intro}>{contact.intro}</p>
        <dl className={s.rows}>
          {contact.rows.map((row) => (
            <div key={row.label} className={s.row}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
        <div className={s.links}>
          <Button href={contact.bookInstead.href} tone="outline-dark">
            {contact.bookInstead.label}
          </Button>
          <TextLink href={contact.faqLink.href}>{contact.faqLink.label}</TextLink>
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
