import type { Metadata } from "next";
import Link from "next/link";
import FooterSection from "@/components/FooterSection";

export const metadata: Metadata = {
  title: "Dövme Hizmetleri — Japon, Black & Grey, Fine Line | Noir Tattoo Konyaaltı",
  description:
    "Antalya Konyaaltı Noir Tattoo dövme hizmetleri: Japon dövme (irezumi), Black & Grey realizm, fine line, dövme kapatma (cover up) ve özel tasarım. Eren Can Kaya ile randevu: 0551 721 12 70.",
  alternates: { canonical: "/hizmetler" },
  keywords: [
    "Antalya dövme hizmetleri", "Konyaaltı dövme hizmetleri",
    "Japon dövme Antalya", "irezumi Antalya",
    "black and grey realizm Antalya", "black grey dövme Konyaaltı",
    "fine line dövme Antalya", "ince çizgi dövme",
    "dövme kapatma Antalya", "cover up dövme Antalya", "eski dövme kapatma",
    "özel tasarım dövme Antalya", "custom tattoo Konyaaltı",
    "tribal dövme Antalya", "geometrik dövme Antalya",
    "dövme fiyatları Antalya", "dövme randevu Konyaaltı",
  ],
  openGraph: {
    title: "Dövme Hizmetleri | Noir Tattoo Konyaaltı Antalya",
    description:
      "Japon dövme, Black & Grey realizm, fine line, cover up ve özel tasarım. Antalya Konyaaltı dövme stüdyosu Noir Tattoo.",
    url: "/hizmetler",
  },
};

const services = [
  {
    slug: "japon-dovme",
    title: "Japon Dövme (Irezumi)",
    tag: "Japon dövme Antalya • irezumi • geleneksel Japon tattoo",
    icon: "鯉",
    description:
      "Geleneksel Japon dövme sanatının modern yorumu. Koi balıkları, ejderhalar, Hannya maskeleri, kiraz çiçekleri ve çarpıcı Hokusai dalgaları. Her tasarım, Japon ikonografisinin derinliğini Konyaaltı atölyemizde hayata geçiriyor. Büyük format kompozisyonlar, tam kol (sleeve) ve sırt çalışmalarında uzmanız.",
  },
  {
    slug: "black-grey-realizm",
    title: "Black & Grey Realizm",
    tag: "black and grey dövme Antalya • realistik dövme • gerçekçi tattoo",
    icon: "◐",
    description:
      "Siyah ve gri tonlarının büyüsüyle yaratılan yüksek detaylı gerçekçi çalışmalar. Portreler, doğa motifleri, hayvan tasarımları ve 3D etkili kompozisyonlar. Deriye işlenmiş fotoğraf estetiği. Her gölge katmanı, her ton geçişi titizlikle hesaplanır.",
  },
  {
    slug: "fine-line",
    title: "Fine Line Dövme",
    tag: "fine line dövme Antalya • ince çizgi dövme • minimalist tattoo",
    icon: "—",
    description:
      "Hassas, zarif ve zamansız. İnce çizgilerle oluşturulan minimalist tasarımlar, botanik motifler, geometrik formlar ve tipografi. İlk dövmeniz için ideal — küçük ama anlamlı, sade ama güçlü çalışmalar. Bilek, boyun, köprücük kemiği ve kaburgada özellikle etkili.",
  },
  {
    slug: "dovme-kapatma",
    title: "Dövme Kapatma (Cover Up)",
    tag: "dövme kapatma Antalya • cover up tattoo • eski dövme kapatma",
    icon: "↺",
    description:
      "Eski, soluk veya pişmanlık duyduğunuz dövmeleri yeni bir sanat eserine dönüştürüyoruz. Her cover up, başlı başına özgün bir tasarım sürecidir; sadece üstünü kapatmıyoruz, yeni bir hikâye yazıyoruz. Konyaaltı atölyemizde ücretsiz danışma randevusu alın.",
  },
  {
    slug: "ozel-tasarim",
    title: "Özel Tasarım Dövme",
    tag: "özel tasarım dövme Antalya • custom tattoo • kişisel dövme",
    icon: "✦",
    description:
      "Tamamen size özel, dünyada tek. Hikâyenizi, anınızı veya hayal ettiğiniz görseli birlikte tasarlıyoruz. Ön görüşmeden eskize, eskizden deriye — sürecin her adımında yanınızdayız. Tasarım süreci kapsamlı ve katılımcı; nihai sonuç %100 özgün.",
  },
  {
    slug: "tribal-geometrik",
    title: "Tribal & Geometrik Dövme",
    tag: "tribal dövme Antalya • geometrik dövme • Polinezya tattoo",
    icon: "△",
    description:
      "Polinezya, Maori ve çağdaş geometrik motifler. Güçlü kompozisyonlar ve ritimsel desenler, vücudun anatomisine uyumlu akışkan çalışmalar. Siyah mürekkebin yoğunluğu ve simetrinin gücüyle anlam yüklü dövmeler.",
  },
];

