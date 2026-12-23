/**
 * Asset pipeline for Aruvi House.
 *
 * 1. Converts every supplied JPG/PNG in assets/source/images to a WebP master in
 *    public/images (same pixel size, never enlarged). Next.js <Image> then serves
 *    AVIF/WebP at responsive widths from these masters.
 * 2. Builds the brand icons (stream symbol in ivory on forest, handoff 9.3).
 * 3. Builds the 1200 × 630 share picture from facade.jpg and the wordmark.
 *
 * Run with: npm run assets
 */
import { readdir, readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const srcImages = path.join(root, "assets/source/images");
const srcSvg = path.join(root, "assets/source/svg");
const outImages = path.join(root, "public/images");
const outIcons = path.join(root, "public/icons");
const appDir = path.join(root, "src/app");

const FOREST = "#263B32";
const IVORY = "#F6F3EC";

async function convertImages() {
  await mkdir(outImages, { recursive: true });
  const files = (await readdir(srcImages)).filter((f) => /\.(jpe?g|png)$/i.test(f));
  for (const file of files) {
    const name = file.replace(/\.(jpe?g|png)$/i, ".webp");
    const info = await sharp(path.join(srcImages, file))
      .webp({ quality: 92, smartSubsample: true, effort: 6 })
      .toFile(path.join(outImages, name));
    console.log(`image  ${name.padEnd(16)} ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`);
  }
}

/** The symbol drawn in a square, as the brand compact lockup (100 wide in 132). */
function symbolSquare(size, stroke) {
  const inner = (size * 100) / 132;
  const scale = inner / 160;
  const x = (size - inner) / 2;
  const y = (size - 100 * scale) / 2;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">` +
      `<rect width="${size}" height="${size}" fill="${FOREST}"/>` +
      `<g transform="translate(${x} ${y}) scale(${scale})">` +
      `<path d="M4 14 H28 C42 14 40 38 54 38 H64 C78 38 76 62 90 62 H100 C114 62 112 86 126 86 H156" fill="none" stroke="${IVORY}" stroke-width="${stroke}" stroke-linecap="square"/>` +
      `</g></svg>`,
  );
}

async function buildIcons() {
  await mkdir(outIcons, { recursive: true });
  // Stroke rule 3.1: 11 below 50 px inside a square, 8 to 9 between 38 and 90 px, 5 to 6 above.
  const sizes = [
    { size: 32, stroke: 11, file: path.join(appDir, "icon.png") },
    { size: 180, stroke: 6, file: path.join(appDir, "apple-icon.png") },
    { size: 192, stroke: 6, file: path.join(outIcons, "icon-192.png") },
    { size: 512, stroke: 6, file: path.join(outIcons, "icon-512.png") },
  ];
  for (const { size, stroke, file } of sizes) {
    await sharp(symbolSquare(size, stroke)).png().toFile(file);
    console.log(`icon   ${path.basename(file).padEnd(16)} ${size}px`);
  }
}

async function buildShareImage() {
  const wordmark = (await readFile(path.join(srcSvg, "aruvi-wordmark.svg"), "utf8"))
    .replace('fill="#242822"', `fill="${IVORY}"`)
    .replace("<svg ", '<svg width="434" height="108" ');
  const veil = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="rgba(28,42,35,0.52)"/></svg>`,
  );
  await sharp(path.join(srcImages, "facade.jpg"))
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .composite([
      { input: veil, top: 0, left: 0 },
      { input: Buffer.from(wordmark), top: 261, left: 383 },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(appDir, "opengraph-image.jpg"));
  console.log("share  opengraph-image.jpg 1200×630");
}

await convertImages();
await buildIcons();
await buildShareImage();
