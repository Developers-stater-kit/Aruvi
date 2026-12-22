import { ViewTransition, type ReactNode } from "react";

/**
 * Page transitions. A template mounts again on every navigation, so the old
 * page leaves (page-exit) and the new one arrives (page-enter); see
 * styles/motion.css. Named pictures inside, like the room morph, keep their
 * own shared transition.
 */
export default function SiteTemplate({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
