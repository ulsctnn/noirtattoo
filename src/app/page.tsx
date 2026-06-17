import FloatingNav from "@/components/FloatingNav";
import HeroSection from "@/components/sections/HeroSection";
import LogoMarquee from "@/components/sections/LogoMarquee";
import IrreGallery from "@/components/sections/IrreGallery";
import CoverflowGallery from "@/components/sections/CoverflowGallery";
import FooterSection from "@/components/FooterSection";
import { GooeyText } from "@/components/ui/gooey-text-morphing";
import ContactGlassCard from "@/components/sections/ContactGlassCard";

export default function Home() {
  return (
    <main style={{ background: "#ffffff" }}>
      <HeroSection />

      {/* One continuous backdrop behind logos → gallery → footer.
          The sections themselves are transparent, so this single gradient
          drives every gutter — white into black around the gallery and back
          to white at the footer, with no per-section seams. */}
      <div
        style={{
          background:
            "linear-gradient(to bottom, #ffffff 0%, #000000 25%, #000000 35%, #ffffff 68%, #ffffff 100%)",
        }}
      >
        <LogoMarquee />
        <IrreGallery />

        {/* Artwork Gallery kartı — tilted marquee */}
        <div style={{ width: "100%", padding: "0 8px 8px" }}>
          <div
            className="section-card"
            style={{
              background: "#161616",
              overflow: "hidden",
              padding: "clamp(40px, 5vw, 64px) clamp(32px, 5vw, 72px) clamp(40px, 5vw, 64px)",
            }}
          >
            {/* Başlık — sol üst */}
            <h2
              style={{
                fontSize: "clamp(36px, 5vw, 80px)",
                fontFamily: "var(--font-kode), monospace",
                fontWeight: 500,
                color: "#ffffff",
                letterSpacing: "-0.04em",
                lineHeight: 1,
                margin: "0 0 40px",
                textTransform: "uppercase",
              }}
            >
              Artwork Gallery
            </h2>

            {/* Sol şerit + sağ metin */}
            <div style={{ display: "flex", gap: "clamp(32px, 4vw, 64px)", alignItems: "stretch", flexWrap: "wrap" }}>
              {/* Sol — coverflow galeri */}
              <div style={{ flex: "1 1 320px", position: "relative" }}>
                <CoverflowGallery
                  interval={2000}
                  items={[
                    { src: "/images/projeler/IMG_0031.JPG.jpeg" },
                    { src: "/images/projeler/IMG_0060.JPG.jpeg" },
                    { src: "/images/projeler/IMG_0606.JPG.jpeg" },
                    { src: "/images/projeler/IMG_1957.JPG.jpeg" },
                    { src: "/images/projeler/IMG_1958.JPG.jpeg" },
                    { src: "/images/projeler/IMG_1959.JPG.jpeg" },
                  ]}
                />
              </div>

              {/* Sağ — kısa açıklama metni */}
              <div style={{ flex: "1 1 320px", color: "#ffffff", marginTop: "16px", display: "flex", flexDirection: "column", paddingBottom: "16px" }}>
                <p
                  style={{
                    fontSize: "clamp(18px, 1.8vw, 24px)",
                    fontWeight: 500,
                    lineHeight: 1.5,
                    margin: "-20px 0 24px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Her dövme, deriye işlenen kişisel bir hikâye.
                </p>
                <p
                  style={{
                    fontSize: "clamp(14px, 1.1vw, 16px)",
                    lineHeight: 1.7,
                    margin: 0,
                    color: "rgba(255,255,255,0.6)",
                  }}
                >
                  Seçili çalışmalardan oluşan bu galeri; ince çizgilerden
                  gerçekçi gölgelendirmeye, özgün tasarımlardan kapatma
                  işlerine kadar atölyenin çalışma aralığını yansıtır.
                  Tüm koleksiyonu görmek için Projeler'e göz atın.
                </p>
                <a href="/projects" className="artwork-cta">
                  <span>Projeler</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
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

      <FloatingNav />
    </main>
  );
}
