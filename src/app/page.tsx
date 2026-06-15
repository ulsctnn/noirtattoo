import FloatingNav from "@/components/FloatingNav";
import HeroSection from "@/components/sections/HeroSection";
import LogoMarquee from "@/components/sections/LogoMarquee";
import IrreGallery from "@/components/sections/IrreGallery";
import FooterSection from "@/components/FooterSection";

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
            "linear-gradient(to bottom, #ffffff 0%, #000000 13%, #000000 78%, #ffffff 100%)",
        }}
      >
        <LogoMarquee />
        <IrreGallery />
        <FooterSection />
      </div>

      <FloatingNav />
    </main>
  );
}
