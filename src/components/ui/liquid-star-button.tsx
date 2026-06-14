"use client";

import { CSSProperties, ReactNode } from "react";

interface LiquidStarButtonProps {
  href?: string;
  children: ReactNode;
  duration?: number;
  /** Border ring thickness in px */
  ringWidth?: number;
  lightColor?: string;
}

export function LiquidStarButton({
  href = "/contact",
  children,
  duration = 3,
  ringWidth = 2,
  lightColor = "#ffffff",
}: LiquidStarButtonProps) {
  return (
    <a
      href={href}
      style={
        {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "100px",
          padding: "clamp(12px, 2vw, 18px) clamp(24px, 4vw, 44px)",
          /* glass */
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
          border: "1px solid rgba(255,255,255,0.25)",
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
      {/* Running light — confined to the border ring via mask-composite */}
      <span
        aria-hidden="true"
        style={
          {
            position: "absolute",
            inset: 0,
            borderRadius: "100px",
            padding: `${ringWidth}px`,
            background: `conic-gradient(from var(--border-angle), transparent 0%, transparent 70%, ${lightColor} 85%, #ffffff 90%, ${lightColor} 95%, transparent 100%)`,
            /* show only the ring: outer box minus inner content box */
            WebkitMask:
              "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            maskComposite: "exclude",
            animation: `borderSpin ${duration}s linear infinite`,
            pointerEvents: "none",
            zIndex: 1,
          } as CSSProperties
        }
      />

      <span style={{ position: "relative", zIndex: 2 }}>{children}</span>
    </a>
  );
}
