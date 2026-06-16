import FloatingNav from "@/components/FloatingNav";
import FooterSection from "@/components/FooterSection";
import AboutHero from "@/components/sections/AboutHero";
import AboutBio from "@/components/sections/AboutBio";

export default function AboutPage() {
  return (
    <main style={{ background: "#ffffff" }}>
      <AboutHero />
      <AboutBio />
      <FooterSection />
      <FloatingNav />
    </main>
  );
}
