"use client";

import Image from "next/image";

export default function AboutSection() {
  return (
    <section
      id="about"
      style={{
        width: "100%",
        padding: "0 8px 8px",
        background: "#ffffff",
      }}
    >
      <div
        className="section-card"
        style={{
          position: "relative",
          minHeight: 640,
          overflow: "hidden",
          background: "linear-gradient(to bottom, #ffffff 0%, #000000 100%)",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Background portrait image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
          }}
        >
          <Image
            src="/images/about-bg.webp"
            alt="About Maverick"
            fill
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
          {/* gradient overlay white→transparent→black */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, rgba(255,255,255,0.5) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%)",
            }}
          />
        </div>

        {/* Content */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            padding: "60px 60px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            minHeight: 640,
          }}
        >
          {/* Bottom text block */}
          <div
            style={{
              marginTop: "auto",
              display: "flex",
              gap: "32px",
              alignItems: "flex-end",
              background: "rgba(255,255,255,0.06)",
              borderRadius: "16px",
              padding: "32px",
              backdropFilter: "blur(8px)",
              maxWidth: 800,
            }}
          >
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    fontFamily: "var(--font-kode), monospace",
                    color: "rgba(255,255,255,0.5)",
                    letterSpacing: "0.1em",
                  }}
                >
                  ABOUT US.25
                </span>
              </div>
              <h2
                style={{
                  fontSize: "clamp(48px, 6vw, 80px)",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 500,
                  color: "#ffffff",
                  letterSpacing: "-0.04em",
                  margin: "0 0 20px",
                  lineHeight: 1,
                  textTransform: "uppercase",
                }}
              >
                ABOUT
              </h2>
              <p
                style={{
                  fontSize: "13px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  color: "rgba(255,255,255,0.7)",
                  lineHeight: 1.75,
                  margin: 0,
                  maxWidth: 480,
                }}
              >
                At Noir Tattoo, we craft designs that don&apos;t just look
                stunning—they create impact. Blending creativity with strategy,
                we transform ideas into immersive digital experiences that
                captivate, engage, and convert.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
