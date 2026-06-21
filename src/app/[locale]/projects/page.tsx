import type { Metadata } from "next";
import FooterSection from "@/components/FooterSection";
import ProjectsGallery from "@/components/sections/ProjectsGallery";
import Image from "next/image";
import { getTranslations, getLocale } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://noirtattoostudio.com";
  const prefix = locale === "tr" ? "" : `/${locale}`;

  const titles: Record<string, string> = {
    tr: "Dövme Galerisi — Seçilmiş Çalışmalar | Noir Tattoo Konyaaltı",
    en: "Tattoo Gallery — Selected Works | Noir Tattoo Antalya",
    de: "Tattoo Galerie — Ausgewählte Arbeiten | Noir Tattoo Antalya",
  };
  const descriptions: Record<string, string> = {
    tr: "Noir Tattoo dövme galerisi — Antalya Konyaaltı atölyesinden Japon dövme, Black & Grey realizm, fine line ve özel tasarım çalışmaları.",
    en: "Noir Tattoo tattoo gallery — Japanese tattoo, Black & Grey realism, fine line, and custom design works from the Antalya Konyaaltı studio.",
    de: "Noir Tattoo Galerie — Japanische Tattoos, Black & Grey Realismus, Fine Line und individuelle Designs aus dem Atelier Antalya Konyaaltı.",
  };

  return {
    title: titles[locale] || titles.tr,
    description: descriptions[locale] || descriptions.tr,
    alternates: {
      canonical: `${prefix}/projects`,
      languages: {
        tr: "/projects",
        en: "/en/projects",
        de: "/de/projects",
      },
    },
    openGraph: {
      title: titles[locale] || titles.tr,
      description: descriptions[locale] || descriptions.tr,
      url: `${SITE_URL}${prefix}/projects`,
    },
  };
}

export default async function ProjectsPage() {
  const t = await getTranslations("projects");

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
            alt="Noir Tattoo projects — Antalya tattoo works"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center center" }}
          />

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
                {t("heading")}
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
                {t("subtitle")}
              </p>
            </div>
            <div />
          </div>
        </div>
      </section>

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
