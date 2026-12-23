/**
 * Asset manifest, handoff section 9.1. Every picture is a concept render of a
 * fictional house, not a photograph. Files are WebP masters made by
 * `npm run assets` from assets/source/images.
 */

/** @type {Record<import('@/types/content').ImageId, import('@/types/content').ImageAsset>} */
export const images = {
  hero: {
    src: "/images/hero.webp",
    width: 1344,
    height: 756,
    alt: "Veranda with timber posts, looking along the stream",
    focal: { desktop: "50% 40%", mobile: "58% 50%" },
  },
  heroP: {
    src: "/images/heroP.webp",
    width: 832,
    height: 1248,
    alt: "Veranda with timber posts, looking along the stream",
    focal: { desktop: "60% 50%", mobile: "60% 50%" },
  },
  facade: {
    src: "/images/facade.webp",
    width: 1344,
    height: 756,
    alt: "The house at dusk from across the stream, windows lit",
    focal: { desktop: "60% 50%", mobile: "30% 50%" },
  },
  first: {
    src: "/images/first.webp",
    width: 1344,
    height: 756,
    alt: "The house under cool dusk cloud cover beside the stream",
    focal: { desktop: "50% 45%", mobile: "42% 45%" },
  },
  monsoon: {
    src: "/images/monsoon.webp",
    width: 1344,
    height: 756,
    alt: "Monsoon rain dripping from the veranda eaves beside the swollen brown stream",
    focal: { desktop: "50% 45%", mobile: "55% 45%" },
  },
  post: {
    src: "/images/post.webp",
    width: 1344,
    height: 756,
    alt: "The house after the monsoon, stream clear and hills green",
    focal: { desktop: "50% 45%", mobile: "42% 45%" },
  },
  dry: {
    src: "/images/dry.webp",
    width: 1344,
    height: 756,
    alt: "Coffee estate path in golden dry-season morning light",
    focal: { desktop: "50% 50%", mobile: "50% 50%" },
  },
  roomA: {
    src: "/images/roomA.webp",
    width: 1344,
    height: 756,
    alt: "Stream Room with an oxide red floor and the garden outside",
    focal: { desktop: "50% 50%", mobile: "50% 50%" },
  },
  roomA2: {
    src: "/images/roomA2.webp",
    width: 1088,
    height: 612,
    alt: "Stream Room bed beside the laterite wall and open garden shutter",
    focal: { desktop: "50% 50%", mobile: "50% 50%" },
  },
  roomB: {
    src: "/images/roomB.webp",
    width: 1344,
    height: 756,
    alt: "Grove Room with a laterite wall and window seat",
    focal: { desktop: "50% 50%", mobile: "50% 50%" },
  },
  roomC: {
    src: "/images/roomC.webp",
    width: 1344,
    height: 756,
    alt: "Long Room with a timber floor and two cane chairs",
    focal: { desktop: "50% 50%", mobile: "50% 50%" },
  },
  dining: {
    src: "/images/dining.webp",
    width: 1344,
    height: 756,
    alt: "The long table on the veranda, set for dinner",
    focal: { desktop: "50% 55%", mobile: "45% 55%" },
  },
  meal: {
    src: "/images/meal.webp",
    width: 1344,
    height: 756,
    alt: "Rice and curries on a banana leaf",
    focal: { desktop: "50% 60%", mobile: "42% 50%" },
  },
  path: {
    src: "/images/path.webp",
    width: 1344,
    height: 756,
    alt: "Path between coffee plants under tall palms",
    focal: { desktop: "50% 60%", mobile: "50% 50%" },
  },
  coffee: {
    src: "/images/coffee.webp",
    width: 1344,
    height: 756,
    alt: "Brass bowl of ripe coffee cherries",
    focal: { desktop: "50% 45%", mobile: "45% 50%" },
  },
  overlook: {
    src: "/images/overlook.webp",
    width: 1120,
    height: 630,
    alt: "Forest valley under morning mist",
    focal: { desktop: "50% 40%", mobile: "50% 50%" },
  },
  waterline: {
    src: "/images/waterline.webp",
    width: 1120,
    height: 630,
    alt: "Low view along the water towards the house",
    focal: { desktop: "50% 50%", mobile: "50% 50%" },
  },
  eaves: {
    src: "/images/eaves.webp",
    width: 1344,
    height: 756,
    alt: "Rain falling from the eaves of the veranda",
    focal: { desktop: "50% 50%", mobile: "60% 50%" },
  },
  wall: {
    src: "/images/wall.webp",
    width: 1344,
    height: 756,
    alt: "Laterite wall, timber shutter and a brass bowl of flowers",
    focal: { desktop: "50% 50%", mobile: "90% 50%" },
  },
};
