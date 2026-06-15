"use client";

import { useEffect, useRef, useState } from "react";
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
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  // Fade the background to solid black while the section is in view, back to
  // white when it leaves. Plain CSS transition — no scroll-tied gradient.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "-30% 0px -30% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="irre-gallery"
      style={{
        width: "100%",
        padding: "8px",
        background: active ? "#000000" : "#ffffff",
        transition: "background-color 0.7s ease",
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
        {TILES.map(({ src, area }, i) => (
          <div
            key={src}
            style={{
              gridArea: area,
              position: "relative",
              overflow: "hidden",
              borderRadius: 48,
              background: "#161616",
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
        ))}
      </div>
    </section>
  );
}
