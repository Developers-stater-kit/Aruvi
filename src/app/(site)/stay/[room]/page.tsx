import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { images, rooms } from "@/data/data-constant";
import type { ImageAsset, ImageId, Room } from "@/types/content";
import { OtherRooms } from "@/components/rooms/OtherRooms";
import { RoomBody } from "@/components/rooms/RoomBody";
import { RoomGallery } from "@/components/rooms/RoomGallery";

type Params = { room: string };

const allRooms = rooms as Room[];
const findRoom = (slug: string) => allRooms.find((r) => r.slug === slug);

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return allRooms.map((room) => ({ room: room.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const room = findRoom((await params).room);
  if (!room) return {};
  const card = (images as Record<ImageId, ImageAsset>)[room.card];
  return {
    title: room.name,
    description: `${room.summary} ${room.size}, sleeps ${room.sleeps}.`,
    alternates: { canonical: `/stay/${room.slug}` },
    openGraph: { images: [{ url: card.src, width: card.width, height: card.height, alt: card.alt }] },
  };
}

/** Room detail, handoff 2.5. */
export default async function RoomPage({ params }: { params: Promise<Params> }) {
  const room = findRoom((await params).room);
  if (!room) notFound();
  return (
    <>
      <RoomGallery room={room} />
      <RoomBody room={room} />
      <OtherRooms current={room} />
    </>
  );
}
