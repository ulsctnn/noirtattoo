import FloatingNav from "@/components/FloatingNav";
import HeroSection from "@/components/sections/HeroSection";
import LogoMarquee from "@/components/sections/LogoMarquee";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <main style={{ background: "#ffffff" }}>
      <HeroSection />
      <LogoMarquee />
      <FooterSection />
      <FloatingNav />
    </main>
  );
}