export default function HizmetlerPage() {
  return (
    <main style={{ background: "#000000" }}>
      {/* Hero */}
      <section
        style={{
          padding: "140px clamp(24px, 5vw, 80px) 80px",
          background: "#000000",
        }}
      >
        <p
          style={{
            fontSize: "11px",
            fontFamily: "var(--font-kode), monospace",
            color: "rgba(204,255,0,0.7)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            margin: "0 0 20px",
          }}
        >
          Antalya • Konyaaltı
        </p>
        <h1
          style={{
            fontSize: "clamp(44px, 6vw, 96px)",
            fontFamily: "var(--font-kode), monospace",
            fontWeight: 500,
            color: "#ffffff",
            letterSpacing: "-0.04em",
            lineHeight: 1,
            margin: "0 0 28px",
          }}
        >
          DÖVME<br />HİZMETLERİ
        </h1>
        <p
          style={{
            fontSize: "clamp(15px, 1.4vw, 18px)",
            fontFamily: "var(--font-inter), Inter, sans-serif",
            color: "rgba(255,255,255,0.6)",
            maxWidth: "580px",
            lineHeight: 1.75,
            margin: 0,
          }}
        >
          Antalya Konyaaltı atölyesinde her çizginin arkasında bir niyet var.
          Eren Can Kaya ile 10 yılı aşkın deneyim, sınırları zorlayan teknik
          ve deriye işlenen hikâyeler.
        </p>
      </section>

      {/* Services grid */}
      <section
        aria-label="Dövme hizmetleri listesi"
        style={{
          padding: "0 clamp(12px, 2vw, 24px) clamp(60px, 8vw, 120px)",
          background: "#000000",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 440px), 1fr))",
            gap: "2px",
          }}
        >
          {services.map((s) => (
            <article
              key={s.slug}
              id={s.slug}
              style={{
                background: "#0a0a0a",
                border: "1px solid rgba(255,255,255,0.06)",
                padding: "clamp(32px, 3vw, 52px)",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  fontSize: "clamp(28px, 3vw, 40px)",
                  lineHeight: 1,
                  color: "#ccff00",
                  fontFamily: "var(--font-kode), monospace",
                }}
              >
                {s.icon}
              </span>
              <h2
                style={{
                  fontSize: "clamp(19px, 1.7vw, 25px)",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 500,
                  color: "#ffffff",
                  letterSpacing: "-0.02em",
                  margin: 0,
                }}
              >
                {s.title}
              </h2>
              <p
                style={{
                  fontSize: "10px",
                  fontFamily: "var(--font-kode), monospace",
                  color: "rgba(204,255,0,0.45)",
                  letterSpacing: "0.08em",
                  margin: 0,
                  textTransform: "uppercase",
                  lineHeight: 1.6,
                }}
              >
                {s.tag}
              </p>
              <p
                style={{
                  fontSize: "15px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  color: "rgba(255,255,255,0.62)",
                  lineHeight: 1.75,
                  margin: 0,
                }}
              >
                {s.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ — featured snippet bait */}
      <section
        aria-label="Sık sorulan sorular"
        style={{
          padding: "clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)",
          background: "#080808",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <h2
          style={{
            fontSize: "clamp(22px, 2.5vw, 36px)",
            fontFamily: "var(--font-kode), monospace",
            fontWeight: 500,
            color: "#ccff00",
            letterSpacing: "-0.02em",
            margin: "0 0 40px",
          }}
        >
          Sık Sorulan Sorular
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 500px), 1fr))",
            gap: "24px",
            maxWidth: "1080px",
          }}
        >
          {[
            {
              q: "Dövme randevusu nasıl alınır?",
              a: "WhatsApp (+90 551 721 12 70), Instagram (@inkthevoid.tattoo) veya e-posta (thevoidink@gmail.com) üzerinden iletişime geçerek randevu alabilirsiniz. İlk görüşme ücretsizdir.",
            },
            {
              q: "Konyaaltı dövme fiyatları ne kadar?",
              a: "Dövme fiyatları boyuta, karmaşıklığa, stile ve vücut bölgesine göre değişir. Tasarımınızı paylaşmanız halinde ücretsiz fiyat danışmanlığı yapılmaktadır.",
            },
            {
              q: "Dövme kapatma (cover up) mümkün mü?",
              a: "Evet. Eski, soluk veya istenmeyen dövmeler üzerine profesyonel cover up çalışması yapılmaktadır. Ücretsiz danışma için iletişime geçin.",
            },
            {
              q: "İlk dövme için ne önerirsiniz?",
              a: "İlk dövme için fine line veya minimal tasarımlar ideal başlangıçtır. Seçim sürecinde yönlendirme yapılmakta, prosedür ve bakım konusunda detaylı bilgi verilmektedir.",
            },
            {
              q: "Dövmeden önce ne yapmalıyım?",
              a: "İyi uyumanız, bol su içmeniz ve tok karnına gelmenizi öneririz. Alkol ve kan sulandırıcıları 24 saat öncesinden bırakmanız gerekmektedir.",
            },
            {
              q: "Dövme iyileşme süresi ne kadar?",
              a: "Yüzeysel iyileşme ortalama 2–3 haftada tamamlanır. Derin doku iyileşmesi 2–3 ay sürebilir. Bakım talimatları randevu sonrasında detaylı olarak aktarılır.",
            },
          ].map(({ q, a }) => (
            <div key={q} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h3
                style={{
                  fontSize: "15px",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 500,
                  color: "#ffffff",
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                {q}
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "clamp(60px, 8vw, 120px) clamp(24px, 5vw, 80px)",
          background: "#000000",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "28px",
        }}
      >
        <p
          style={{
            fontSize: "11px",
            fontFamily: "var(--font-kode), monospace",
            color: "rgba(204,255,0,0.6)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            margin: 0,
          }}
        >
          Antalya Konyaaltı Dövme Stüdyosu
        </p>
        <h2
          style={{
            fontSize: "clamp(28px, 3.5vw, 52px)",
            fontFamily: "var(--font-kode), monospace",
            fontWeight: 500,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            margin: 0,
            maxWidth: "640px",
          }}
        >
          Fikrinizi Gerçeğe Dönüştürelim
        </h2>
        <p
          style={{
            fontSize: "clamp(14px, 1.2vw, 17px)",
            fontFamily: "var(--font-inter), Inter, sans-serif",
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.75,
            maxWidth: "480px",
            margin: 0,
          }}
        >
          WhatsApp, Instagram veya e-posta ile iletişime geçin.
          İlk danışma ücretsizdir.
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <Link
            href="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "15px 34px",
              borderRadius: "100px",
              background: "#ccff00",
              color: "#000000",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 600,
              fontSize: "13px",
              letterSpacing: "0.1em",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            Randevu Al
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link
            href="/projects"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "15px 34px",
              borderRadius: "100px",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "rgba(255,255,255,0.75)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              fontSize: "13px",
              letterSpacing: "0.1em",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            Galeriyi Gör
          </Link>
        </div>
      </section>

      <div style={{ background: "linear-gradient(to bottom, #000000 0%, #ffffff 100%)" }}>
        <FooterSection />
      </div>
    </main>
  );
}
