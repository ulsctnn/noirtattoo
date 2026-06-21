import type { Metadata } from "next";
import { getTranslations, getLocale } from "next-intl/server";
import Link from "next/link";
import FooterSection from "@/components/FooterSection";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://noirtattoostudio.com";
  const prefix = locale === "tr" ? "" : `/${locale}`;

  const titles: Record<string, string> = {
    tr: "Dövme Hizmetleri — Japon, Black & Grey, Fine Line | Noir Tattoo Konyaaltı",
    en: "Tattoo Services — Japanese, Black & Grey, Fine Line | Noir Tattoo Antalya",
    de: "Tattoo-Leistungen — Japanisch, Black & Grey, Fine Line | Noir Tattoo Antalya",
  };
  const descriptions: Record<string, string> = {
    tr: "Antalya Konyaaltı Noir Tattoo dövme hizmetleri: Japon dövme (irezumi), Black & Grey realizm, fine line, dövme kapatma ve özel tasarım.",
    en: "Noir Tattoo Antalya tattoo services: Japanese tattoo (irezumi), Black & Grey realism, fine line, cover up, and custom design.",
    de: "Noir Tattoo Antalya Tattoo-Leistungen: Japanisches Tattoo, Black & Grey Realismus, Fine Line, Cover Up und individuelles Design.",
  };

  return {
    title: titles[locale] || titles.tr,
    description: descriptions[locale] || descriptions.tr,
    alternates: {
      canonical: `${prefix}/hizmetler`,
      languages: {
        tr: "/hizmetler",
        en: "/en/hizmetler",
        de: "/de/hizmetler",
      },
    },
    openGraph: {
      title: titles[locale] || titles.tr,
      description: descriptions[locale] || descriptions.tr,
      url: `${SITE_URL}${prefix}/hizmetler`,
    },
  };
}

export default async function HizmetlerPage() {
  const t = await getTranslations("services");
  const locale = await getLocale();
  const prefix = locale === "tr" ? "" : `/${locale}`;

  const items = t.raw("items") as Array<{
    slug: string;
    title: string;
    tag: string;
    icon: string;
    description: string;
  }>;

  const faqs = t.raw("faqs") as Array<{ q: string; a: string }>;

  return (
    <main style={{ background: "#000000" }}>
      {/* Hero */}
      <section
        style={{
          padding: "140px clamp(24px, 5vw, 80px) 80px",
          background: "#000000",
        }}
      >
        <p
          style={{
            fontSize: "11px",
            fontFamily: "var(--font-kode), monospace",
            color: "rgba(204,255,0,0.7)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            margin: "0 0 20px",
          }}
        >
          {t("location")}
        </p>
        <h1
          style={{
            fontSize: "clamp(44px, 6vw, 96px)",
            fontFamily: "var(--font-kode), monospace",
            fontWeight: 500,
            color: "#ffffff",
            letterSpacing: "-0.04em",
            lineHeight: 1,
            margin: "0 0 28px",
            whiteSpace: "pre-line",
          }}
        >
          {t("heading")}
        </h1>
        <p
          style={{
            fontSize: "clamp(15px, 1.4vw, 18px)",
            fontFamily: "var(--font-inter), Inter, sans-serif",
            color: "rgba(255,255,255,0.6)",
            maxWidth: "580px",
            lineHeight: 1.75,
            margin: 0,
          }}
        >
          {t("description")}
        </p>
      </section>

      {/* Services grid */}
      <section
        aria-label={t("heading")}
        style={{
          padding: "0 clamp(12px, 2vw, 24px) clamp(60px, 8vw, 120px)",
          background: "#000000",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 440px), 1fr))",
            gap: "2px",
          }}
        >
          {items.map((s) => (
            <article
              key={s.slug}
              id={s.slug}
              style={{
                background: "#0a0a0a",
                border: "1px solid rgba(255,255,255,0.06)",
                padding: "clamp(32px, 3vw, 52px)",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  fontSize: "clamp(28px, 3vw, 40px)",
                  lineHeight: 1,
                  color: "#ccff00",
                  fontFamily: "var(--font-kode), monospace",
                }}
              >
                {s.icon}
              </span>
              <h2
                style={{
                  fontSize: "clamp(19px, 1.7vw, 25px)",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 500,
                  color: "#ffffff",
                  letterSpacing: "-0.02em",
                  margin: 0,
                }}
              >
                {s.title}
              </h2>
              <p
                style={{
                  fontSize: "10px",
                  fontFamily: "var(--font-kode), monospace",
                  color: "rgba(204,255,0,0.45)",
                  letterSpacing: "0.08em",
                  margin: 0,
                  textTransform: "uppercase",
                  lineHeight: 1.6,
                }}
              >
                {s.tag}
              </p>
              <p
                style={{
                  fontSize: "15px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  color: "rgba(255,255,255,0.62)",
                  lineHeight: 1.75,
                  margin: 0,
                }}
              >
                {s.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section
        aria-label={t("faqTitle")}
        style={{
          padding: "clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)",
          background: "#080808",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <h2
          style={{
            fontSize: "clamp(22px, 2.5vw, 36px)",
            fontFamily: "var(--font-kode), monospace",
            fontWeight: 500,
            color: "#ccff00",
            letterSpacing: "-0.02em",
            margin: "0 0 40px",
          }}
        >
          {t("faqTitle")}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 500px), 1fr))",
            gap: "24px",
            maxWidth: "1080px",
          }}
        >
          {faqs.map(({ q, a }) => (
            <div key={q} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h3
                style={{
                  fontSize: "15px",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 500,
                  color: "#ffffff",
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                {q}
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "clamp(60px, 8vw, 120px) clamp(24px, 5vw, 80px)",
          background: "#000000",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "28px",
        }}
      >
        <p
          style={{
            fontSize: "11px",
            fontFamily: "var(--font-kode), monospace",
            color: "rgba(204,255,0,0.6)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            margin: 0,
          }}
        >
          {t("ctaLocation")}
        </p>
        <h2
          style={{
            fontSize: "clamp(28px, 3.5vw, 52px)",
            fontFamily: "var(--font-kode), monospace",
            fontWeight: 500,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            margin: 0,
            maxWidth: "640px",
          }}
        >
          {t("ctaHeading")}
        </h2>
        <p
          style={{
            fontSize: "clamp(14px, 1.2vw, 17px)",
            fontFamily: "var(--font-inter), Inter, sans-serif",
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.75,
            maxWidth: "480px",
            margin: 0,
          }}
        >
          {t("ctaText")}
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <Link
            href={`${prefix}/contact`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "15px 34px",
              borderRadius: "100px",
              background: "#ccff00",
              color: "#000000",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 600,
              fontSize: "13px",
              letterSpacing: "0.1em",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            {t("ctaBook")}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link
            href={`${prefix}/projects`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "15px 34px",
              borderRadius: "100px",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "rgba(255,255,255,0.75)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              fontSize: "13px",
              letterSpacing: "0.1em",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            {t("ctaGallery")}
          </Link>
        </div>
      </section>

      <div style={{ background: "linear-gradient(to bottom, #000000 0%, #ffffff 100%)" }}>
        <FooterSection />
      </div>
    </main>
  );
}
