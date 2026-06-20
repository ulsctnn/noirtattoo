"use client";

const navLinks = [
  { label: "Anasayfa", href: "/" },
  { label: "Hizmetler", href: "/hizmetler" },
  { label: "Hakkımda", href: "/about" },
  { label: "Projeler", href: "/projects" },
  { label: "İletişim", href: "/contact" },
];

const contactButtons = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/inkthevoid.tattoo/",
    label: "@inkthevoid.tattoo",
    svg: (
      <svg viewBox="0 0 26 26" width={18} height={18} fill="currentColor">
        <path d="M 12.972 25.81 C 11.052 25.762 9.129 25.753 7.211 25.658 C 5.234 25.561 3.448 24.951 2.041 23.483 C 0.973 22.371 0.387 21.03 0.2 19.533 C 0.07 18.487 0.008 17.426 0.004 16.371 C -0.01 13.585 0.015 10.797 0.045 8.012 C 0.059 6.791 0.2 5.584 0.668 4.438 C 1.564 2.236 3.215 0.899 5.523 0.336 C 6.844 0.013 8.194 0.011 9.537 0.004 C 12.281 -0.009 15.022 0.013 17.766 0.043 C 18.988 0.056 20.202 0.171 21.358 0.605 C 23.657 1.469 25.057 3.117 25.646 5.466 C 25.881 6.409 25.947 7.372 25.949 8.338 C 25.956 11.293 25.961 14.245 25.949 17.2 C 25.945 18.493 25.869 19.787 25.422 21.021 C 24.54 23.461 22.779 24.914 20.247 25.466 C 18.831 25.776 17.385 25.733 15.948 25.762 C 14.958 25.783 13.966 25.767 12.977 25.767 Z M 13 6.5 C 9.41 6.5 6.5 9.41 6.5 13 C 6.5 16.59 9.41 19.5 13 19.5 C 16.59 19.5 19.5 16.59 19.5 13 C 19.5 9.41 16.59 6.5 13 6.5 Z M 20.5 5 C 19.67 5 19 5.67 19 6.5 C 19 7.33 19.67 8 20.5 8 C 21.33 8 22 7.33 22 6.5 C 22 5.67 21.33 5 20.5 5 Z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/905517211270",
    label: "0 551 721 12 70",
    svg: (
      <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:thevoidink@gmail.com",
    label: "thevoidink@gmail.com",
    svg: (
      <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m2 7 10 7 10-7" />
      </svg>
    ),
  },
];

export default function FooterSection() {
  return (
    <footer
      className="footer-wrapper"
      style={{
        width: "100%",
        padding: "0 8px 8px",
        background: "#000000",
      }}
    >
      <div
        className="section-card footer-card"
        style={{
          padding: "40px 60px",
          minHeight: 400,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Üst alan */}
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "40px",
          }}
        >
          {/* Sol: bilgi */}
          <div className="footer-info-col" style={{ paddingLeft: "32px" }}>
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
              BAĞLANTIDA KAL.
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
              THEVOIDINK@GMAIL.COM
            </h3>
            <p
              style={{
                fontSize: "13px",
                fontFamily: "var(--font-inter), Inter, sans-serif",
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.75,
                margin: "0 0 16px",
              }}
            >
              Deri üzerine kalıcı izler bırakıyoruz. Her çizgi bir his,
              her gölge bir hikaye. Özgün ve sınırları zorlayan,
              zamana meydan okuyan dövmeler için buradayız.
            </p>
            <address
              style={{
                fontStyle: "normal",
                fontSize: "12px",
                fontFamily: "var(--font-kode), monospace",
                color: "rgba(255,255,255,0.28)",
                lineHeight: 1.8,
              }}
            >
              Noir Tattoo<br />
              Konyaaltı, Antalya<br />
              <a href="tel:+905517211270" style={{ color: "inherit", textDecoration: "none" }}>+90 551 721 12 70</a><br />
              <a href="mailto:thevoidink@gmail.com" style={{ color: "inherit", textDecoration: "none" }}>thevoidink@gmail.com</a>
            </address>
          </div>

          {/* Orta: navigasyon */}
          <div className="footer-nav-col" style={{ paddingTop: "15px", paddingLeft: "80px" }}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 0",
                  fontSize: "26px",
                  fontFamily: "var(--font-pixel), monospace",
                  color: "#ffffff",
                  textDecoration: "none",
                  transition: "opacity 0.2s",
                }}
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>

          {/* Sağ: iletişim butonları */}
          <div style={{ paddingTop: "15px" }}>
            <p
              style={{
                fontSize: "10px",
                fontFamily: "var(--font-kode), monospace",
                color: "rgba(255,255,255,0.35)",
                letterSpacing: "0.2em",
                margin: "0 0 24px",
                textTransform: "uppercase",
              }}
            >
              — İletişim
            </p>
            <div style={{ display: "inline-flex", flexDirection: "column", gap: "8px" }}>
              {contactButtons.map((btn) => (
                <a
                  key={btn.name}
                  href={btn.href}
                  target={btn.href.startsWith("http") ? "_blank" : undefined}
                  rel={btn.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="footer-contact-btn"
                  data-platform={btn.name.toLowerCase()}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "12px 16px 12px 18px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    color: "rgba(255,255,255,0.65)",
                    textDecoration: "none",
                    fontSize: "13px",
                    fontFamily: "var(--font-inter), Inter, sans-serif",
                    letterSpacing: "0.01em",
                    transition: "background 0.25s, border-color 0.25s, color 0.25s, transform 0.2s",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* sol accent çizgisi */}
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "20%",
                      bottom: "20%",
                      width: "2px",
                      borderRadius: "2px",
                      background:
                        btn.name === "Instagram"
                          ? "linear-gradient(180deg,#f58529,#dd2a7b,#8134af)"
                          : btn.name === "WhatsApp"
                          ? "#25d366"
                          : "rgba(255,255,255,0.4)",
                      opacity: 0.7,
                    }}
                  />
                  <span
                    style={{
                      flexShrink: 0,
                      width: 36,
                      height: 36,
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.06)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {btn.svg}
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span
                      style={{
                        fontSize: "10px",
                        color: "rgba(255,255,255,0.3)",
                        fontFamily: "var(--font-kode), monospace",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      {btn.name}
                    </span>
                    <span style={{ fontSize: "13px" }}>{btn.label}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Alt copyright */}
        <div style={{ marginTop: "32px", borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "20px" }}>
          <p
            style={{
              fontSize: "12px",
              fontFamily: "var(--font-inter), Inter, sans-serif",
              color: "rgba(255,255,255,0.25)",
              margin: 0,
              textAlign: "center",
            }}
          >
            © 2026 Noir Tattoo. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
