// Adds a 1px white outer outline to selected logo PNGs (preserving transparency).
// Usage: node scripts/add-logo-outline.mjs logo2 logo3 logo9 logo10
import sharp from "sharp";
import { promises as fs } from "fs";
import path from "path";

const DIR = path.resolve("public/logolar");
const OUTLINE = 1; // px

const names = process.argv.slice(2);
if (names.length === 0) {
  console.error("No logo names given.");
  process.exit(1);
}

for (const name of names) {
  const file = path.join(DIR, `${name}.png`);
  const backup = path.join(DIR, `${name}.orig.png`);

  // Keep a one-time backup of the original.
  try {
    await fs.access(backup);
  } catch {
    await fs.copyFile(file, backup);
  }

  // Always work from the pristine backup so re-runs don't stack outlines.
  const src = sharp(backup).ensureAlpha();
  const { width, height } = await src.metadata();

  const orig = await sharp(backup).ensureAlpha().png().toBuffer();

  // White silhouette using the original alpha as its mask.
  const alpha = await sharp(backup).ensureAlpha().extractChannel(3).toColourspace("b-w").png().toBuffer();
  const silhouette = await sharp({
    create: { width, height, channels: 3, background: { r: 255, g: 255, b: 255 } },
  })
    .joinChannel(alpha)
    .png()
    .toBuffer();

  // Extended canvas so the 1px shifts don't clip at the edges.
  const W = width + OUTLINE * 2;
  const H = height + OUTLINE * 2;
  const composites = [];
  for (let dx = 0; dx <= OUTLINE * 2; dx++) {
    for (let dy = 0; dy <= OUTLINE * 2; dy++) {
      if (dx === OUTLINE && dy === OUTLINE) continue; // center reserved for original
      composites.push({ input: silhouette, left: dx, top: dy });
    }
  }
  composites.push({ input: orig, left: OUTLINE, top: OUTLINE });

  await sharp({
    create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite(composites)
    .extract({ left: OUTLINE, top: OUTLINE, width, height })
    .png()
    .toFile(file + ".tmp");

  await fs.rename(file + ".tmp", file);
  console.log(`outlined: ${name}.png (${width}x${height})`);
}
