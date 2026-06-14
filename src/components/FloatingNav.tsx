"use client";

import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "HOME", href: "#" },
  { label: "ABOUT", href: "#about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "JOURNAL", href: "#journal" },
];

export default function FloatingNav() {
  return (
    <nav
      style={{
        position: "fixed",
        bottom: "24px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderRadius: "100px",
        padding: "8px",
        boxShadow: "0 4px 32px rgba(0,0,0,0.18)",
      }}
    >
      {/* Avatar */}
      <div
        style={{
          width: 65,
          height: 65,
          borderRadius: "12px",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <Image
          src="/images/hero-portrait-thumb.jpg"
          alt="Magnetto"
          width={65}
          height={65}
          style={{ objectFit: "cover", width: "100%", height: "100%" }}
        />
      </div>

      {/* Nav links */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px",
          padding: "0 20px",
        }}
      >
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            style={{
              fontSize: "12px",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              color: "#000000",
              textDecoration: "none",
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Contact button */}
      <Link
        href="#contact"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "#000000",
          color: "#ffffff",
          borderRadius: "50px",
          padding: "0 24px",
          height: 65,
          fontSize: "12px",
          fontFamily: "var(--font-kode), monospace",
          fontWeight: 500,
          letterSpacing: "0.04em",
          textDecoration: "none",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        CONTACT +
      </Link>
    </nav>
  );
}
