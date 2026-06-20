import type { Metadata } from "next";
import FooterSection from "@/components/FooterSection";
import ContactDetails from "@/components/sections/ContactDetails";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Randevu & İletişim | Noir Tattoo Konyaaltı Antalya",
  description:
    "Noir Tattoo Konyaaltı Antalya ile iletişime geçin. WhatsApp, Instagram, e-posta ile dövme randevusu alın. Telefon: 0551 721 12 70. Aklınızdaki tasarımı gerçeğe dönüştürelim.",
  alternates: { canonical: "/contact" },
  keywords: [
    "Noir Tattoo iletişim", "Antalya dövme randevu", "Konyaaltı dövme randevu",
    "dövme randevusu Antalya", "Noir Tattoo telefon", "dövme stüdyosu Konyaaltı",
  ],
  openGraph: {
    title: "Randevu & İletişim | Noir Tattoo Konyaaltı Antalya",
    description: "Antalya Konyaaltı dövme stüdyosu Noir Tattoo ile iletişime geçin. WhatsApp, Instagram veya e-posta ile randevu alın.",
    url: "/contact",
  },
};

export default function ContactPage() {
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
          <Image src="/images/contact.png" alt="Noir Tattoo iletişim — Antalya dövme stüdyosu" fill priority
            className="contact-page-img"
            style={{ objectFit: "cover", objectPosition: "center 30%", transform: "translateX(-5%)" }} />

          {/* Sag tarafi acan yumusak fade — panel bu acik zeminin uzerinde durur */}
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

          {/* Icerik: sag kolonda baslik + iletisim + form + harita */}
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
                İLETİŞİM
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
