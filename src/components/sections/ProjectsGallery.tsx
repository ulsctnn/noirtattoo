"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const IMAGES = [
  "/images/projeler/IMG_0031.JPG.jpeg",
  "/images/projeler/IMG_0060.JPG.jpeg",
  "/images/projeler/IMG_0066.JPG.jpeg",
  "/images/projeler/IMG_0069.JPG.jpeg",
  "/images/projeler/IMG_0594.JPG.jpeg",
  "/images/projeler/IMG_0595.JPG.jpeg",
  "/images/projeler/IMG_0606.JPG.jpeg",
  "/images/projeler/IMG_0891.JPG.jpeg",
  "/images/projeler/IMG_1957.JPG.jpeg",
  "/images/projeler/IMG_1958.JPG.jpeg",
  "/images/projeler/IMG_1959.JPG.jpeg",
  "/images/projeler/IMG_1960.JPG.jpeg",
  "/images/projeler/IMG_1961.JPG.jpeg",
  "/images/projeler/IMG_2019.JPG.jpeg",
  "/images/projeler/IMG_2023.JPG.jpeg",
  "/images/projeler/IMG_2025.JPG.jpeg",
  "/images/projeler/IMG_2029.JPG.jpeg",
  "/images/projeler/IMG_2030.JPG.jpeg",
  "/images/projeler/IMG_2035.JPG.jpeg",
  "/images/projeler/IMG_2177.JPG.jpeg",
  "/images/projeler/IMG_3370.JPG.jpeg",
  "/images/projeler/IMG_3417.JPG.jpeg",
  "/images/projeler/IMG_3878.JPG.jpeg",
  "/images/projeler/IMG_3879.JPG.jpeg",
  "/images/projeler/IMG_3884.JPG.jpeg",
  "/images/projeler/IMG_3886.JPG.jpeg",
  "/images/projeler/IMG_4226.JPG.jpeg",
  "/images/projeler/IMG_4490.JPG.jpeg",
  "/images/projeler/IMG_4567.JPG.jpeg",
  "/images/projeler/IMG_4744.JPG.jpeg",
  "/images/projeler/IMG_4776.JPG.jpeg",
  "/images/projeler/IMG_4777.JPG.jpeg",
  "/images/projeler/IMG_4779.JPG.jpeg",
  "/images/projeler/IMG_4781.JPG.jpeg",
  "/images/projeler/IMG_5166.JPG.jpeg",
  "/images/projeler/IMG_6752.JPG.jpeg",
  "/images/projeler/IMG_6753.JPG.jpeg",
  "/images/projeler/IMG_6825.JPG.jpeg",
  "/images/projeler/IMG_7455.JPG.jpeg",
  "/images/projeler/IMG_7456.JPG.jpeg",
  "/images/projeler/IMG_7458.JPG.jpeg",
  "/images/projeler/IMG_7459.JPG.jpeg",
  "/images/projeler/IMG_7759.JPG.jpeg",
  "/images/projeler/IMG_7831.JPG.jpeg",
  "/images/projeler/IMG_7855.JPG.jpeg",
  "/images/projeler/IMG_7966.JPG.jpeg",
  "/images/projeler/IMG_8193.JPG.jpeg",
  "/images/projeler/IMG_8373.JPG.jpeg",
  "/images/projeler/IMG_8382.JPG.jpeg",
  "/images/projeler/IMG_8386.JPG.jpeg",
  "/images/projeler/IMG_8984.JPG.jpeg",
  "/images/projeler/IMG_9142.JPG.jpeg",
  "/images/projeler/IMG_9526.JPG.jpeg",
  "/images/projeler/IMG_9628.JPG.jpeg",
];

// Duplicate for seamless infinite loop
const DOUBLED = [...IMAGES, ...IMAGES];

