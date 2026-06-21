"use client";

import Image from "next/image";
import ContactDetails from "./ContactDetails";
import { useTranslations } from "next-intl";

/**
 * Galeri/gooey yazı ile footer arasında oturan iletişim kartı.
 * İletişim sayfasındaki kartın aynısı: arka planda contact.png,
 * sağ kolonda "İLETİŞİM" başlığı + ContactDetails (form + harita).
 */
export default function ContactGlassCard() {
  const t = useTranslations("contact");
  return (
    <div style={{ width: "100%", padding: "0 8px 8px", marginBottom: "clamp(24px, 4vw, 56px)" }}>
      <div
        className="section-card home-contact-card"
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(520px, 70vh, 680px)",
          background: "#ededed",
        }}
      >
        <Image src="/images/contact.png" alt="Noir Tattoo iletişim — Antalya dövme stüdyosu" fill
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
            minHeight: "clamp(520px, 70vh, 680px)",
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
            <h2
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
              {t("headingCard")}
            </h2>
            <ContactDetails showMap={false} showContactItems={false} />
          </div>
        </div>
      </div>
    </div>
  );
}
