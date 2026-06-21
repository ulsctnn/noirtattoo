import type { Metadata } from "next";
import FooterSection from "@/components/FooterSection";
import AboutHero from "@/components/sections/AboutHero";
import AboutBio from "@/components/sections/AboutBio";
import { getLocale } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://noirtattoostudio.com";
  const prefix = locale === "tr" ? "" : `/${locale}`;

  const titles: Record<string, string> = {
    tr: "Hakkımda — Eren Can Kaya | Konyaaltı Antalya Dövmeci",
    en: "About — Eren Can Kaya | Tattoo Artist Konyaaltı Antalya",
    de: "Über mich — Eren Can Kaya | Tattoo Artist Konyaaltı Antalya",
  };
  const descriptions: Record<string, string> = {
    tr: "Eren Can Kaya — Antalya Konyaaltı'nın deneyimli dövme sanatçısı. 10 yılı aşkın sürede Japon dövme, Black & Grey realizm ve özel tasarım.",
    en: "Eren Can Kaya — experienced tattoo artist in Antalya Konyaaltı. Over 10 years of Japanese tattooing, Black & Grey realism, and custom design.",
    de: "Eren Can Kaya — erfahrener Tattoo-Künstler in Antalya Konyaaltı. Über 10 Jahre japanische Tätowierkunst, Black & Grey Realismus und individuelles Design.",
  };

  return {
    title: titles[locale] || titles.tr,
    description: descriptions[locale] || descriptions.tr,
    alternates: {
      canonical: `${prefix}/about`,
      languages: {
        tr: "/about",
        en: "/en/about",
        de: "/de/about",
      },
    },
    openGraph: {
      title: titles[locale] || titles.tr,
      description: descriptions[locale] || descriptions.tr,
      url: `${SITE_URL}${prefix}/about`,
    },
  };
}

export default function AboutPage() {
  return (
    <main style={{ background: "#ffffff" }}>
      <AboutHero />
      <AboutBio />
      <FooterSection />
    </main>
  );
}
