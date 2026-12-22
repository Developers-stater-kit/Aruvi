import Link from "next/link";
import s from "./ThreeNotes.module.css";

interface Note {
  title: string;
  text: string;
  link?: { label: string; href: string };
}

/** Three short notes in columns (Dining, Getting here); stacked on small screens. */
export function ThreeNotes({ notes, size = "s" }: { notes: Note[]; size?: "s" | "m" }) {
  return (
    <section className={s.notes} data-size={size}>
      {notes.map((note) => (
        <div key={note.title} className={s.note}>
          <h2 className={s.title}>{note.title}</h2>
          <p className={s.text}>
            {note.text}
            {note.link ? (
              <>
                {" "}
                <Link href={note.link.href} className={s.link}>
                  {note.link.label}
                </Link>
              </>
            ) : null}
          </p>
        </div>
      ))}
    </section>
  );
}
