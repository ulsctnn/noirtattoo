"use client";

import Image from "next/image";
import LogoShader from "./LogoShader";

// Dark logos use the white-outlined variants so they read on the shader bg.
const OUTLINED = new Set([2, 3, 9, 10]);
// Bump when an outlined PNG is re-edited, to bust the Next/Image cache.
const OUTLINE_V = 2;
const LOGOS = Array.from({ length: 11 }, (_, i) => {
  const n = i + 1;
  return OUTLINED.has(n)
    ? `/logolar/logo${n}-outline.png?v=${OUTLINE_V}`
    : `/logolar/logo${n}.png`;
});

export default function LogoMarquee() {
  // Duplicate the list so the track can loop seamlessly
  const track = [...LOGOS, ...LOGOS];

  return (
    <section
      id="logos"
      style={{ width: "100%", padding: "8px", background: "#ffffff" }}
    >
      <div
        className="section-card"
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#000000",
          padding: "48px 0",
          borderRadius: 48,
        }}
      >
        {/* Animated WebGL shader background */}
        <LogoShader />

        {/* Edge fade masks */}
        <div className="logo-marquee-fade logo-marquee-fade-left" />
        <div className="logo-marquee-fade logo-marquee-fade-right" />

        <div className="logo-marquee-track">
          {track.map((src, i) => (
            <div
              key={i}
              className="group"
              style={{
                flex: "0 0 auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 140,
                width: 240,
                marginRight: 28,
                position: "relative",
              }}
            >
              <Image
                src={src}
                alt={`Logo ${(i % LOGOS.length) + 1}`}
                fill
                sizes="240px"
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
