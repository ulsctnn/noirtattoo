import { createWriteStream, mkdirSync } from "fs";
import { pipeline } from "stream/promises";
import path from "path";

const PUBLIC_DIR = "public";

const assets = [
  // Hero
  {
    url: "https://framerusercontent.com/images/SQ2uUedRxIqO9jQCB4SXYQXRcQk.webp",
    dest: "images/hero-bg.webp",
  },
  // Small portrait thumbnail (hero)
  {
    url: "https://framerusercontent.com/images/PWNFxFRREdvfApytv3KFyOq9fcQ.jpg",
    dest: "images/hero-portrait-thumb.jpg",
  },
  // Projects
  {
    url: "https://framerusercontent.com/images/vDS2R7LCoOompxmBq9rV6LicTqI.webp",
    dest: "images/project-beyond-time.webp",
  },
  {
    url: "https://framerusercontent.com/images/qWafyJa8F6xJsc3zslvSVczRiac.webp",
    dest: "images/project-brand-redefine.webp",
  },
  {
    url: "https://framerusercontent.com/images/vLFNQftWxn8GlWaCrxJpZKWD10.webp",
    dest: "images/project-every-second.webp",
  },
  {
    url: "https://framerusercontent.com/images/mq1HgIRqnDetOlR0yUFJ40kEIT4.webp",
    dest: "images/project-timeless-mastery.webp",
  },
  // About
  {
    url: "https://framerusercontent.com/images/7bhFM0Tg87FLW68G52hNOm91gg.webp",
    dest: "images/about-bg.webp",
  },
  // Services
  {
    url: "https://framerusercontent.com/images/LXvQdv3CUJ7wzpKt6xfhACOV5jQ.webp",
    dest: "images/service-strategy.webp",
  },
  {
    url: "https://framerusercontent.com/images/RRlaQhN002Od7y3IQySyvLv5WY.jpg",
    dest: "images/service-webdesign.jpg",
  },
  {
    url: "https://framerusercontent.com/images/H3KNH97QuI3MqCMMrAfkRwWSDAc.jpg",
    dest: "images/service-branding.jpg",
  },
  {
    url: "https://framerusercontent.com/images/BYTBcqFikmPNhvjQYU7pi3ciyI.jpg",
    dest: "images/service-uiux.jpg",
  },
  // Journal
  {
    url: "https://framerusercontent.com/images/r1Q4APz4TNMV5x9oKRYscAL06c.jpg",
    dest: "images/journal-ai-design.jpg",
  },
  {
    url: "https://framerusercontent.com/images/ZNnj2toPGisdyf6eClzPnuV72fM.jpg",
    dest: "images/journal-web-trends.jpg",
  },
  // Contact
  {
    url: "https://framerusercontent.com/images/WDp2Zq4B8pE5m242xYYTOrQA4.webp",
    dest: "images/contact-bg.webp",
  },
  // Favicon
  {
    url: "https://framerusercontent.com/images/KdMNQYLrg8zOxJbNubd1kKdOE4Q.svg",
    dest: "favicon.svg",
  },
];

async function download(url, dest) {
  const fullDest = path.join(PUBLIC_DIR, dest);
  mkdirSync(path.dirname(fullDest), { recursive: true });

  const res = await fetch(url);
  if (!res.ok) {
    console.error(`FAILED ${url} — ${res.status}`);
    return;
  }

  await pipeline(res.body, createWriteStream(fullDest));
  console.log(`OK  ${dest}`);
}

async function main() {
  const BATCH = 4;
  for (let i = 0; i < assets.length; i += BATCH) {
    const batch = assets.slice(i, i + BATCH);
    await Promise.all(batch.map((a) => download(a.url, a.dest)));
  }
  console.log("Done!");
}

main().catch(console.error);
