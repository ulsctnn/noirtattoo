import type { Metadata } from "next";
import FooterSection from "@/components/FooterSection";
import ProjectsGallery from "@/components/sections/ProjectsGallery";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Dövme Galerisi — Seçilmiş Çalışmalar | Noir Tattoo Konyaaltı",
  description:
    "Noir Tattoo dövme galerisi — Antalya Konyaaltı atölyesinden Japon dövme, Black & Grey realizm, fine line ve özel tasarım çalışmaları. Eren Can Kaya'nın seçilmiş işleri.",
  alternates: { canonical: "/projects" },
  keywords: [
    "dövme galerisi Antalya", "Konyaaltı dövme örnekleri", "Noir Tattoo çalışmaları",
    "Japon dövme örnekleri", "black and grey dövme örnekleri", "dövme portfolio Antalya",
    "fine line dövme örnekleri", "Eren Can Kaya çalışmaları",
  ],
  openGraph: {
    title: "Dövme Galerisi | Noir Tattoo Konyaaltı Antalya",
    description:
      "Antalya Konyaaltı dövme atölyesi Noir Tattoo'nun seçilmiş çalışmaları — Japon dövme, Black & Grey realizm, fine line.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main style={{ background: "#ffffff" }}>
      <section style={{ width: "100%", padding: "84px 8px 8px", background: "#ffffff" }}>
        <div
          className="section-card"
          style={{
            position: "relative",
            overflow: "hidden",
            minHeight: "calc(100vh - 100px)",
            background: "#1a1a1a",
          }}
        >
          <Image
            src="/images/projeler.png"
            alt="Noir Tattoo projeler — Antalya dövme çalışmaları"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center center" }}
          />

          {/* Sol tarafı açan yumuşak fade — içerik bu zemin üzerinde durur */}
          <div
            className="projects-page-fade"
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              width: "55%",
              background: "linear-gradient(to left, rgba(26,26,26,0) 0%, rgba(26,26,26,0.85) 55%)",
              pointerEvents: "none",
            }}
          />

          {/* İçerik: sol kolonda başlık */}
          <div
            className="projects-page-grid"
            style={{
              position: "relative",
              zIndex: 1,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              minHeight: "calc(100vh - 100px)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "16px",
                padding: "clamp(32px, 4vw, 64px) clamp(24px, 3vw, 48px) clamp(32px, 4vw, 64px) clamp(40px, 5vw, 80px)",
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
                  margin: 0,
                  textShadow: "0 2px 16px rgba(0,0,0,0.4)",
                }}
              >
                PROJELER
              </h1>
              <p
                style={{
                  fontSize: "14px",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 400,
                  color: "rgba(204,255,0,0.7)",
                  letterSpacing: "0.18em",
                  margin: 0,
                  textTransform: "uppercase",
                }}
              >
                Seçilmiş Çalışmalar
              </p>
            </div>
            <div />
          </div>
        </div>
      </section>

      {/* Galeri — IrreGallery ile aynı siyah gradyan zemin */}
      <div
        style={{
          background:
            "linear-gradient(to bottom, #ffffff 0%, #000000 18%, #000000 60%, #ffffff 100%)",
        }}
      >
        <ProjectsGallery />
        <FooterSection />
      </div>

    </main>
  );
}
