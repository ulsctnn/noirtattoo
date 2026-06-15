import FloatingNav from "@/components/FloatingNav";
import FooterSection from "@/components/FooterSection";
import AboutHero from "@/components/sections/AboutHero";

export default function AboutPage() {
  return (
    <main style={{ background: "#ffffff" }}>
      <AboutHero />
      <FooterSection />
      <FloatingNav />
    </main>
  );
}
