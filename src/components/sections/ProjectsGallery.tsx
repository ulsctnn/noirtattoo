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

export default function ProjectsGallery() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStart = useRef(0);
  const scrollStart = useRef(0);
  const touchStartX = useRef(0);

  // Arrow buttons — scroll by ~600px
  const scrollBy = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({ left: dir === "right" ? 600 : -600, behavior: "smooth" });
  };

  // Mouse wheel → horizontal scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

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

  // Drag-to-scroll
  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    dragStart.current = e.clientX;
    scrollStart.current = scrollRef.current!.scrollLeft;
    e.preventDefault();
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    scrollRef.current!.scrollLeft = scrollStart.current + (dragStart.current - e.clientX);
  };
  const onMouseUp = () => { isDragging.current = false; };

  // Touch swipe in lightbox
  const onLightboxTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onLightboxTouchEnd = (e: React.TouchEvent) => {
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) setLightbox(i => i !== null ? Math.min(i + 1, IMAGES.length - 1) : null);
    else setLightbox(i => i !== null ? Math.max(i - 1, 0) : null);
  };

  return (
    <>
      <section
        style={{
          background: "transparent",
          padding: "60px 0 80px",
        }}
      >
        {/* Header row */}
        <div
          style={{
            padding: "0 clamp(16px, 6vw, 96px) 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <p
            style={{
              fontSize: "13px",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 400,
              color: "rgba(255,255,255,0.45)",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            {IMAGES.length} Çalışma
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            {(["left", "right"] as const).map(dir => (
              <button
                key={dir}
                onClick={() => scrollBy(dir)}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  border: "1.5px solid rgba(255,255,255,0.18)",
                  background: "rgba(255,255,255,0.06)",
                  color: "#ffffff",
                  fontSize: 18,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background 0.2s, border-color 0.2s",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = "#ccff00";
                  (e.currentTarget as HTMLButtonElement).style.color = "#000";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#ccff00";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#ffffff";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.18)";
                }}
              >
                {dir === "left" ? "←" : "→"}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable 2-row grid */}
        <div
          ref={scrollRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          style={{
            padding: "0 clamp(16px, 6vw, 96px)",
            overflowX: "auto",
            overflowY: "hidden",
            scrollbarWidth: "none",
            cursor: isDragging.current ? "grabbing" : "grab",
            userSelect: "none",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateRows: "360px 360px",
              gridAutoFlow: "column",
              gridAutoColumns: "270px",
              gap: 8,
              width: "max-content",
            }}
          >
            {IMAGES.map((src, i) => {
              const isHov = hovered === i;
              const dim = hovered !== null && !isHov;
              return (
                <div
                  key={src}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => !isDragging.current && setLightbox(i)}
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: 32,
                    background: "#161616",
                    cursor: "pointer",
                    transform: isHov ? "scale(1.02)" : dim ? "scale(0.985)" : "scale(1)",
                    filter: dim ? "brightness(0.5)" : "none",
                    transition: "transform 0.45s ease, filter 0.45s ease",
                  }}
                >
                  <Image
                    src={src}
                    alt={`Proje ${i + 1}`}
                    fill
                    unoptimized
                    sizes="270px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          onClick={() => setLightbox(null)}
          onTouchStart={onLightboxTouchStart}
          onTouchEnd={onLightboxTouchEnd}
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
          {/* Image */}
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

          {/* Counter */}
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

          {/* Prev */}
          {lightbox > 0 && (
            <button
              onClick={e => { e.stopPropagation(); setLightbox(l => l! - 1); }}
              style={navBtnStyle("left")}
            >
              ←
            </button>
          )}

          {/* Next */}
          {lightbox < IMAGES.length - 1 && (
            <button
              onClick={e => { e.stopPropagation(); setLightbox(l => l! + 1); }}
              style={navBtnStyle("right")}
            >
              →
            </button>
          )}

          {/* Close */}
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
          >
            ×
          </button>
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
