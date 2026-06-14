"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        width: "100%",
        padding: "84px 8px 8px", // 84px top = 20px gap + ~52px navbar + 12px breathing
        background: "#ffffff",
      }}
    >
      <div
        className="section-card"
        style={{
          position: "relative",
          overflow: "hidden",
          height: "calc(100vh - 100px)",
          minHeight: 560,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          background: "#f2f2f2",
        }}
      >
        {/* Left: big title + subtitle */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 32px 60px 56px",
            zIndex: 1,
          }}
        >
          <h1
            style={{
              fontSize: "clamp(52px, 5.5vw, 88px)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              color: "#000000",
              letterSpacing: "-0.04em",
              lineHeight: 1,
              margin: "0 0 20px 0",
            }}
          >
            MAGNETTO
          </h1>
          <p
            style={{
              fontSize: "11px",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 400,
              color: "rgba(0,0,0,0.45)",
              letterSpacing: "0.1em",
              margin: 0,
            }}
          >
            DESIGN STUDIO · LONDON
          </p>
        </div>

        {/* Center: portrait image */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          <Image
            src="/images/hero-bg.webp"
            alt="Hero portrait"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center top" }}
          />
        </div>

        {/* Right: description */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 56px 60px 32px",
            zIndex: 1,
          }}
        >
          <p
            style={{
              fontSize: "14px",
              fontFamily: "var(--font-inter), Inter, sans-serif",
              color: "rgba(0,0,0,0.55)",
              lineHeight: 1.8,
              margin: 0,
              maxWidth: 300,
            }}
          >
            At Magnetto, we break boundaries to craft designs that stand out and
            deliver results. We blend creativity with strategy, turning bold
            ideas into digital experiences that captivate and inspire.
          </p>
        </div>
      </div>
    </section>
  );
}
