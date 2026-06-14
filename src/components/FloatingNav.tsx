"use client";

import Link from "next/link";

const navLinks = [
  { label: "ANASAYFA", href: "/" },
  { label: "HAKKINDA", href: "/about" },
  { label: "PROJELER", href: "/projects" },
];

function GlassFilter() {
  return (
    <svg
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      aria-hidden="true"
    >
      <defs>
        <filter
          id="navbar-glass"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.04 0.04"
            numOctaves="1"
            seed="2"
            result="turbulence"
          />
          <feGaussianBlur in="turbulence" stdDeviation="1.5" result="blurredNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="blurredNoise"
            scale="50"
            xChannelSelector="R"
            yChannelSelector="B"
            result="displaced"
          />
          <feGaussianBlur in="displaced" stdDeviation="3" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

export default function FloatingNav() {
  return (
    <>
      <GlassFilter />
      <nav
        style={{
          position: "fixed",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          gap: "clamp(2px, 1vw, 4px)",
          borderRadius: "100px",
          padding: "6px",
          maxWidth: "calc(100vw - 20px)",
          /* Liquid glass base */
          background: "rgba(255,255,255,0.18)",
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
          border: "1px solid rgba(255,255,255,0.45)",
          boxShadow: `
            0 0 6px rgba(0,0,0,0.03),
            0 2px 8px rgba(0,0,0,0.08),
            inset 1px 1px 1px -0.5px rgba(255,255,255,0.7),
            inset -1px -1px 1px -0.5px rgba(255,255,255,0.5),
            inset 0 0 8px 4px rgba(255,255,255,0.10),
            0 0 0 0.5px rgba(0,0,0,0.06)
          `,
        }}
      >
        {/* Liquid glass distortion layer */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "100px",
            overflow: "hidden",
            backdropFilter: 'url("#navbar-glass")',
            WebkitBackdropFilter: 'url("#navbar-glass")',
            zIndex: 0,
            pointerEvents: "none",
          }}
        />

        {/* Nav links */}
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            style={{
              position: "relative",
              zIndex: 1,
              fontSize: "clamp(9px, 2.4vw, 11px)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              color: "#111111",
              textDecoration: "none",
              letterSpacing: "0.07em",
              padding: "10px clamp(9px, 3vw, 18px)",
              borderRadius: "100px",
              whiteSpace: "nowrap",
              transition: "background 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "rgba(0,0,0,0.06)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
          >
            {link.label}
          </Link>
        ))}

        {/* Divider */}
        <div
          style={{
            width: "1px",
            height: "20px",
            background: "rgba(0,0,0,0.12)",
            flexShrink: 0,
            margin: "0 2px",
            position: "relative",
            zIndex: 1,
          }}
        />

        {/* Contact button — inner liquid glass pill */}
        <Link
          href="/contact"
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            borderRadius: "100px",
            padding: "10px clamp(12px, 3.2vw, 22px)",
            fontSize: "clamp(9px, 2.4vw, 11px)",
            fontFamily: "var(--font-kode), monospace",
            fontWeight: 500,
            letterSpacing: "0.07em",
            textDecoration: "none",
            whiteSpace: "nowrap",
            color: "#ffffff",
            overflow: "hidden",
            background: "transparent",
          }}
        >
          {/* Dark glass shell */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "100px",
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(8px) saturate(150%)",
              WebkitBackdropFilter: "blur(8px) saturate(150%)",
            }}
          />
          {/* Liquid distortion on button */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "100px",
              backdropFilter: 'url("#navbar-glass")',
              WebkitBackdropFilter: 'url("#navbar-glass")',
              zIndex: 0,
              pointerEvents: "none",
            }}
          />
          {/* Glass rim shadow */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "100px",
              boxShadow: `
                inset 3px 3px 0.5px -3px rgba(255,255,255,0.9),
                inset -3px -3px 0.5px -3px rgba(255,255,255,0.85),
                inset 1px 1px 1px -0.5px rgba(255,255,255,0.6),
                inset -1px -1px 1px -0.5px rgba(255,255,255,0.6),
                inset 0 0 6px 6px rgba(255,255,255,0.08),
                0 2px 8px rgba(0,0,0,0.25)
              `,
              border: "1px solid rgba(255,255,255,0.18)",
              zIndex: 1,
              pointerEvents: "none",
            }}
          />
          <span style={{ position: "relative", zIndex: 2 }}>İLETİŞİM +</span>
        </Link>
      </nav>
    </>
  );
}
