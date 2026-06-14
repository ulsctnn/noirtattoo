"use client";

import Image from "next/image";

const posts = [
  {
    id: "1",
    title: "How AI is Transforming Design in 2025",
    category: "AI DESIGN",
    image: "/images/journal-ai-design.jpg",
    alt: "How AI is Transforming Design in 2025",
  },
  {
    id: "2",
    title: "How to Choose the Right Palette for Your Brand",
    category: "VISUAL DESIGN",
    image: "/images/service-uiux.jpg",
    alt: "How to Choose the Right Palette for Your Brand",
  },
  {
    id: "3",
    title: "10 Web Design Trends That Will Dominate This Year",
    category: "TRENDS",
    image: "/images/journal-web-trends.jpg",
    alt: "10 Web Design Trends That Will Dominate This Year",
  },
];

export default function JournalSection() {
  return (
    <section
      id="journal"
      style={{
        width: "100%",
        padding: "0 8px 8px",
        background: "#000000",
      }}
    >
      <div
        className="section-card"
        style={{
          padding: "60px",
          minHeight: 996,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "60px",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(64px, 9vw, 120px)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              color: "#ffffff",
              letterSpacing: "-0.04em",
              lineHeight: 1,
              margin: 0,
              textTransform: "uppercase",
            }}
          >
            JOURNAL
          </h2>
          <p
            style={{
              fontSize: "13px",
              fontFamily: "var(--font-inter), Inter, sans-serif",
              color: "rgba(255,255,255,0.6)",
              maxWidth: 340,
              lineHeight: 1.75,
              margin: 0,
              textAlign: "right",
              paddingTop: "8px",
            }}
          >
            Our journal is where design meets thought leadership. From industry
            trends to creative breakthroughs, we share insights that inspire,
            challenge, and push the boundaries of design.
          </p>
        </div>

        {/* Journal cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
            flex: 1,
          }}
        >
          {posts.map((post) => (
            <div
              key={post.id}
              style={{
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
              }}
            >
              {/* Image */}
              <div
                style={{
                  position: "relative",
                  borderRadius: "16px",
                  overflow: "hidden",
                  flex: 1,
                  minHeight: 500,
                }}
              >
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  style={{
                    objectFit: "cover",
                    transition: "transform 0.5s ease",
                  }}
                />
              </div>

              {/* Text */}
              <div style={{ padding: "16px 0 0" }}>
                <h3
                  style={{
                    fontSize: "15px",
                    fontFamily: "var(--font-inter), Inter, sans-serif",
                    fontWeight: 500,
                    color: "#ffffff",
                    margin: "0 0 8px",
                    lineHeight: 1.4,
                  }}
                >
                  {post.title}
                </h3>
                <span
                  style={{
                    fontSize: "11px",
                    fontFamily: "var(--font-kode), monospace",
                    color: "rgba(255,255,255,0.4)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  {post.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
