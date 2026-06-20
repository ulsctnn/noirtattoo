import type { Metadata } from "next";
import FooterSection from "@/components/FooterSection";
import AboutHero from "@/components/sections/AboutHero";
import AboutBio from "@/components/sections/AboutBio";

export const metadata: Metadata = {
  title: "Hakkımda — Eren Can Kaya | Konyaaltı Antalya Dövmeci",
  description:
    "Eren Can Kaya — Antalya Konyaaltı'nın deneyimli dövme sanatçısı. 10 yılı aşkın sürede Japon dövme, Black & Grey realizm ve özel tasarım. Hikâyemi, yaklaşımımı ve çalışmalarımı keşfedin.",
  alternates: { canonical: "/about" },
  keywords: [
    "Eren Can Kaya", "Antalya dövmeci", "Konyaaltı dövmeci",
    "dövme sanatçısı Antalya", "Japon dövme ustası Antalya",
    "Noir Tattoo sanatçı", "inkthevoid",
  ],
  openGraph: {
    title: "Hakkımda — Eren Can Kaya | Noir Tattoo Konyaaltı",
    description:
      "Eren Can Kaya — Antalya Konyaaltı'nda 10 yılı aşkın deneyimle Japon dövme, Black & Grey realizm ve özel tasarım.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <main style={{ background: "#ffffff" }}>
      <AboutHero />
      <AboutBio />
      <FooterSection />
    </main>
  );
}
