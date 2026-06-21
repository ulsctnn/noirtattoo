import type { Metadata } from "next";
import FooterSection from "@/components/FooterSection";
import ContactDetails from "@/components/sections/ContactDetails";
import Image from "next/image";
import { getTranslations, getLocale } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://noirtattoostudio.com";
  const prefix = locale === "tr" ? "" : `/${locale}`;

  const titles: Record<string, string> = {
    tr: "Randevu & İletişim | Noir Tattoo Konyaaltı Antalya",
    en: "Book & Contact | Noir Tattoo Konyaaltı Antalya",
    de: "Termin & Kontakt | Noir Tattoo Konyaaltı Antalya",
  };
  const descriptions: Record<string, string> = {
    tr: "Noir Tattoo Konyaaltı Antalya ile iletişime geçin. WhatsApp, Instagram, e-posta ile dövme randevusu alın.",
    en: "Get in touch with Noir Tattoo Konyaaltı Antalya. Book your tattoo appointment via WhatsApp, Instagram, or email.",
    de: "Kontaktieren Sie Noir Tattoo Konyaaltı Antalya. Buchen Sie Ihren Tattoo-Termin per WhatsApp, Instagram oder E-Mail.",
  };

  return {
    title: titles[locale] || titles.tr,
    description: descriptions[locale] || descriptions.tr,
    alternates: {
      canonical: `${prefix}/contact`,
      languages: {
        tr: "/contact",
        en: "/en/contact",
        de: "/de/contact",
      },
    },
    openGraph: {
      title: titles[locale] || titles.tr,
      description: descriptions[locale] || descriptions.tr,
      url: `${SITE_URL}${prefix}/contact`,
    },
  };
}

export default async function ContactPage() {
  const t = await getTranslations("contact");

  return (
    <main style={{ background: "#ffffff" }}>
      <section style={{ width: "100%", padding: "84px 8px 32px", background: "#ffffff" }}>
        <div
          className="section-card contact-page-card"
          style={{
            position: "relative",
            overflow: "hidden",
            minHeight: "calc(100vh - 100px)",
            background: "#ededed",
          }}
        >
          <Image src="/images/contact.png" alt="Noir Tattoo contact — Antalya tattoo studio" fill priority
            className="contact-page-img"
            style={{ objectFit: "cover", objectPosition: "center 30%", transform: "translateX(-5%)" }} />

          <div
            className="contact-page-fade"
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              right: 0,
              width: "60%",
              background: "linear-gradient(to right, rgba(237,237,237,0) 0%, #ededed 45%)",
              pointerEvents: "none",
            }}
          />

          <div
            className="contact-page-grid"
            style={{
              position: "relative",
              zIndex: 1,
              display: "grid",
              gridTemplateColumns: "40% 60%",
              minHeight: "calc(100vh - 100px)",
            }}
          >
            <div />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "24px",
                padding: "clamp(32px, 4vw, 64px) clamp(40px, 5vw, 80px) clamp(32px, 4vw, 64px) clamp(16px, 2vw, 32px)",
              }}
            >
              <h1
                style={{
                  fontSize: "clamp(44px, 5vw, 80px)",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 500,
                  color: "#ccff00",
                  letterSpacing: "-0.04em",
                  lineHeight: 1,
                  margin: 0,
                  textShadow: "0 0 40px rgba(0,0,0,0.45), 0 0 80px rgba(0,0,0,0.25), 0 2px 12px rgba(0,0,0,0.35)",
                }}
              >
                {t("heading")}
              </h1>
              <ContactDetails />
            </div>
          </div>
        </div>
      </section>
      <FooterSection />
    </main>
  );
}
