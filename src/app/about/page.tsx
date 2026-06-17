import type { Metadata } from "next";
import FloatingNav from "@/components/FloatingNav";
import FooterSection from "@/components/FooterSection";
import AboutHero from "@/components/sections/AboutHero";
import AboutBio from "@/components/sections/AboutBio";

export const metadata: Metadata = {
  title: "Hakkımda",
  description:
    "Eren Can Kaya — 10 yılı aşkın deneyimle Japon dövme sanatı, Black & Grey realizm ve özel tasarım dövmeler. Antalya'da kişiye özel, zamansız dövmeler.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Hakkımda | Noir Tattoo",
    description:
      "Eren Can Kaya — Japon dövme sanatı, Black & Grey realizm ve özel tasarım dövmeler.",
    url: "/about",
  },
};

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
