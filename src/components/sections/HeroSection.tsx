"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{ width: "100%", padding: "84px 8px 8px", background: "#ffffff" }}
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
        {/* Full-bleed image */}
        <Image
          src="/images/hero1.png"
          alt="Hero portrait"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center top" }}
        />

        {/* Text overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            zIndex: 1,
          }}
        >
          {/* Left: title */}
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
                fontSize: "clamp(80px, 10vw, 160px)",
                fontFamily: "var(--font-kode), monospace",
                fontWeight: 700,
                color: "#ccff00",
                letterSpacing: "-0.04em",
                lineHeight: 1,
                margin: "0 0 20px 0",
                textShadow: "0 0 40px rgba(204,255,0,0.3)",
              }}
            >
              NOIR
            </h1>
            <p
              style={{
                fontSize: "22px",
                fontFamily: "var(--font-kode), monospace",
                fontWeight: 600,
                color: "#ccff00",
                letterSpacing: "0.12em",
                margin: 0,
                textShadow: "0 0 20px rgba(204,255,0,0.4)",
              }}
            >
              Tattoo Artist
            </p>
          </div>

          <div />
          <div />
        </div>

        {/* Bottom center: Randevu Al liquid glass button */}
        <div
          style={{
            position: "absolute",
            bottom: "48px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Outer spinning dashed ring */}
          <div
            style={{
              position: "absolute",
              width: "160px",
              height: "160px",
              borderRadius: "50%",
              border: "1.5px dashed rgba(255,255,255,0.55)",
              animation: "spinRing 5s linear infinite",
              pointerEvents: "none",
            }}
          />

          {/* Inner counter-spinning ring with dots */}
          <div
            style={{
              position: "absolute",
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.2)",
              animation: "spinRingReverse 8s linear infinite",
              pointerEvents: "none",
            }}
          >
            {/* Dot markers */}
            {[0, 120, 240].map((deg) => (
              <div
                key={deg}
                style={{
                  position: "absolute",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#ffffff",
                  top: "50%",
                  left: "50%",
                  marginTop: "-3px",
                  marginLeft: "-3px",
                  transform: `rotate(${deg}deg) translateX(62px)`,
                  boxShadow: "0 0 6px rgba(255,255,255,0.8)",
                }}
              />
            ))}
          </div>

          {/* Liquid glass button */}
          <Link
            href="/contact"
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "100px",
              padding: "16px 32px",
              fontSize: "12px",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textDecoration: "none",
              color: "#ffffff",
              whiteSpace: "nowrap",
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.4)",
              animation: "pulseGlow 2.5s ease-in-out infinite",
              boxShadow: `
                inset 1px 1px 1px -0.5px rgba(255,255,255,0.7),
                inset -1px -1px 1px -0.5px rgba(255,255,255,0.4),
                inset 0 0 8px 4px rgba(255,255,255,0.08),
                0 4px 20px rgba(0,0,0,0.2)
              `,
            }}
          >
            RANDEVU AL
          </Link>
        </div>
      </div>
    </section>
  );
}
