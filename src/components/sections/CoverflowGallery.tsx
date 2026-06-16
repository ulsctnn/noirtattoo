"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export type CoverflowItem = {
  src: string;
  title?: string;
  description?: string;
};

type Props = {
  items: CoverflowItem[];
  autoplay?: boolean;
  interval?: number;
  radius?: number;
  activeScale?: number;
  inactiveOpacity?: number;
  showControls?: boolean;
  overlayColor?: string;
};

/** Shortest signed distance from `i` to `active` on a ring of size `n`. */
function ringDistance(i: number, active: number, n: number) {
  let d = i - active;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
}

export default function CoverflowGallery({
  items,
  autoplay = true,
  interval = 3500,
  radius = 16,
  activeScale = 1.06,
  inactiveOpacity = 0.45,
  showControls = true,
  overlayColor = "rgba(10,10,10,0.55)",
}: Props) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  // Measure container so the layout fits the narrow card column.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Autoplay, paused on hover.
  useEffect(() => {
    if (!autoplay || hovered || n < 2) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), interval);
    return () => clearInterval(id);
  }, [autoplay, hovered, interval, n]);

  const go = (dir: number) => setActive((a) => (a + dir + n) % n);

  // Card sizing relative to the measured column width.
  const cardW = Math.min(Math.max(width * 0.52, 150), 240);
  const cardH = cardW * 1.34;
  const spacing = cardW * 0.62;
  const height = cardH + 56;

  return (
    <div
      ref={wrapRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        width: "100%",
        height,
        perspective: 1200,
        userSelect: "none",
        touchAction: "pan-y",
      }}
    >
      {/* Draggable swipe surface */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        dragSnapToOrigin
        onDragEnd={(_, info) => {
          if (info.offset.x < -60 || info.velocity.x < -400) go(1);
          else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
        }}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "grab",
        }}
        whileTap={{ cursor: "grabbing" }}
      >
        {items.map((item, i) => {
          const d = ringDistance(i, active, n);
          const isActive = d === 0;
          const abs = Math.abs(d);
          const visible = abs <= 2;
          return (
            <motion.div
              key={i}
              onClick={() => !isActive && setActive(i)}
              animate={{
                x: d * spacing,
                scale: isActive ? activeScale : 1 - abs * 0.12,
                rotateY: -d * 9,
                opacity: visible ? (isActive ? 1 : inactiveOpacity) : 0,
                zIndex: 10 - abs,
                filter: isActive ? "brightness(1)" : "brightness(0.7)",
              }}
              transition={{ type: "spring", stiffness: 260, damping: 30, mass: 0.6 }}
              style={{
                position: "absolute",
                width: cardW,
                height: cardH,
                borderRadius: radius,
                overflow: "hidden",
                transformStyle: "preserve-3d",
                boxShadow: isActive
                  ? "0 24px 60px -12px rgba(0,0,0,0.7)"
                  : "0 12px 30px -10px rgba(0,0,0,0.5)",
                border: "1px solid rgba(255,255,255,0.08)",
                cursor: isActive ? "grab" : "pointer",
                pointerEvents: visible ? "auto" : "none",
              }}
            >
              <img
                src={item.src}
                alt={item.title ?? ""}
                draggable={false}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              {/* Readability overlay + caption */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(to top, ${overlayColor} 0%, transparent 55%)`,
                  pointerEvents: "none",
                }}
              />
              {(item.title || item.description) && (
                <motion.div
                  animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 8 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    position: "absolute",
                    left: 16,
                    right: 16,
                    bottom: 14,
                    color: "#fff",
                    pointerEvents: "none",
                  }}
                >
                  {item.title && (
                    <div
                      style={{
                        fontSize: 11,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        opacity: 0.7,
                        marginBottom: 4,
                        fontFamily: "var(--font-kode), monospace",
                      }}
                    >
                      {item.title}
                    </div>
                  )}
                  {item.description && (
                    <div style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.3 }}>
                      {item.description}
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* Prev / next controls */}
      {showControls && n > 1 && (
        <>
          <button
            aria-label="Önceki"
            onClick={() => go(-1)}
            style={{ ...ctrlStyle, left: 4 }}
          >
            <Arrow dir="left" />
          </button>
          <button
            aria-label="Sonraki"
            onClick={() => go(1)}
            style={{ ...ctrlStyle, right: 4 }}
          >
            <Arrow dir="right" />
          </button>
        </>
      )}

      {/* Dots */}
      {n > 1 && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            gap: 7,
          }}
        >
          {items.map((_, i) => (
            <button
              key={i}
              aria-label={`Görsel ${i + 1}`}
              onClick={() => setActive(i)}
              style={{
                width: i === active ? 18 : 6,
                height: 6,
                borderRadius: 3,
                border: "none",
                padding: 0,
                cursor: "pointer",
                background: i === active ? "#fff" : "rgba(255,255,255,0.3)",
                transition: "width 0.3s, background 0.3s",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const ctrlStyle: React.CSSProperties = {
  position: "absolute",
  top: "44%",
  transform: "translateY(-50%)",
  zIndex: 20,
  width: 38,
  height: 38,
  borderRadius: "50%",
  display: "grid",
  placeItems: "center",
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(8px)",
  border: "1px solid rgba(255,255,255,0.18)",
  color: "#fff",
  cursor: "pointer",
};

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transform: dir === "left" ? "rotate(180deg)" : "none" }}
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
