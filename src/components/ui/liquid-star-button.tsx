"use client";

import { useRef, useEffect, CSSProperties, ReactNode } from "react";

interface LiquidStarButtonProps {
  href?: string;
  children: ReactNode;
  duration?: number;
  lightWidth?: number;
  lightColor?: string;
  onClick?: () => void;
}

export function LiquidStarButton({
  href = "/contact",
  children,
  duration = 3,
  lightWidth = 130,
  lightColor = "#ffffff",
}: LiquidStarButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updatePath = () => {
      el.style.setProperty(
        "--path",
        `path('M 0 0 H ${el.offsetWidth} V ${el.offsetHeight} H 0 V 0')`
      );
    };

    updatePath();

    const ro = new ResizeObserver(updatePath);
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
          isolation: "isolate",
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "100px",
          padding: "clamp(12px, 2vw, 18px) clamp(24px, 4vw, 44px)",
          fontSize: "clamp(11px, 1.2vw, 14px)",
          fontFamily: "var(--font-kode), monospace",
          fontWeight: 700,
          letterSpacing: "0.15em",
          textDecoration: "none",
          color: "#ccff00",
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
          border: "1.5px solid rgba(255,255,255,0.35)",
          boxShadow:
            "inset 1px 1px 1px -0.5px rgba(255,255,255,0.6), inset -1px -1px 1px -0.5px rgba(255,255,255,0.3), 0 4px 24px rgba(0,0,0,0.2)",
          overflow: "hidden",
          cursor: "pointer",
          whiteSpace: "nowrap",
        } as CSSProperties
      }
    >
      {/* Orbiting radial light */}
      <div
        aria-hidden="true"
        style={
          {
            position: "absolute",
            aspectRatio: "1 / 1",
            background:
              "radial-gradient(ellipse at center, var(--light-color) 0%, rgba(255,255,255,0.4) 30%, transparent 70%)",
            offsetPath: "var(--path)",
            offsetDistance: "0%",
            width: "var(--light-width)",
            animation:
              "star-btn calc(var(--duration) * 1s) linear infinite",
            pointerEvents: "none",
          } as CSSProperties
        }
      />

      {/* Glass rim highlight */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "100px",
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <span style={{ position: "relative", zIndex: 10 }}>{children}</span>
    </a>
  );
}
