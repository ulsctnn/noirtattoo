"use client";

import { CSSProperties, useState } from "react";

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d797.9437552203173!2d30.631565540517833!3d36.87180361013517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14c3915fe20701c3%3A0x390381da06825746!2sVeys%20Art%20Tattoo%20Studio!5e0!3m2!1str!2str!4v1781516501129!5m2!1str!2str";

const contactItems = [
  { label: "WhatsApp", value: "0 551 721 12 70", href: "https://wa.me/905517211270" },
  { label: "E-posta", value: "thevoidink@gmail.com", href: "mailto:thevoidink@gmail.com" },
  { label: "Instagram", value: "@inkthevoid.tattoo", href: "https://www.instagram.com/inkthevoid.tattoo/" },
];

const labelStyle: CSSProperties = {
  fontSize: "11px",
  fontFamily: "var(--font-kode), monospace",
  color: "rgba(0,0,0,0.45)",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  margin: "0 0 6px",
};

const inputBase: CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.6)",
  border: "1px solid rgba(0,0,0,0.12)",
  borderRadius: "14px",
  padding: "14px 16px",
  color: "#111111",
  fontSize: "14px",
  fontFamily: "var(--font-inter), Inter, sans-serif",
  outline: "none",
  backdropFilter: "blur(8px)",
  WebkitBackdropFilter: "blur(8px)",
  transition: "border 0.25s ease, background 0.25s ease",
};

export default function ContactDetails() {
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [hoverBtn, setHoverBtn] = useState(false);

  const fieldStyle = (name: string): CSSProperties => ({
    ...inputBase,
    border:
      focused === name ? "1px solid rgba(120,160,0,0.65)" : "1px solid rgba(0,0,0,0.12)",
    background: focused === name ? "rgba(204,255,0,0.12)" : "rgba(255,255,255,0.6)",
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Iletisim bilgileri */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 36px" }}>
        {contactItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
            style={{ textDecoration: "none" }}
          >
            <p style={labelStyle}>{item.label}</p>
            <p
              style={{
                fontSize: "15px",
                fontFamily: "var(--font-inter), Inter, sans-serif",
                color: "#111111",
                margin: 0,
              }}
            >
              {item.value}
            </p>
          </a>
        ))}
      </div>

      {/* Liquid glass form */}
      <div
        style={{
          position: "relative",
          borderRadius: "24px",
          padding: "clamp(20px, 2.5vw, 32px)",
          background: "rgba(255,255,255,0.45)",
          backdropFilter: "blur(28px) saturate(180%)",
          WebkitBackdropFilter: "blur(28px) saturate(180%)",
          border: "1px solid rgba(255,255,255,0.7)",
          boxShadow:
            "inset 1px 1px 1px -0.5px rgba(255,255,255,0.9), 0 8px 40px rgba(0,0,0,0.12)",
          isolation: "isolate",
        }}
      >
        {sent ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", minHeight: 200, justifyContent: "center" }}>
            <p
              style={{
                fontSize: "24px",
                fontFamily: "var(--font-kode), monospace",
                fontWeight: 500,
                color: "#111111",
                margin: 0,
                textTransform: "uppercase",
              }}
            >
              Mesajınız Gönderildi.
            </p>
            <p style={{ fontSize: "14px", fontFamily: "var(--font-inter), Inter, sans-serif", color: "rgba(0,0,0,0.55)", margin: 0 }}>
              En kısa sürede size geri döneceğiz.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            <div>
              <p style={labelStyle}>Ad Soyad</p>
              <input type="text" required placeholder="İsminiz" style={fieldStyle("name")} onFocus={() => setFocused("name")} onBlur={() => setFocused(null)} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <p style={labelStyle}>E-posta</p>
                <input type="email" required placeholder="ornek@mail.com" style={fieldStyle("email")} onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} />
              </div>
              <div>
                <p style={labelStyle}>Telefon</p>
                <input type="tel" placeholder="0 5__ ___ __ __" style={fieldStyle("phone")} onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)} />
              </div>
            </div>

            <div>
              <p style={labelStyle}>Mesajınız</p>
              <textarea required rows={3} placeholder="Aklınızdaki dövme fikrini anlatın..." style={{ ...fieldStyle("message"), resize: "none" }} onFocus={() => setFocused("message")} onBlur={() => setFocused(null)} />
            </div>

            <button
              type="submit"
              onMouseEnter={() => setHoverBtn(true)}
              onMouseLeave={() => setHoverBtn(false)}
              style={{
                marginTop: "2px",
                padding: "16px 20px",
                borderRadius: "14px",
                border: "none",
                background: "#ccff00",
                color: "#0a0a0a",
                fontSize: "13px",
                fontFamily: "var(--font-kode), monospace",
                fontWeight: 700,
                letterSpacing: hoverBtn ? "0.22em" : "0.15em",
                textTransform: "uppercase",
                cursor: "pointer",
                boxShadow: hoverBtn ? "0 6px 28px rgba(204,255,0,0.5)" : "0 4px 18px rgba(0,0,0,0.15)",
                transform: hoverBtn ? "translateY(-2px)" : "translateY(0)",
                transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease, letter-spacing 0.3s ease",
              }}
            >
              Gönder
            </button>
          </form>
        )}
      </div>

      {/* Harita */}
      <div
        style={{
          position: "relative",
          borderRadius: "18px",
          overflow: "hidden",
          border: "1px solid rgba(0,0,0,0.1)",
          height: 200,
        }}
      >
        <iframe
          title="Veys Art Tattoo Studio konum"
          src={MAP_SRC}
          width="100%"
          height="100%"
          style={{ border: 0, position: "absolute", inset: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
