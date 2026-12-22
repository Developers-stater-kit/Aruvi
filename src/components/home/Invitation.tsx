import { home, navigation } from "@/data/data-constant";
import type { ImageId } from "@/types/content";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { BookingBar } from "./BookingBar";
import s from "./Invitation.module.css";

/** "Which season do you need?" Overlook under the green veil, with the booking bar. */
export function Invitation() {
  const { invitation } = home;
  return (
    <section className={s.section} data-tone="dark" aria-labelledby="home-invitation">
      <Picture id={invitation.image as ImageId} sizes="100vw" focal={{ desktop: "50% 40%", mobile: "50% 50%" }} className={s.picture} />
      <div className={s.veil} aria-hidden="true" />
      <h2 id="home-invitation" className={s.title}>
        {invitation.title}
      </h2>
      <BookingBar className={s.bar} />
      <Button href={navigation.checkDates.href} className={s.button}>
        {navigation.checkDates.label}
      </Button>
    </section>
  );
}
