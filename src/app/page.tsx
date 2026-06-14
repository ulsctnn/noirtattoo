import FloatingNav from "@/components/FloatingNav";
import HeroSection from "@/components/sections/HeroSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <main style={{ background: "#ffffff" }}>
      <HeroSection />
      <FooterSection />
      <FloatingNav />
    </main>
  );
}
