import Image from "next/image";
import HeroSection from "@/components/sections/HeroSection";
import LogoMarquee from "@/components/sections/LogoMarquee";
import IrreGallery from "@/components/sections/IrreGallery";
import FooterSection from "@/components/FooterSection";
import { GooeyText } from "@/components/ui/gooey-text-morphing";
import ContactGlassCard from "@/components/sections/ContactGlassCard";

export default function Home() {
  return (
    <main style={{ background: "#000000" }}>
      <HeroSection />

      {/* One continuous backdrop behind logos → gallery → footer.
          The sections themselves are transparent, so this single gradient
          drives every gutter — white into black around the gallery and back
          to white at the footer, with no per-section seams. */}
      <div
        style={{
          background:
            "linear-gradient(to bottom, #ffffff 0%, #000000 25%, #000000 100%)",
        }}
      >
        <LogoMarquee />
        <IrreGallery />

        {/* Hakkımda kartı — about sayfasına gider */}
        <div style={{ width: "100%", padding: "0 8px 8px" }}>
          <a
            href="/about"
            className="section-card home-about-card"
            style={{
              display: "block",
              position: "relative",
              background: "#161616",
              overflow: "hidden",
              padding: "clamp(40px, 5vw, 64px) clamp(32px, 5vw, 72px) clamp(40px, 5vw, 64px)",
              textDecoration: "none",
            }}
          >
            {/* Background — getintouch.png */}
            <Image
              src="/images/home_hakkimda.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="home-about-img"
              style={{ objectFit: "cover", objectPosition: "center 25%", zIndex: 0 }}
            />
            {/* Okunabilirlik için karartma */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 1,
                background:
                  "linear-gradient(to left, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.2) 100%)",
              }}
            />

            {/* İçerik — sağ bölgede, serbest hizalı */}
            <div className="home-about-inner" style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "flex-start", maxWidth: "560px", marginLeft: "auto" }}>
              {/* Açıklama metni — liquid glass panel */}
              <div
                className="home-about-panel"
                style={{
                  color: "#ffffff",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  padding: "clamp(20px, 2.5vw, 32px)",
                  borderRadius: "20px",
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(16px) saturate(140%)",
                  WebkitBackdropFilter: "blur(16px) saturate(140%)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  boxShadow:
                    "0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
                }}
              >
                <p
                  style={{
                    fontSize: "clamp(18px, 1.8vw, 24px)",
                    fontWeight: 500,
                    lineHeight: 1.5,
                    margin: "0 0 24px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Eren Can Kaya, deriye hikâye işleyen sanatçı.
                </p>
                <p
                  style={{
                    fontSize: "clamp(14px, 1.1vw, 16px)",
                    lineHeight: 1.7,
                    margin: 0,
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  10 yılı aşkın deneyimle Japon dövme sanatı, Black &amp; Grey
                  realizm ve özel tasarım dövmeler. Antalya&apos;daki atölyede
                  kişiye özel, zamansız işler üretiyorum. Hikâyemi ve çalışma
                  yaklaşımımı keşfetmek için Hakkımda sayfasına göz atın.
                </p>
                <span className="artwork-cta" style={{ alignSelf: "center", margin: "32px 0 0", transform: "none" }}>
                  <span>Hakkımda</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </div>
            </div>
          </a>
        </div>

        {/* Gooey morphing yazı — galeri kartı ile footer arası */}
        <div
          style={{
            width: "100%",
            padding: "clamp(80px, 12vw, 160px) 16px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <GooeyText
            texts={["SKIN", "SOUL", "STORY"]}
            morphTime={1}
            cooldownTime={0.25}
            className="font-bold"
            textClassName="text-[#0a0a0a] font-[family-name:var(--font-geist)] uppercase tracking-[-0.04em]"
          />
        </div>

        {/* İletişim kartı — getintouch.png + Liquid Glass form */}
        <ContactGlassCard />

        <FooterSection />
      </div>

    </main>
  );
}
