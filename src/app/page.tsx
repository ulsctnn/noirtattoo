import FloatingNav from "@/components/FloatingNav";
import HeroSection from "@/components/sections/HeroSection";
import LogoMarquee from "@/components/sections/LogoMarquee";
import IrreGallery from "@/components/sections/IrreGallery";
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
            "linear-gradient(to bottom, #ffffff 0%, #000000 25%, #000000 40%, #ffffff 68%, #ffffff 100%)",
        }}
      >
        <LogoMarquee />
        <IrreGallery />

        {/* Artwork Gallery kartı — tilted marquee */}
        <div style={{ width: "100%", padding: "0 8px 8px" }}>
          <div
            className="section-card"
            style={{
              background: "#0a0a0a",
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
            <div style={{ display: "flex", gap: "clamp(32px, 4vw, 64px)", alignItems: "flex-start", flexWrap: "wrap" }}>
              {/* Sol — yatay kayan fotoğraf şeridi */}
              <div style={{ flex: "1 1 320px", overflow: "hidden", position: "relative", borderRadius: 20 }}>
                <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 48, background: "linear-gradient(to right, #0a0a0a, transparent)", zIndex: 2, pointerEvents: "none" }} />
                <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: 48, background: "linear-gradient(to left, #0a0a0a, transparent)", zIndex: 2, pointerEvents: "none" }} />
                <div className="artwork-marquee-track">
                  {[
                    "IMG_0031","IMG_0060","IMG_0066","IMG_0069","IMG_0594",
                    "IMG_0595","IMG_0606","IMG_0891","IMG_1957","IMG_1958",
                    "IMG_1959","IMG_1960","IMG_2019","IMG_2023","IMG_2025",
                    "IMG_0031","IMG_0060","IMG_0066","IMG_0069","IMG_0594",
                    "IMG_0595","IMG_0606","IMG_0891","IMG_1957","IMG_1958",
                    "IMG_1959","IMG_1960","IMG_2019","IMG_2023","IMG_2025",
                  ].map((name, i) => (
                    <div
                      key={i}
                      style={{
                        flex: "0 0 auto",
                        width: 160,
                        height: 220,
                        borderRadius: 14,
                        overflow: "hidden",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <img
                        src={`/images/projeler/${name}.JPG.jpeg`}
                        alt=""
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      />
                    </div>
                  ))}
                </div>
                <a href="/projects" className="artwork-strip-link">
                  <span className="artwork-strip-label">Projeler</span>
                  <span className="artwork-strip-arrow">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                </a>
              </div>

              {/* Sağ — kısa açıklama metni */}
              <div style={{ flex: "1 1 320px", color: "#ffffff", marginTop: "-16px" }}>
                <p
                  style={{
                    fontSize: "clamp(18px, 1.8vw, 24px)",
                    fontWeight: 500,
                    lineHeight: 1.5,
                    margin: "0 0 16px",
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
            texts={["Skin", "Soul", "Story"]}
            morphTime={1}
            cooldownTime={0.25}
            className="font-bold"
            textClassName="text-[#0a0a0a] font-mono uppercase tracking-[-0.04em]"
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
