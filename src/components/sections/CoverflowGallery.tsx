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
  interval?: number;
  radius?: number;
  activeScale?: number;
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
  interval = 3500,
  radius = 16,
  activeScale = 1,
}: Props) {
  const n = items.length;
  const [active, setActive] = useState(0);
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

  // Fully autonomous auto-advance — no pause, no user interaction.
  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), interval);
    return () => clearInterval(id);
  }, [interval, n]);

  // Card sizing relative to the measured column width.
  const cardW = Math.min(Math.max(width * 0.42, 120), 190);
  const cardH = cardW * 1.32;
  const height = cardH + 32;

  return (
    <div
      ref={wrapRef}
      style={{
        position: "relative",
        width: "100%",
        height,
        perspective: 1200,
        userSelect: "none",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: "translateX(-12%)",
        }}
      >
        {items.map((item, i) => {
          const d = ringDistance(i, active, n);
          const isActive = d === 0;
          const abs = Math.abs(d);
          // Only center + the immediate neighbor on each side are shown;
          // neighbors sit BEHIND the active card, peeking from the edges.
          const visible = abs <= 1;
          return (
            <motion.div
              key={i}
              animate={{
                x: d * cardW * 0.42,
                y: abs * 6,
                scale: isActive ? activeScale : 0.86,
                rotate: d * 5,
                opacity: visible ? 1 : 0,
                zIndex: 10 - abs,
                filter: isActive ? "brightness(1)" : "brightness(0.72)",
              }}
              transition={{ type: "spring", stiffness: 260, damping: 30, mass: 0.6 }}
              style={{
                position: "absolute",
                width: cardW,
                height: cardH,
                borderRadius: radius,
                overflow: "hidden",
                boxShadow: isActive
                  ? "0 24px 60px -12px rgba(0,0,0,0.7)"
                  : "0 12px 30px -10px rgba(0,0,0,0.5)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <img
                src={item.src}
                alt={item.title ?? ""}
                draggable={false}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
