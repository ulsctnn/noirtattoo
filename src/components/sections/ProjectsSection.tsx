"use client";

import Image from "next/image";

const projects = [
  {
    id: "1",
    category: "ART DIRECTION",
    title: "BEYOND TIME",
    image: "/images/project-beyond-time.webp",
    alt: "Beyond Time",
  },
  {
    id: "2",
    category: "BRAND IDENTITY",
    title: "BRAND REDEFINE",
    image: "/images/project-brand-redefine.webp",
    alt: "Brand Redefine",
  },
  {
    id: "3",
    category: "AD CAMPAIGN",
    title: "EVERY SECOND",
    image: "/images/project-every-second.webp",
    alt: "Every Second",
  },
  {
    id: "4",
    category: "ART DIRECTION",
    title: "TIMELESS MASTERY",
    image: "/images/project-timeless-mastery.webp",
    alt: "Timeless Mastery",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      style={{
        width: "100%",
        padding: "0 8px 8px",
        background: "#ffffff",
      }}
    >
      {/* 2×2 grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px",
        }}
      >
        {projects.map((project) => (
          <div
            key={project.id}
            className="section-card"
            style={{
              position: "relative",
              height: 800,
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            {/* Background image */}
            <Image
              src={project.image}
              alt={project.alt}
              fill
              style={{
                objectFit: "cover",
                transition: "transform 0.6s ease",
              }}
            />

            {/* Dark overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 100%)",
              }}
            />

            {/* Text content */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                zIndex: 1,
              }}
            >
              <p
                style={{
                  fontSize: "11px",
                  fontFamily: "var(--font-kode), monospace",
                  color: "rgba(255,255,255,0.6)",
                  letterSpacing: "0.1em",
                  margin: "0 0 8px",
                  textTransform: "uppercase",
                }}
              >
                {project.category}
              </p>
              <h2
                style={{
                  fontSize: "clamp(32px, 3vw, 48px)",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 500,
                  color: "#ffffff",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  margin: 0,
                  textTransform: "uppercase",
                }}
              >
                {project.title}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
