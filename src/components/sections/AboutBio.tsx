"use client";

import { motion } from "framer-motion";
import { CSSProperties } from "react";
import { Typewriter } from "@/components/ui/typewriter-text";

const paragraphs = [
  "10 yılı aşkın süredir kariyerimi, teknik hassasiyeti sanatsal ifadeyle birleştiren kişiye özel dövme çalışmaları üretmeye adadım.",
  "Japon dövme sanatı, Black & Grey realizm ve özel tasarım dövmeler üzerine uzmanlaşarak, her müşterinin hikayesine ve anatomisine uyum sağlayan zamansız dövmeler yaratmayı hedefliyorum.",
  "Türkiye ve Avrupa'da farklı müşterilerle guest artist olarak çalışma deneyimim sayesinde, sanatımı sürekli geliştirirken profesyonel ve detay odaklı bir deneyim sunmaya devam ediyorum.",
  "Her dövme, benzersiz bir iş birliği olarak ele alınır; yıllar içinde güzel yaşlanması ve ömür boyu anlamını koruması amaçlanır.",
];

const tags = ["Japon Dövme Sanatı", "Black & Grey Realizm", "Özel Tasarım"];

const labelStyle: CSSProperties = {
  fontSize: "11px",
  fontFamily: "var(--font-kode), monospace",
  color: "rgba(120,160,0,0.95)",
  letterSpacing: "0.3em",
  textTransform: "uppercase",
  margin: "0 0 18px",
};

export default function AboutBio() {
  return (
    <section style={{ width: "100%", background: "#ffffff", padding: "clamp(64px, 9vw, 140px) 8px" }}>
      <div
        style={{
          maxWidth: 1080,
          margin: "0 auto",
          padding: "0 clamp(16px, 4vw, 56px)",
          display: "grid",
          gridTemplateColumns: "minmax(0, 0.85fr) minmax(0, 1.15fr)",
          gap: "clamp(32px, 6vw, 88px)",
          alignItems: "start",
        }}
        className="about-bio-grid"
      >
        {/* Left — heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p style={labelStyle}>Hakkımda</p>
          <h2
            style={{
              fontSize: "clamp(30px, 4vw, 56px)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              color: "#0a0a0a",
              letterSpacing: "-0.04em",
              lineHeight: 1.02,
              margin: 0,
            }}
          >
            Teknik
            <br />
            hassasiyet,
            <br />
            <span style={{ color: "rgba(120,160,0,0.95)" }}>
              <Typewriter
                text={["sanatsal ifade.", "özgün tasarım.", "zamansız izler."]}
                speed={75}
                cursor="|"
                loop={true}
                deleteSpeed={45}
                blinkCount={3}
                blinkInterval={350}
              />
            </span>
          </h2>
        </motion.div>

        {/* Right — paragraphs + tags */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
        >
          {paragraphs.map((text, i) => (
            <p
              key={i}
              style={{
                fontSize: i === 0 ? "clamp(17px, 1.5vw, 20px)" : "clamp(15px, 1.2vw, 17px)",
                fontFamily: "var(--font-inter), Inter, sans-serif",
                lineHeight: 1.7,
                color: i === 0 ? "#1a1a1a" : "rgba(0,0,0,0.62)",
                margin: 0,
              }}
            >
              {text}
            </p>
          ))}

          {/* Uzmanlık etiketleri */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "10px" }}>
            {tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: "11px",
                  fontFamily: "var(--font-kode), monospace",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#0a0a0a",
                  padding: "8px 14px",
                  borderRadius: "999px",
                  border: "1px solid rgba(0,0,0,0.14)",
                  background: "rgba(204,255,0,0.12)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .about-bio-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
