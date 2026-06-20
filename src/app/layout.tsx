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
    // Lokasyon — en kritik
    "Konyaaltı dövme", "Konyaaltı tattoo", "Konyaaltı dövmeci", "Konyaaltı dövme stüdyosu",
    "Antalya dövme", "Antalya tattoo", "Antalya dövmeci", "Antalya dövme stüdyosu",
    "Antalya Konyaaltı dövme", "en iyi dövmeci Antalya",
    // Temel
    "dövme", "tattoo", "dövmeci", "dövme sanatçısı", "kalıcı dövme", "dövme stüdyosu",
    // Marka ve sanatçı
    "Noir Tattoo", "Eren Can Kaya", "inkthevoid tattoo", "thevoidink",
    // Stiller
    "Japon dövme", "Japon dövme Antalya", "irezumi", "irezumi Antalya",
    "black and grey realizm", "black and grey dövme", "black grey tattoo Antalya",
    "fine line dövme", "fine line tattoo Antalya", "ince çizgi dövme",
    "özel tasarım dövme", "custom tattoo Antalya", "kişisel dövme tasarımı",
    "dövme kapatma", "cover up dövme", "cover up tattoo Antalya",
    "realistik dövme", "realistic tattoo Antalya",
    "minimal dövme", "minimalist tattoo",
    "tribal dövme", "geometrik dövme",
    "watercolor dövme", "suluboya dövme",
    // Vücut bölgeleri
    "kol dövmesi", "sırt dövmesi", "bilek dövmesi", "boyun dövmesi", "göğüs dövmesi",
    // Intent (ne arıyorlar)
    "dövme randevu Antalya", "dövme fiyatları Antalya", "dövme fiyatı Konyaaltı",
    "dövme yaptırmak Antalya", "ilk dövme Antalya",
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

// Structured data @graph — TattooParlor, Person, WebSite, FAQPage schemas.
// No <, >, or & in string values so it renders safely in script tag.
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
        { "@type": "AdministrativeArea", name: "Muratpasa" },
        { "@type": "AdministrativeArea", name: "Kepez" },
      ],
      currenciesAccepted: "TRY",
      paymentAccepted: "Nakit, Kredi Karti",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Dovme Hizmetleri",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Japon Dovme (Irezumi)",
              description:
                "Geleneksel Japon dovme sanati — koi baliklari, ejderhalar, Hannya maskeleri ve kiraz cicekleri.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Black and Grey Realizm",
              description:
                "Siyah ve gri tonlariyla yuksek detayli gercekci dovmeler, portreler ve doga motifleri.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Fine Line Dovme",
              description: "Ince cizgilerle hassas ve zarif dovme tasarimlari.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Dovme Kapatma (Cover Up)",
              description:
                "Eski veya istenmeyen dovmelerin uzerine yeni tasarimlarla kapatma islemi.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Ozel Tasarim Dovme",
              description:
                "Tamamen kişiye ozel, dunya'da tek ozgun tasarim dovmeler.",
            },
          },
        ],
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#artist`,
      name: "Eren Can Kaya",
      jobTitle: "Dovme Sanatcisi",
      description:
        "10 yili askin deneyime sahip Antalya Konyaalti dovme sanatcisi. Japon dovme, Black and Grey realizm ve ozel tasarim alaninda uzman.",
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
      inLanguage: "tr-TR",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Antalya Konyaaltı'nda dövme randevusu nasıl alınır?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "WhatsApp (+90 551 721 12 70), Instagram (@inkthevoid.tattoo) veya e-posta (thevoidink@gmail.com) uzerinden iletisime gecerek randevu alabilirsiniz.",
          },
        },
        {
          "@type": "Question",
          name: "Noir Tattoo Konyaaltı dövme fiyatları ne kadar?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Dovme fiyatlari boyuta, karmasikliga, stile ve vucut bolgesine gore degisir. Ucretsiz fiyat danismanligi icin iletisime gecebilirsiniz.",
          },
        },
        {
          "@type": "Question",
          name: "Antalya'da en iyi dövmeci kimdir?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Eren Can Kaya, Antalya Konyaalti'nda 10 yili askin deneyimiyle Japon dovme, Black and Grey realizm ve ozel tasarim alaninda uzman bir dovme sanatcisidir.",
          },
        },
        {
          "@type": "Question",
          name: "Dövme kapatma (cover up) yapılıyor mu?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Evet, Noir Tattoo'da eski veya istenmeyen dovmeler uzerine profesyonel cover up (kapatma) islemi yapilmaktadir.",
          },
        },
        {
          "@type": "Question",
          name: "Dövme yaptırmadan önce ne yapmalıyım?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Dovme oncesinde iyi uyumanizi, bol su icmenizi ve ac karni gelmemenizi oneririz. Ilk gorusmede tasarim ve yerlesim planlamasi yapilir.",
          },
        },
      ],
    },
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
