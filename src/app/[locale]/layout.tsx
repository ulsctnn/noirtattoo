import type { Metadata, Viewport } from "next";
import { Inter, Kode_Mono, Pixelify_Sans, Geist } from "next/font/google";
import "../globals.css";
import LenisProvider from "@/components/LenisProvider";
import PageTransition from "@/components/PageTransition";
import FloatingNav from "@/components/FloatingNav";
import WhatsAppButton from "@/components/WhatsAppButton";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const kodeMono = Kode_Mono({
  variable: "--font-kode",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixel",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://noirtattoostudio.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Noir Tattoo — Konyaaltı Antalya Dövme Stüdyosu",
    template: "%s | Noir Tattoo Antalya",
  },
  description:
    "Antalya Konyaaltı'nda Noir Tattoo — Eren Can Kaya. Japon dövme, Black & Grey realizm, fine line ve özel tasarım. 10 yılı aşkın deneyim, kişiye özel zamansız işler. Randevu: 0551 721 12 70.",
  applicationName: "Noir Tattoo",
  authors: [{ name: "Eren Can Kaya" }, { name: "Noir Tattoo" }],
  creator: "Eren Can Kaya",
  publisher: "Noir Tattoo",
  keywords: [
    "Konyaaltı dövme", "Konyaaltı tattoo", "Konyaaltı dövmeci",
    "Antalya dövme", "Antalya tattoo", "Antalya dövmeci",
    "Noir Tattoo", "Eren Can Kaya", "inkthevoid tattoo",
    "Japon dövme", "irezumi", "black and grey realizm", "fine line dövme",
    "özel tasarım dövme", "dövme kapatma", "cover up dövme",
  ],
  category: "Tattoo Studio",
  alternates: {
    canonical: "/",
    languages: {
      "tr": "/",
      "en": "/en",
      "de": "/de",
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Noir Tattoo",
    title: "Noir Tattoo — Konyaaltı Antalya Dövme Stüdyosu",
    description:
      "Antalya Konyaaltı'nda Eren Can Kaya ile Japon dövme, Black & Grey realizm ve özel tasarım. 10 yılı aşkın deneyim.",
    images: [
      {
        url: "/images/hero1.png",
        width: 1200,
        height: 630,
        alt: "Noir Tattoo — Konyaaltı Antalya Dövme Stüdyosu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Noir Tattoo — Konyaaltı Antalya Dövme Stüdyosu",
    description:
      "Japon dövme, Black & Grey realizm ve özel tasarım. Antalya Konyaaltı'nda kişiye özel dövmeler.",
    images: ["/images/hero1.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["TattooParlor", "LocalBusiness"],
      "@id": `${SITE_URL}/#business`,
      name: "Noir Tattoo",
      alternateName: ["Noir Tattoo Antalya", "Noir Tattoo Konyaaltı", "Inkthevoid Tattoo"],
      description:
        "Antalya Konyaalti'nda Noir Tattoo — Eren Can Kaya tarafindan Japon dovme sanati, Black and Grey realizm, fine line ve ozel tasarim dovmeler. 10 yili askin deneyim.",
      image: [`${SITE_URL}/images/hero1.png`],
      logo: `${SITE_URL}/favicon.svg`,
      url: SITE_URL,
      telephone: "+90 551 721 12 70",
      email: "thevoidink@gmail.com",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Konyaaltı",
        addressLocality: "Antalya",
        addressRegion: "Antalya",
        postalCode: "07070",
        addressCountry: "TR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 36.8817,
        longitude: 30.6453,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "11:00",
          closes: "20:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "11:00",
          closes: "18:00",
        },
      ],
      sameAs: ["https://www.instagram.com/inkthevoid.tattoo/"],
      areaServed: [
        { "@type": "AdministrativeArea", name: "Konyaaltı" },
        { "@type": "City", name: "Antalya" },
      ],
      currenciesAccepted: "TRY",
      paymentAccepted: "Nakit, Kredi Karti",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#artist`,
      name: "Eren Can Kaya",
      jobTitle: "Dovme Sanatcisi",
      description:
        "10 yili askin deneyime sahip Antalya Konyaalti dovme sanatcisi.",
      worksFor: { "@id": `${SITE_URL}/#business` },
      sameAs: ["https://www.instagram.com/inkthevoid.tattoo/"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Noir Tattoo",
      description: "Antalya Konyaalti Dovme Studyosu — Noir Tattoo",
      publisher: { "@id": `${SITE_URL}/#business` },
      inLanguage: ["tr-TR", "en", "de"],
    },
  ],
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${kodeMono.variable} ${pixelify.variable} ${geist.variable}`}
    >
      <body className="min-h-screen antialiased">
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <NextIntlClientProvider messages={messages}>
          <FloatingNav />
          <WhatsAppButton />
          <LenisProvider>
            <PageTransition>{children}</PageTransition>
          </LenisProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
