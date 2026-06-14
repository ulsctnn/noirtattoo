import FloatingNav from "@/components/FloatingNav";
import FooterSection from "@/components/FooterSection";
import Image from "next/image";

export default function ProjectsPage() {
  return (
    <main style={{ background: "#ffffff" }}>
      <section
        style={{
          width: "100%",
          padding: "84px 8px 8px",
          background: "#ffffff",
        }}
      >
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
          <Image
            src="/images/hero1.png"
            alt="Projects"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center top" }}
          />

          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              zIndex: 1,
            }}
          >
            {/* Left */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: "60px 32px 60px 56px",
              }}
            >
              <h1
                style={{
                  fontSize: "clamp(52px, 5.5vw, 88px)",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 500,
                  color: "#ccff00",
                  letterSpacing: "-0.04em",
                  lineHeight: 1,
                  margin: "0 0 20px 0",
                }}
              >
                PROJECTS
              </h1>
              <p
                style={{
                  fontSize: "16px",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 400,
                  color: "#ccff00",
                  letterSpacing: "0.1em",
                  margin: 0,
                }}
              >
                Selected Works
              </p>
            </div>

            {/* Center */}
            <div />

            {/* Right */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: "60px 56px 60px 32px",
              }}
            >
              <p
                style={{
                  fontSize: "14px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  color: "rgba(0,0,0,0.55)",
                  lineHeight: 1.8,
                  margin: 0,
                  maxWidth: 300,
                }}
              >
                A curated collection of tattoo work spanning blackwork,
                geometric, illustrative, and custom designs. Each piece tells
                a unique story.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
      <FloatingNav />
    </main>
  );
}
