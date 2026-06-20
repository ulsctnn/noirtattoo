import type { Metadata, Viewport } from "next";
import { Inter, Kode_Mono, Pixelify_Sans, Geist } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import PageTransition from "@/components/PageTransition";
import FloatingNav from "@/components/FloatingNav";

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

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://noirtattoo.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Noir Tattoo — Antalya Dövme Stüdyosu",
    template: "%s | Noir Tattoo",
  },
  description:
    "Antalya'da Noir Tattoo — Japon dövme sanatı, Black & Grey realizm ve özel tasarım dövmeler. Kişiye özel, zamansız ve sınırları zorlayan çalışmalar için randevu alın.",
  applicationName: "Noir Tattoo",
  authors: [{ name: "Noir Tattoo" }],
  creator: "Noir Tattoo",
  publisher: "Noir Tattoo",
  keywords: [
    "dövme",
    "tattoo",
    "Antalya dövme",
    "Antalya tattoo",
    "dövme stüdyosu",
    "Noir Tattoo",
    "Japon dövme",
    "black and grey realizm",
    "özel tasarım dövme",
    "dövme sanatçısı",
    "Eren Can Kaya",
    "kalıcı dövme",
  ],
  category: "Tattoo Studio",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Noir Tattoo",
    title: "Noir Tattoo — Antalya Dövme Stüdyosu",
    description:
      "Japon dövme sanatı, Black & Grey realizm ve özel tasarım dövmeler. Antalya'da kişiye özel, zamansız dövmeler.",
    images: [
      {
        url: "/images/hero1.png",
        width: 1200,
        height: 630,
        alt: "Noir Tattoo — Antalya Dövme Stüdyosu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Noir Tattoo — Antalya Dövme Stüdyosu",
    description:
      "Japon dövme sanatı, Black & Grey realizm ve özel tasarım dövmeler. Antalya'da kişiye özel dövmeler.",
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
  // Gerçek responsive: mobil cihaz kendi genişliğinde açılır. Sabit 720 ölçekleme
  // hile'si kaldırıldı — açılışta zoom flash yapıyordu ve UI küçük kalıyordu.
  // Bölümler clamp()/vw/% ile akışkan; mobil özel ayar gerekenler max-md: ile
  // hedeflenir (masaüstüne dokunulmadan). initialScale=1 ile açılış net.
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

// Static, trusted LocalBusiness data for Google rich results.
// No <, >, or & in any string value so it renders safely as a text node.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TattooParlor",
  name: "Noir Tattoo",
  description:
    "Antalya'da Japon dövme sanatı, Black and Grey realizm ve özel tasarım dövmeler yapan dövme stüdyosu.",
  image: `${SITE_URL}/images/hero1.png`,
  url: SITE_URL,
  telephone: "+90 551 721 12 70",
  email: "thevoidink@gmail.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Antalya",
    addressCountry: "TR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 36.8718,
    longitude: 30.6316,
  },
  sameAs: ["https://www.instagram.com/inkthevoid.tattoo/"],
  areaServed: "Antalya",
  knowsAbout: [
    "Japon Dövme Sanatı",
    "Black and Grey Realizm",
    "Özel Tasarım Dövme",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${kodeMono.variable} ${pixelify.variable} ${geist.variable}`}>
      <body className="min-h-screen antialiased">
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <FloatingNav />
        <LenisProvider>
          <PageTransition>{children}</PageTransition>
        </LenisProvider>
      </body>
    </html>
  );
}
