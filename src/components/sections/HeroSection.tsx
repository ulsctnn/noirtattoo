"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        width: "100%",
        padding: "84px 8px 8px",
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
          background: "#f2f2f2",
        }}
      >
        {/* Full-bleed background image */}
        <Image
          src="/images/hero1.png"
          alt="Hero portrait"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center top" }}
        />

        {/* Text overlay — 3-col grid on top */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            zIndex: 1,
          }}
        >
          {/* Left: big title + subtitle */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "60px 32px 60px 56px",
            }}
          >
            <h1
              style={{
                fontSize: "clamp(52px, 5.5vw, 88px)",
                fontFamily: "var(--font-kode), monospace",
                fontWeight: 500,
                color: "#ccff00",
                letterSpacing: "-0.04em",
                lineHeight: 1,
                margin: "0 0 20px 0",
              }}
            >
              NOIR
            </h1>
            <p
              style={{
                fontSize: "16px",
                fontFamily: "var(--font-kode), monospace",
                fontWeight: 400,
                color: "#ccff00",
                letterSpacing: "0.1em",
                margin: 0,
              }}
            >
              Tattoo Artist
            </p>
          </div>

          {/* Center: empty, image shows through */}
          <div />

          {/* Right: empty */}
          <div />
        </div>
      </div>
    </section>
  );
}
