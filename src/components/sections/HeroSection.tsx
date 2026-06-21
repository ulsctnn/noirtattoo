"use client";

import { useEffect, useRef } from "react";
import { LiquidStarButton } from "@/components/ui/liquid-star-button";
import { useTranslations } from "next-intl";

export default function HeroSection() {
  const t = useTranslations("hero");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // iOS için her ikisi de gerekli
    v.muted = true;
    (v as HTMLVideoElement & { defaultMuted: boolean }).defaultMuted = true;

    const play = () => v.play().catch(() => {});

    // Video hazırsa hemen oyna, değilse canplay bekle
    if (v.readyState >= 2) {
      play();
    } else {
      v.addEventListener("canplay", play, { once: true });
    }

    // Low Power Mode / ilk dokunuş sonrası tekrar dene
    document.addEventListener("touchstart", play, { once: true, passive: true });

    return () => {
      v.removeEventListener("canplay", play);
      document.removeEventListener("touchstart", play);
    };
  }, []);

  return (
    <section
      id="hero"
      style={{ width: "100%", padding: "84px 8px 8px", background: "#ffffff" }}
    >
      <div
        className="section-card hero-card"
        style={{
          position: "relative",
          overflow: "hidden",
          height: "calc(100vh - 100px)",
          minHeight: 560,
          background: "#f2f2f2",
        }}
      >
        {/* Full-bleed video — otomatik oynar, sessiz, döngü */}
        <video
          ref={videoRef}
          src="/images/sample4.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 50%",
          }}
        />

        {/* Left → right black gradient (same as About hero) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />

        {/* Text overlay */}
        <div
          className="hero-grid"
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            zIndex: 2,
          }}
        >
          {/* Left: title */}
          <div
            className="hero-text-col"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "60px 32px 60px 140px",
            }}
          >
            <h1
              className="hero-title"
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
                whiteSpace: "nowrap",
                textShadow: "0 0 20px rgba(204,255,0,0.4)",
              }}
            >
              {t("subtitle")}
            </p>
          </div>

          <div />
          <div />
        </div>

        {/* Bottom center: Randevu Al — liquid glass + star orbit */}
        <div
          style={{
            position: "absolute",
            bottom: "clamp(24px, 5vh, 56px)",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 3,
          }}
        >
          <LiquidStarButton href="/contact" duration={3} ringWidth={2} lightColor="#ffffff">
            {t("cta")}
          </LiquidStarButton>
        </div>
      </div>
    </section>
  );
}
