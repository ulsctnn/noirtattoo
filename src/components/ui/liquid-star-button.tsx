"use client";

import { useRef, useEffect, CSSProperties, ReactNode } from "react";

interface LiquidStarButtonProps {
  href?: string;
  children: ReactNode;
  duration?: number;
  lightWidth?: number;
  lightColor?: string;
}

export function LiquidStarButton({
  href = "/contact",
  children,
  duration = 3,
  lightWidth = 60,
  lightColor = "#ffffff",
}: LiquidStarButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      el.style.setProperty(
        "--path",
        `path('M 0 0 H ${el.offsetWidth} V ${el.offsetHeight} H 0 V 0')`
      );
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <a
      ref={ref}
      href={href}
      style={
        {
          "--duration": duration,
          "--light-width": `${lightWidth}px`,
          "--light-color": lightColor,
          /* layout */
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "100px",
          padding: "clamp(12px, 2vw, 18px) clamp(24px, 4vw, 44px)",
          /* overflow:hidden clips the orbit light — same as original StarButton */
          overflow: "hidden",
          /* glass */
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
          border: "1.5px solid rgba(255,255,255,0.4)",
          boxShadow:
            "inset 1px 1px 1px -0.5px rgba(255,255,255,0.6), inset -1px -1px 1px -0.5px rgba(255,255,255,0.3), 0 4px 24px rgba(0,0,0,0.2)",
          /* text */
          fontSize: "clamp(11px, 1.2vw, 14px)",
          fontFamily: "var(--font-kode), monospace",
          fontWeight: 700,
          letterSpacing: "0.15em",
          textDecoration: "none",
          color: "#ccff00",
          cursor: "pointer",
          whiteSpace: "nowrap",
          isolation: "isolate",
        } as CSSProperties
      }
    >
      {/* Orbit light — inside overflow:hidden, center rides the border path */}
      <div
        aria-hidden="true"
        style={
          {
            position: "absolute",
            aspectRatio: "1 / 1",
            width: "var(--light-width)",
            background:
              "radial-gradient(circle at center, var(--light-color) 0%, var(--light-color) 12%, rgba(255,255,255,0.5) 35%, transparent 70%)",
            filter: "blur(1px)",
            offsetPath: "var(--path)",
            offsetDistance: "0%",
            animation: "star-btn calc(var(--duration) * 1s) linear infinite",
            pointerEvents: "none",
            zIndex: 0,
          } as CSSProperties
        }
      />

      {/* Inner glass shimmer */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 55%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <span style={{ position: "relative", zIndex: 2 }}>{children}</span>
    </a>
  );
}
