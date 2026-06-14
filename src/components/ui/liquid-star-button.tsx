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
  lightWidth = 120,
  lightColor = "#ffffff",
}: LiquidStarButtonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const updatePath = () => {
      // Path traces the exact border rectangle of the wrapper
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
    // Wrapper: no overflow:hidden so the orbit light is visible on the border
    <div
      ref={wrapperRef}
      style={
        {
          "--duration": duration,
          "--light-width": `${lightWidth}px`,
          "--light-color": lightColor,
          position: "relative",
          display: "inline-flex",
          isolation: "isolate",
        } as CSSProperties
      }
    >
      {/* Orbiting border light — lives outside overflow:hidden so it renders ON the border */}
      <div
        aria-hidden="true"
        style={
          {
            position: "absolute",
            inset: 0,
            borderRadius: "100px",
            pointerEvents: "none",
            zIndex: 10,
          } as CSSProperties
        }
      >
        <div
          style={
            {
              position: "absolute",
              aspectRatio: "1 / 1",
              width: "var(--light-width)",
              background:
                "radial-gradient(ellipse at center, var(--light-color) 0%, rgba(255,255,255,0.5) 25%, transparent 65%)",
              offsetPath: "var(--path)",
              offsetDistance: "0%",
              animation:
                "star-btn calc(var(--duration) * 1s) linear infinite",
              // Center the element on the path point
              transform: "translate(-50%, -50%)",
              offsetAnchor: "50% 50%",
            } as CSSProperties
          }
        />
      </div>

      {/* The actual glass button */}
      <a
        href={href}
        style={{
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
          border: "1.5px solid rgba(255,255,255,0.4)",
          boxShadow:
            "inset 1px 1px 1px -0.5px rgba(255,255,255,0.6), inset -1px -1px 1px -0.5px rgba(255,255,255,0.3), 0 4px 24px rgba(0,0,0,0.2)",
          overflow: "hidden",
          cursor: "pointer",
          whiteSpace: "nowrap",
          zIndex: 1,
        }}
      >
        {/* Inner glass highlight — overflow:hidden is here on the <a>, this stays clipped */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "100px",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
        <span style={{ position: "relative", zIndex: 10 }}>{children}</span>
      </a>
    </div>
  );
}
