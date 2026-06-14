"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        width: "100%",
        padding: "8px",
        background: "#ffffff",
      }}
    >
      <div
        className="section-card"
        style={{
          position: "relative",
          height: "calc(100vh - 16px)",
          minHeight: 880,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "32px 40px 40px",
          background: "#111111",
        }}
      >
        {/* Background image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
          }}
        >
          <Image
            src="/images/hero-bg.webp"
            alt=""
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center top" }}
          />
          {/* Dark overlay on left to ensure text readability */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%)",
            }}
          />
        </div>

        {/* Content */}
        <div style={{ position: "relative", zIndex: 1 }}>
          {/* Top row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            {/* Logo */}
            <div>
              <p
                style={{
                  fontSize: "11px",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 400,
                  color: "rgba(255,255,255,0.6)",
                  letterSpacing: "0.08em",
                  margin: 0,
                }}
              >
                MAGNETTO
              </p>
              <p
                style={{
                  fontSize: "11px",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 400,
                  color: "rgba(255,255,255,0.4)",
                  letterSpacing: "0.06em",
                  margin: 0,
                }}
              >
                DESIGN STUDIO・LONDON
              </p>
            </div>
          </div>
        </div>

        {/* Center heading */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <h1
            style={{
              fontSize: "clamp(60px, 7vw, 98px)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              color: "#ffffff",
              letterSpacing: "-0.04em",
              lineHeight: 1,
              margin: "0 0 24px 0",
            }}
          >
            MAGNETTO
          </h1>
          <p
            style={{
              fontSize: "13px",
              fontFamily: "var(--font-inter), Inter, sans-serif",
              color: "rgba(255,255,255,0.7)",
              maxWidth: 320,
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            At Magnetto, we break boundaries to craft designs that stand out and
            deliver results. We blend creativity with strategy, turning bold
            ideas into digital experiences that captivate and inspire.
          </p>
        </div>

        {/* Bottom row */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          {/* Year */}
          <p
            style={{
              fontSize: "11px",
              fontFamily: "var(--font-kode), monospace",
              color: "rgba(255,255,255,0.4)",
              margin: 0,
              letterSpacing: "0.08em",
            }}
          >
            ©2025
          </p>

          {/* Thumbnail previews */}
          <div style={{ display: "flex", gap: "8px", alignItems: "flex-end" }}>
            {[
              { src: "/images/project-beyond-time.webp", label: "01" },
              { src: "/images/project-brand-redefine.webp", label: "02" },
              { src: "/images/project-every-second.webp", label: "03" },
            ].map((thumb) => (
              <div
                key={thumb.label}
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "12px",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <Image
                  src={thumb.src}
                  alt={thumb.label}
                  width={80}
                  height={80}
                  style={{
                    objectFit: "cover",
                    width: "100%",
                    height: "100%",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
