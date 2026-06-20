"use client";

import { CSSProperties, ReactNode, useState } from "react";

interface LiquidStarButtonProps {
  href?: string;
  children: ReactNode;
  duration?: number;
  /** Border ring thickness in px */
  ringWidth?: number;
  lightColor?: string;
  /** Dark glass fill — for use on light backgrounds so neon text stays readable */
  dark?: boolean;
}

export function LiquidStarButton({
  href = "/contact",
  children,
  duration = 3,
  ringWidth = 2,
  lightColor = "#ffffff",
  dark = false,
}: LiquidStarButtonProps) {
  const [hover, setHover] = useState(false);

  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      style={
        {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "100px",
          padding: "clamp(12px, 2vw, 18px) clamp(24px, 4vw, 44px)",
          /* glass */
          background: dark
            ? hover
              ? "rgba(18,18,18,0.94)"
              : "rgba(17,17,17,0.88)"
            : hover
            ? "rgba(204,255,0,0.18)"
            : "rgba(255,255,255,0.12)",
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
          border: hover
            ? "1px solid rgba(204,255,0,0.55)"
            : dark
            ? "1px solid rgba(204,255,0,0.3)"
            : "1px solid rgba(255,255,255,0.25)",
          boxShadow: hover
            ? "inset 1px 1px 1px -0.5px rgba(255,255,255,0.5), inset -1px -1px 1px -0.5px rgba(255,255,255,0.2), 0 6px 30px rgba(204,255,0,0.45)"
            : dark
            ? "0 6px 26px rgba(204,255,0,0.22)"
            : "inset 1px 1px 1px -0.5px rgba(255,255,255,0.6), inset -1px -1px 1px -0.5px rgba(255,255,255,0.3), 0 4px 24px rgba(0,0,0,0.2)",
          /* text */
          fontSize: "clamp(11px, 1.2vw, 14px)",
          fontFamily: "var(--font-kode), monospace",
          fontWeight: 700,
          letterSpacing: hover ? "0.2em" : "0.15em",
          textDecoration: "none",
          color: "#ccff00",
          cursor: "pointer",
          whiteSpace: "nowrap",
          isolation: "isolate",
          transform: hover ? "translateY(-2px) scale(1.05)" : "translateY(0) scale(1)",
          transition:
            "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), background 0.3s ease, border 0.3s ease, box-shadow 0.3s ease, letter-spacing 0.3s ease",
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
            animation: `borderSpin ${hover ? duration / 2.5 : duration}s linear infinite`,
            pointerEvents: "none",
            zIndex: 1,
          } as CSSProperties
        }
      />

      <span style={{ position: "relative", zIndex: 2 }}>{children}</span>
    </a>
  );
}
