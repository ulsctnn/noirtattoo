"use client";

import Image from "next/image";
import LogoShader from "./LogoShader";

// Dark logos use the white-outlined variants so they read on the shader bg.
const OUTLINED = new Set([2, 3, 9, 10]);
const LOGOS = Array.from({ length: 11 }, (_, i) => {
  const n = i + 1;
  return `/logolar/logo${n}${OUTLINED.has(n) ? "-outline" : ""}.png`;
});

export default function LogoMarquee() {
  // Duplicate the list so the track can loop seamlessly
  const track = [...LOGOS, ...LOGOS];

  return (
    <section
      id="logos"
      style={{ width: "100%", padding: "60px 8px 8px", background: "transparent" }}
    >
      <div
        className="section-card"
        style={{
          position: "relative",
          overflow: "hidden",
          // WebGL shader çizemezse görünen neon fallback (iOS Safari vb.).
          // Çalışan cihazda canvas üstüne opak boyar, bu görünmez.
          background:
            "radial-gradient(120% 100% at 50% 50%, rgba(204,255,0,0.18) 0%, rgba(204,255,0,0.06) 35%, #161616 70%), #161616",
          padding: "10px 0",
          borderRadius: 100,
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
                height: 180,
                width: 300,
                marginRight: 36,
                position: "relative",
              }}
            >
              <Image
                src={src}
                alt={`Logo ${(i % LOGOS.length) + 1}`}
                fill
                sizes="240px"
                unoptimized
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
