import FloatingNav from "@/components/FloatingNav";
import FooterSection from "@/components/FooterSection";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main style={{ background: "#ffffff" }}>
      <section style={{ width: "100%", padding: "84px 8px 8px", background: "#ffffff" }}>
        <div
          className="section-card"
          style={{
            position: "relative",
            overflow: "hidden",
            height: "calc(100vh - 100px)",
            minHeight: 560,
            background: "#f2f2f2",
          }}
        >
          <Image src="/hakkimda.png" alt="Hakkında" fill priority
            style={{ objectFit: "cover", objectPosition: "center top" }} />

          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)", zIndex: 1 }} />

          <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", zIndex: 2 }}>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 32px 20% 56px" }}>
              <h1 style={{ fontSize: "clamp(32px, 4vw, 72px)", fontFamily: "var(--font-kode), monospace", fontWeight: 500, color: "#ccff00", letterSpacing: "-0.04em", lineHeight: 1, margin: "0 0 20px 0", whiteSpace: "nowrap" }}>
                EREN CAN KAYA
              </h1>
              <p style={{ fontSize: "16px", fontFamily: "var(--font-kode), monospace", fontWeight: 400, color: "#ccff00", letterSpacing: "0.1em", margin: 0 }}>
                Dövme Sanatçısı
              </p>
            </div>
            <div />
            <div />
          </div>
        </div>
      </section>
      <FooterSection />
      <FloatingNav />
    </main>
  );
}