export default function ProjectsGallery() {
  const [hoveredIdx, setHoveredIdx] = useState<{ row: 1 | 2; i: number } | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const touchStartX = useRef(0);
  const cardTouchStart = useRef({ x: 0, y: 0 });

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setLightbox(i => i !== null ? Math.min(i + 1, IMAGES.length - 1) : null);
      if (e.key === "ArrowLeft") setLightbox(i => i !== null ? Math.max(i - 1, 0) : null);
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const renderRow = (row: 1 | 2) => {
    const animation = row === 1
      ? "marqueeRight 250s linear infinite"
      : "marqueeLeft 250s linear infinite";

    return (
      <div style={{ overflow: "hidden", marginBottom: row === 1 ? 8 : 0 }}>
        <div
          style={{
            display: "flex",
            gap: 8,
            width: "max-content",
            animation,
          }}
        >
          {DOUBLED.map((src, i) => {
            const origIdx = i % IMAGES.length;
            const isHov = hoveredIdx?.row === row && hoveredIdx?.i === i;
            return (
              <div
                key={`r${row}-${i}`}
                onMouseEnter={() => setHoveredIdx({ row, i })}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setLightbox(origIdx)}
                onTouchStart={(e) => {
                  cardTouchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                }}
                onTouchEnd={(e) => {
                  const dx = Math.abs(cardTouchStart.current.x - e.changedTouches[0].clientX);
                  const dy = Math.abs(cardTouchStart.current.y - e.changedTouches[0].clientY);
                  if (dx < 12 && dy < 12) setLightbox(origIdx);
                }}
                style={{
                  position: "relative",
                  flexShrink: 0,
                  width: 270,
                  height: 360,
                  overflow: "hidden",
                  borderRadius: 32,
                  background: "#161616",
                  cursor: "pointer",
                  transform: isHov ? "scale(1.04)" : "scale(1)",
                  transition: "transform 0.45s ease, filter 0.45s ease",
                }}
              >
                <Image
                  src={src}
                  alt={`Proje ${origIdx + 1}`}
                  fill
                  sizes="270px"
                  style={{ objectFit: "cover" }}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <>
      <style>{`
        @keyframes marqueeRight {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0%); }
        }
        @keyframes marqueeLeft {
          from { transform: translateX(0%); }
          to   { transform: translateX(-50%); }
        }
      `}</style>

      <section style={{ background: "transparent", padding: "60px 0 80px", overflow: "hidden" }}>
        {renderRow(1)}
        {renderRow(2)}
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          onClick={() => setLightbox(null)}
          onTouchStart={e => { touchStartX.current = e.touches[0].clientX; }}
          onTouchEnd={e => {
            const delta = touchStartX.current - e.changedTouches[0].clientX;
            if (Math.abs(delta) < 40) return;
            if (delta > 0) setLightbox(l => l !== null ? Math.min(l + 1, IMAGES.length - 1) : null);
            else setLightbox(l => l !== null ? Math.max(l - 1, 0) : null);
          }}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.94)",
            zIndex: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div onClick={e => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMAGES[lightbox]}
              alt={`Proje ${lightbox + 1}`}
              style={{
                maxWidth: "88vw",
                maxHeight: "88vh",
                objectFit: "contain",
                borderRadius: 16,
                display: "block",
                userSelect: "none",
              }}
            />
          </div>

          <span
            style={{
              position: "fixed",
              bottom: 28,
              left: "50%",
              transform: "translateX(-50%)",
              fontFamily: "var(--font-kode), monospace",
              fontSize: 13,
              color: "rgba(255,255,255,0.4)",
              letterSpacing: "0.12em",
              pointerEvents: "none",
            }}
          >
            {lightbox + 1} / {IMAGES.length}
          </span>

          {lightbox > 0 && (
            <button
              onClick={e => { e.stopPropagation(); setLightbox(l => l! - 1); }}
              style={navBtnStyle("left")}
            >←</button>
          )}
          {lightbox < IMAGES.length - 1 && (
            <button
              onClick={e => { e.stopPropagation(); setLightbox(l => l! + 1); }}
              style={navBtnStyle("right")}
            >→</button>
          )}

          <button
            onClick={() => setLightbox(null)}
            style={{
              position: "fixed",
              top: 24,
              right: 28,
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: "1.5px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.08)",
              color: "#ffffff",
              fontSize: 20,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >×</button>
        </div>
      )}
    </>
  );
}

function navBtnStyle(side: "left" | "right"): React.CSSProperties {
  return {
    position: "fixed",
    top: "50%",
    [side]: 24,
    transform: "translateY(-50%)",
    width: 52,
    height: 52,
    borderRadius: "50%",
    border: "1.5px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.08)",
    color: "#ffffff",
    fontSize: 22,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backdropFilter: "blur(8px)",
  };
}
