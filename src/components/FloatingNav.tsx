"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const localeLabels: Record<string, string> = {
  tr: "TR",
  en: "EN",
  de: "DE",
};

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
  const t = useTranslations("nav");
  const locale = useLocale();

  const navLinks = [
    { label: t("home"), href: "/" as const },
    { label: t("services"), href: "/hizmetler" as const },
    { label: t("about"), href: "/about" as const },
    { label: t("projects"), href: "/projects" as const },
  ];

  return (
    <>
      <GlassFilter />
      <nav
        className="floating-nav"
        style={{
          position: "fixed",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          gap: "clamp(1px, 0.5vw, 4px)",
          borderRadius: "100px",
          padding: "6px",
          maxWidth: "calc(100vw - 12px)",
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
          <NavItem key={link.href} href={link.href} label={link.label} />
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

        {/* Language switcher */}
        <LocaleSwitcher currentLocale={locale} />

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

        {/* Contact button */}
        <ContactButton label={t("contact")} />
      </nav>
    </>
  );
}

function NavItem({ href, label }: { href: string; label: string }) {
  const [hover, setHover] = useState(false);
  return (
    <Link
      href={href as "/"}
      className="nav-item"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      style={{
        position: "relative",
        zIndex: 1,
        fontSize: "clamp(9px, 2.4vw, 11px)",
        fontFamily: "var(--font-kode), monospace",
        fontWeight: 500,
        color: hover ? "#000000" : "#111111",
        textDecoration: "none",
        letterSpacing: hover ? "0.12em" : "0.07em",
        padding: "10px clamp(5px, 2vw, 18px)",
        borderRadius: "100px",
        whiteSpace: "nowrap",
        background: hover ? "rgba(0,0,0,0.07)" : "transparent",
        boxShadow: hover ? "inset 0 0 0 1px rgba(0,0,0,0.08)" : "none",
        transform: hover ? "translateY(-1px) scale(1.04)" : "translateY(0) scale(1)",
        transition:
          "transform 0.25s cubic-bezier(0.34,1.56,0.64,1), background 0.25s ease, color 0.2s ease, letter-spacing 0.25s ease, box-shadow 0.25s ease",
      }}
    >
      {label}
    </Link>
  );
}

function LocaleSwitcher({ currentLocale }: { currentLocale: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const otherLocales = routing.locales.filter((l) => l !== currentLocale);

  return (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        alignItems: "center",
        gap: "2px",
      }}
    >
      {otherLocales.map((loc) => (
        <button
          key={loc}
          onClick={() => router.replace(pathname, { locale: loc })}
          style={{
            fontSize: "clamp(8px, 2vw, 10px)",
            fontFamily: "var(--font-kode), monospace",
            fontWeight: 600,
            color: "rgba(0,0,0,0.45)",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: "6px clamp(4px, 1.5vw, 10px)",
            borderRadius: "100px",
            letterSpacing: "0.08em",
            transition: "color 0.2s ease, background 0.2s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "#000000";
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,0,0,0.06)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "rgba(0,0,0,0.45)";
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
          }}
        >
          {localeLabels[loc]}
        </button>
      ))}
      <span
        style={{
          fontSize: "clamp(8px, 2vw, 10px)",
          fontFamily: "var(--font-kode), monospace",
          fontWeight: 700,
          color: "#000000",
          padding: "6px clamp(4px, 1.5vw, 10px)",
          letterSpacing: "0.08em",
        }}
      >
        {localeLabels[currentLocale]}
      </span>
    </div>
  );
}

function ContactButton({ label }: { label: string }) {
  const [hover, setHover] = useState(false);
  return (
    <Link
      href="/contact"
      className="nav-contact"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      style={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        alignItems: "center",
        borderRadius: "100px",
        padding: "10px clamp(7px, 2.2vw, 22px)",
        fontSize: "clamp(9px, 2.4vw, 11px)",
        fontFamily: "var(--font-kode), monospace",
        fontWeight: 500,
        letterSpacing: hover ? "0.12em" : "0.07em",
        textDecoration: "none",
        whiteSpace: "nowrap",
        color: "#ffffff",
        overflow: "hidden",
        background: "transparent",
        transform: hover ? "translateY(-1px) scale(1.06)" : "translateY(0) scale(1)",
        transition:
          "transform 0.25s cubic-bezier(0.34,1.56,0.64,1), letter-spacing 0.25s ease",
      }}
    >
      {/* Dark glass shell */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "100px",
          background: hover ? "rgba(0,0,0,0.88)" : "rgba(0,0,0,0.75)",
          backdropFilter: "blur(8px) saturate(150%)",
          WebkitBackdropFilter: "blur(8px) saturate(150%)",
          transition: "background 0.25s ease",
        }}
      />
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
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "100px",
          boxShadow: hover
            ? `
                inset 3px 3px 0.5px -3px rgba(255,255,255,1),
                inset -3px -3px 0.5px -3px rgba(255,255,255,0.95),
                inset 1px 1px 1px -0.5px rgba(255,255,255,0.7),
                inset -1px -1px 1px -0.5px rgba(255,255,255,0.7),
                inset 0 0 6px 6px rgba(255,255,255,0.12),
                0 4px 16px rgba(204,255,0,0.30)
              `
            : `
                inset 3px 3px 0.5px -3px rgba(255,255,255,0.9),
                inset -3px -3px 0.5px -3px rgba(255,255,255,0.85),
                inset 1px 1px 1px -0.5px rgba(255,255,255,0.6),
                inset -1px -1px 1px -0.5px rgba(255,255,255,0.6),
                inset 0 0 6px 6px rgba(255,255,255,0.08),
                0 2px 8px rgba(0,0,0,0.25)
              `,
          border: hover
            ? "1px solid rgba(204,255,0,0.35)"
            : "1px solid rgba(255,255,255,0.18)",
          zIndex: 1,
          pointerEvents: "none",
          transition: "box-shadow 0.25s ease, border 0.25s ease",
        }}
      />
      <span
        style={{
          position: "relative",
          zIndex: 2,
          color: hover ? "#ccff00" : "#ffffff",
          transition: "color 0.2s ease",
        }}
      >
        {label}
      </span>
    </Link>
  );
}
