"use client";

import { useState } from "react";
import Image from "next/image";

const services = [
  {
    id: "1",
    number: "01",
    name: "Strategy",
    image: "/images/service-strategy.webp",
    alt: "Strategy",
    description:
      "we craft digital experiences that elevate brands and engage audiences. Our services blend creativity with strategy, ensuring every design is not just visually striking but also results-driven.",
  },
  {
    id: "2",
    number: "02",
    name: "Web Design",
    image: "/images/service-webdesign.jpg",
    alt: "Web Design",
    description:
      "we craft digital experiences that elevate brands and engage audiences. Our services blend creativity with strategy, ensuring every design is not just visually striking but also results-driven.",
  },
  {
    id: "3",
    number: "03",
    name: "Branding",
    image: "/images/service-branding.jpg",
    alt: "Branding",
    description:
      "we craft digital experiences that elevate brands and engage audiences. Our services blend creativity with strategy, ensuring every design is not just visually striking but also results-driven.",
  },
  {
    id: "4",
    number: "04",
    name: "UI/UX",
    image: "/images/service-uiux.jpg",
    alt: "UI/UX",
    description:
      "we craft digital experiences that elevate brands and engage audiences. Our services blend creativity with strategy, ensuring every design is not just visually striking but also results-driven.",
  },
];

export default function ServicesMilestonesSection() {
  const [activeService, setActiveService] = useState(0);

  return (
    <section
      style={{
        width: "100%",
        padding: "0 8px 8px",
        background: "#ffffff",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px",
        }}
      >
        {/* Services panel */}
        <div
          className="section-card"
          style={{
            padding: "40px",
            minHeight: 800,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(40px, 4vw, 56px)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              color: "#ffffff",
              letterSpacing: "-0.03em",
              margin: "0 0 32px",
              textTransform: "uppercase",
            }}
          >
            SERVICES
          </h2>

          {/* Stacked images */}
          <div
            style={{
              position: "relative",
              height: 320,
              marginBottom: "28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {services.map((service, i) => {
              const offset = (i - activeService) * 18;
              const rotate = (i - activeService) * -6;
              const zIndex = services.length - Math.abs(i - activeService);
              const isActive = i === activeService;

              return (
                <div
                  key={service.id}
                  style={{
                    position: "absolute",
                    width: 200,
                    height: 266,
                    borderRadius: "16px",
                    overflow: "hidden",
                    transform: `translateX(${offset}px) rotate(${rotate}deg)`,
                    zIndex,
                    transition: "transform 0.4s ease, opacity 0.4s ease",
                    opacity: isActive ? 1 : 0.7,
                    boxShadow: isActive
                      ? "0 20px 60px rgba(0,0,0,0.5)"
                      : "0 8px 20px rgba(0,0,0,0.3)",
                  }}
                >
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
              );
            })}
          </div>

          {/* Pill selector */}
          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginBottom: "24px",
              justifyContent: "center",
            }}
          >
            {services.map((service, i) => (
              <button
                key={service.id}
                onClick={() => setActiveService(i)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 16px",
                  borderRadius: "100px",
                  border: "none",
                  cursor: "pointer",
                  background:
                    i === activeService
                      ? "rgb(255,255,255)"
                      : "rgba(255,255,255,0.1)",
                  color: i === activeService ? "#000000" : "#ffffff",
                  fontSize: "12px",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  transition: "background 0.2s ease, color 0.2s ease",
                }}
              >
                <span style={{ opacity: 0.6 }}>{service.number}</span>
                <span>{service.name}</span>
              </button>
            ))}
          </div>

          {/* Description */}
          <p
            style={{
              fontSize: "13px",
              fontFamily: "var(--font-inter), Inter, sans-serif",
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.75,
              margin: "0",
              textAlign: "center",
              maxWidth: 420,
              alignSelf: "center",
            }}
          >
            {services[activeService].description}
          </p>
        </div>

        {/* Milestones panel */}
        <div
          className="section-card"
          style={{
            padding: "40px",
            minHeight: 800,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(40px, 4vw, 56px)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              color: "#ffffff",
              letterSpacing: "-0.03em",
              margin: "0 0 40px",
              textTransform: "uppercase",
            }}
          >
            MILESTONES
          </h2>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            {/* Experience */}
            <div style={{ marginBottom: "40px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "4px",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    fontSize: "clamp(80px, 8vw, 120px)",
                    fontFamily: "var(--font-kode), monospace",
                    fontWeight: 500,
                    color: "#ffffff",
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                  }}
                >
                  7
                </span>
                <span
                  style={{
                    fontSize: "clamp(40px, 5vw, 72px)",
                    fontFamily: "var(--font-kode), monospace",
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.4)",
                    lineHeight: 1,
                  }}
                >
                  +
                </span>
              </div>
              <p
                style={{
                  fontSize: "13px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  color: "rgba(255,255,255,0.5)",
                  margin: 0,
                  letterSpacing: "0.02em",
                }}
              >
                Extensive Industry Experience
              </p>
            </div>

            {/* Divider */}
            <div
              style={{
                height: "1px",
                background: "rgb(69,69,69)",
                marginBottom: "40px",
              }}
            />

            {/* Projects */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "4px",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    fontSize: "clamp(80px, 8vw, 120px)",
                    fontFamily: "var(--font-kode), monospace",
                    fontWeight: 500,
                    color: "#ffffff",
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                  }}
                >
                  24
                </span>
                <span
                  style={{
                    fontSize: "clamp(40px, 5vw, 72px)",
                    fontFamily: "var(--font-kode), monospace",
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.4)",
                    lineHeight: 1,
                  }}
                >
                  +
                </span>
              </div>
              <p
                style={{
                  fontSize: "13px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  color: "rgba(255,255,255,0.5)",
                  margin: 0,
                  letterSpacing: "0.02em",
                }}
              >
                Projects Completed
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
