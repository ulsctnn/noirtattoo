"use client";

import { useState } from "react";
import Image from "next/image";

// Sketch layout: left column = 3 stacked tiles, right column = 2 tiles
// (a tall one on top, a wide rectangle below). Different sizes via grid spans.
const TILES = [
  { src: "/images/mainirre/irre1.jpeg", area: "a" },
  { src: "/images/mainirre/irre4.jpeg", area: "b" },
  { src: "/images/mainirre/irre5.jpeg", area: "c" },
  { src: "/images/mainirre/irre2.jpeg", area: "d" },
  { src: "/images/mainirre/irre3.jpeg", area: "e" },
];

export default function IrreGallery() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="irre-gallery"
      style={{
        width: "100%",
        padding: "60px clamp(16px, 6vw, 96px)",
        // Transparent — the page-level gradient behind this group paints the
        // gutter, so the fade is continuous with the logo marquee and footer.
        background: "transparent",
      }}
    >
      <div
        className="irre-grid"
        style={{
          display: "grid",
          gap: 8,
          gridTemplateColumns: "5fr 7fr",
          gridTemplateRows: "repeat(12, minmax(0, 1fr))",
          height: "min(130vh, 1200px)",
          gridTemplateAreas: `
            "a d"
            "a d"
            "a d"
            "a d"
            "a d"
            "b d"
            "b d"
            "b e"
            "c e"
            "c e"
            "c e"
            "c e"
          `,
        }}
      >
        {TILES.map(({ src, area }, i) => {
          const isHovered = hovered === i;
          const dimmed = hovered !== null && !isHovered;
          return (
            <div
              key={src}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                gridArea: area,
                position: "relative",
                overflow: "hidden",
                borderRadius: 48,
                background: "#161616",
                zIndex: isHovered ? 2 : 1,
                transform: isHovered
                  ? "scale(1.02)"
                  : dimmed
                  ? "scale(0.985)"
                  : "scale(1)",
                filter: dimmed ? "brightness(0.6)" : "none",
                transition: "transform 0.45s ease, filter 0.45s ease",
              }}
            >
              <Image
                src={src}
                alt={`Noir tattoo work ${i + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                unoptimized
                style={{ objectFit: "cover" }}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
