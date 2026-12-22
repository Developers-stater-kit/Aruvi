import { ViewTransition } from "react";
import type { Room } from "@/types/content";
import { Picture } from "@/components/ui/Picture";

interface RoomImageProps {
  room: Room;
  sizes: string;
  className?: string;
  preload?: boolean;
}

/** Name shared by a room's card picture and its gallery, for M3. */
export function roomTransitionName(room: Room): string {
  return `room-${room.slug}`;
}

/**
 * A room's card picture. Pressing the card grows this picture into the room
 * page gallery (M3, 560 ms). Where the browser cannot, the page loads normally.
 */
export function RoomImage({ room, sizes, className, preload }: RoomImageProps) {
  return (
    <ViewTransition name={roomTransitionName(room)} share="room-morph" default="none">
      <Picture id={room.card} sizes={sizes} className={className} preload={preload} />
    </ViewTransition>
  );
}
