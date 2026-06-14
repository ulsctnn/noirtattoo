import FloatingNav from "@/components/FloatingNav";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AboutSection from "@/components/sections/AboutSection";
import ClientsSection from "@/components/sections/ClientsSection";
import ServicesMilestonesSection from "@/components/sections/ServicesMilestonesSection";
import JournalSection from "@/components/sections/JournalSection";
import ContactSection from "@/components/sections/ContactSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <main style={{ background: "#000000" }}>
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ClientsSection />
      <ServicesMilestonesSection />
      <JournalSection />
      <ContactSection />
      <FooterSection />
      <FloatingNav />
      {/* Bottom padding so nav doesn't overlap footer */}
      <div style={{ height: 120 }} />
    </main>
  );
}
