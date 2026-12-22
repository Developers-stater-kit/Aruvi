import type { RoomSlug } from "@/types/content";
import type { ISODate } from "@/lib/dates";
import type { ExtraSelection } from "@/lib/pricing";
import type { GuestValues } from "@/lib/validation";

export type StepId = "dates" | "room" | "extras" | "details" | "done";
export const STEP_ORDER: StepId[] = ["dates", "room", "extras", "details", "done"];

export interface Preferences {
  food: string[];
  stepFree: boolean;
  bed: string | null;
}

export type BookingNotice =
  | { kind: "room-no-longer-free"; room: RoomSlug }
  | { kind: "session-lost" }
  | { kind: "range-full"; until: ISODate }
  | { kind: "too-long" }
  | null;

/** Booking state, handoff 8.6. Prices are never stored here. */
export interface BookingState {
  step: StepId;
  arrive: ISODate | null;
  leave: ISODate | null;
  adults: number;
  children: number;
  rooms: number;
  room: RoomSlug | null;
  /** The guest came from a room page, so the room may be shown before step 2 (A9). */
  roomFromPage: boolean;
  extras: ExtraSelection[];
  preferences: Preferences;
  /** Memory only: never stored, never put in the address (6.8). */
  guest: GuestValues;
  reference: string | null;
  notice: BookingNotice;
  /** Season wished for from the dial, used to open the calendar (2.2). */
  seasonHint: string | null;
}

/** The part that may be kept in session storage. Guest details may not. */
export type StoredBooking = Pick<
  BookingState,
  "arrive" | "leave" | "adults" | "children" | "rooms" | "room" | "roomFromPage" | "extras" | "preferences" | "reference"
> & { step: StepId };
