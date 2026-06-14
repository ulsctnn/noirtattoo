"use client";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects", count: "(06)" },
  { label: "Journal", href: "#journal", count: "(05)" },
  { label: "Contact us", href: "#contact" },
];

const socialIcons = [
  {
    name: "X",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.736-8.848L1.254 2.25H8.08l4.259 5.631 5.905-5.631Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    svg: (
      <svg viewBox="0 0 26 26" width={20} height={20} fill="currentColor">
        <path d="M 12.972 25.81 C 11.052 25.762 9.129 25.753 7.211 25.658 C 5.234 25.561 3.448 24.951 2.041 23.483 C 0.973 22.371 0.387 21.03 0.2 19.533 C 0.07 18.487 0.008 17.426 0.004 16.371 C -0.01 13.585 0.015 10.797 0.045 8.012 C 0.059 6.791 0.2 5.584 0.668 4.438 C 1.564 2.236 3.215 0.899 5.523 0.336 C 6.844 0.013 8.194 0.011 9.537 0.004 C 12.281 -0.009 15.022 0.013 17.766 0.043 C 18.988 0.056 20.202 0.171 21.358 0.605 C 23.657 1.469 25.057 3.117 25.646 5.466 C 25.881 6.409 25.947 7.372 25.949 8.338 C 25.956 11.293 25.961 14.245 25.949 17.2 C 25.945 18.493 25.869 19.787 25.422 21.021 C 24.54 23.461 22.779 24.914 20.247 25.466 C 18.831 25.776 17.385 25.733 15.948 25.762 C 14.958 25.783 13.966 25.767 12.977 25.767 Z M 13 6.5 C 9.41 6.5 6.5 9.41 6.5 13 C 6.5 16.59 9.41 19.5 13 19.5 C 16.59 19.5 19.5 16.59 19.5 13 C 19.5 9.41 16.59 6.5 13 6.5 Z M 20.5 5 C 19.67 5 19 5.67 19 6.5 C 19 7.33 19.67 8 20.5 8 C 21.33 8 22 7.33 22 6.5 C 22 5.67 21.33 5 20.5 5 Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#",
    svg: (
      <svg viewBox="0 0 28 20" width={24} height={17} fill="currentColor">
        <path d="M 13.924 0 C 16.793 0.115 19.664 0.212 22.533 0.353 C 23.321 0.39 24.117 0.495 24.883 0.68 C 26.197 0.995 27.044 1.87 27.41 3.193 C 27.734 4.367 27.813 5.585 27.892 6.795 C 28.029 8.907 28.046 11.025 27.884 13.135 C 27.793 14.315 27.676 15.502 27.454 16.663 C 27.14 18.31 25.973 19.373 24.318 19.53 C 22.442 19.71 20.558 19.875 18.674 19.913 C 15.557 19.975 12.438 19.975 9.318 19.913 C 7.462 19.875 5.605 19.71 3.755 19.527 C 1.889 19.343 0.749 18.168 0.43 16.213 C 0.042 13.815 -0.052 11.395 0.025 8.973 C 0.071 7.52 0.201 6.068 0.319 4.618 C 0.356 4.158 0.452 3.7 0.562 3.252 C 0.938 1.718 2.149 0.718 3.839 0.507 C 6.423 0.188 9.021 0.148 11.62 0.103 C 12.386 0.09 13.153 0.103 13.916 0.103 Z M 11.222 5.762 L 11.222 14.312 C 13.661 12.882 16.066 11.475 18.517 10.037 C 16.071 8.602 13.661 7.192 11.222 5.762 Z" />
      </svg>
    ),
  },
];

export default function FooterSection() {
  return (
    <footer
      style={{
        width: "100%",
        padding: "0 8px 8px",
        background: "#000000",
      }}
    >
      <div
        className="section-card"
        style={{
          padding: "60px",
          minHeight: 800,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top area */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "40px",
          }}
        >
          {/* Left: info */}
          <div>
            <p
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-kode), monospace",
                color: "rgba(255,255,255,0.4)",
                letterSpacing: "0.1em",
                margin: "0 0 12px",
                textTransform: "uppercase",
              }}
            >
              STAY CONNTECTED.
            </p>
            <h3
              style={{
                fontSize: "clamp(20px, 2vw, 28px)",
                fontFamily: "var(--font-kode), monospace",
                fontWeight: 500,
                color: "#ffffff",
                letterSpacing: "-0.02em",
                margin: "0 0 24px",
                textTransform: "uppercase",
              }}
            >
              HI@MAGNETTO.COM
            </h3>
            <p
              style={{
                fontSize: "13px",
                fontFamily: "var(--font-inter), Inter, sans-serif",
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.75,
                margin: "0 0 24px",
              }}
            >
              At Magnetto, we break boundaries to craft designs that stand out
              and deliver results. We blend creativity with strategy, turning
              bold ideas into digital experiences that captivate and inspire.
            </p>
            <p
              style={{
                fontSize: "12px",
                fontFamily: "var(--font-inter), Inter, sans-serif",
                color: "rgba(255,255,255,0.3)",
                margin: 0,
              }}
            >
              Made with Love by{" "}
              <span style={{ color: "rgba(255,255,255,0.6)" }}>FTC Studio</span>
            </p>
          </div>

          {/* Center: nav links */}
          <div style={{ paddingTop: "48px" }}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 0",
                  fontSize: "15px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  color: "#ffffff",
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                  marginBottom: "4px",
                  transition: "opacity 0.2s",
                }}
              >
                <span>{link.label}</span>
                {link.count && (
                  <span
                    style={{
                      fontSize: "11px",
                      color: "rgba(255,255,255,0.4)",
                      fontFamily: "var(--font-kode), monospace",
                    }}
                  >
                    {link.count}
                  </span>
                )}
              </a>
            ))}
          </div>

          {/* Right: social */}
          <div style={{ paddingTop: "48px" }}>
            <p
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-kode), monospace",
                color: "rgba(255,255,255,0.4)",
                letterSpacing: "0.1em",
                margin: "0 0 20px",
                textTransform: "uppercase",
              }}
            >
              Social Media
            </p>
            <div style={{ display: "flex", gap: "16px" }}>
              {socialIcons.map((icon) => (
                <a
                  key={icon.name}
                  href={icon.href}
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.06)",
                    transition: "color 0.2s, background 0.2s",
                  }}
                >
                  {icon.svg}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Large "Magnetto" wordmark */}
        <div style={{ marginTop: "auto", paddingTop: "60px" }}>
          <h1
            style={{
              fontSize: "clamp(80px, 12vw, 180px)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              color: "rgba(255,255,255,0.15)",
              letterSpacing: "-0.04em",
              lineHeight: 1,
              margin: "0 0 24px",
            }}
          >
            Magnetto
          </h1>

          {/* Copyright */}
          <p
            style={{
              fontSize: "12px",
              fontFamily: "var(--font-inter), Inter, sans-serif",
              color: "rgba(255,255,255,0.25)",
              margin: 0,
              textAlign: "center",
            }}
          >
            @2025 MAGNETTO Studio. All right reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
