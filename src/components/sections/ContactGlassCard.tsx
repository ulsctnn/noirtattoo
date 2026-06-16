"use client";

import { CSSProperties, useState } from "react";

/**
 * Galeri/gooey yazı ile footer arasında oturan iletişim kartı.
 * Arka planda getintouch.png; sol üstte "İletişime Geç" başlığı,
 * sağda Liquid Glass tarzı (buzlu cam) iletişim formu.
 */
export default function ContactGlassCard() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const fieldStyle: CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.22)",
    borderRadius: 14,
    padding: "9px 14px",
    fontSize: 14,
    fontFamily: "var(--font-body), sans-serif",
    color: "#ffffff",
    outline: "none",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
    transition: "border 0.25s ease, background 0.25s ease",
  };

  const labelStyle: CSSProperties = {
    display: "block",
    fontSize: 11,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    fontFamily: "var(--font-kode), monospace",
    color: "rgba(255,255,255,0.7)",
    marginBottom: 5,
  };

  const fields: { name: string; label: string; type: string; placeholder: string }[] = [
    { name: "name", label: "Ad Soyad", type: "text", placeholder: "Adınız" },
    { name: "email", label: "E-posta", type: "email", placeholder: "ornek@mail.com" },
    { name: "phone", label: "Telefon", type: "tel", placeholder: "0 5__ ___ __ __" },
  ];

  return (
    <div style={{ width: "100%", padding: "0 8px 8px", marginBottom: "clamp(24px, 4vw, 56px)" }}>
      <div
        className="section-card"
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(230px, 31vh, 320px)",
          display: "flex",
        }}
      >
        {/* Arka plan görseli */}
        <img
          src="/images/getintouch.png"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        {/* Okunabilirlik için hafif karartma katmanı */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.05) 100%)",
          }}
        />

        {/* İçerik */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "clamp(32px, 5vw, 64px)",
            padding: "clamp(32px, 5vw, 64px)",
          }}
        >
          {/* Sol üst başlık */}
          <h2
            style={{
              flex: "1 1 280px",
              alignSelf: "flex-end",
              fontSize: "clamp(34px, 5vw, 72px)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              color: "#ffffff",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              margin: 0,
              textShadow: "0 2px 24px rgba(0,0,0,0.35)",
            }}
          >
            İLETİŞİME
            <br />
            GEÇ
          </h2>

          {/* Sağ — Liquid Glass form */}
          <div
            style={{
              flex: "0 1 520px",
              width: "100%",
              maxWidth: 520,
              borderRadius: 24,
              padding: "clamp(24px, 3vw, 32px)",
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.25)",
              boxShadow:
                "inset 1px 1px 1px -0.5px rgba(255,255,255,0.6), inset -1px -1px 1px -0.5px rgba(255,255,255,0.3), 0 8px 40px rgba(0,0,0,0.3)",
              isolation: "isolate",
            }}
          >
            <p
              style={{
                fontSize: 12,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                fontFamily: "var(--font-kode), monospace",
                color: "#ffffff",
                margin: "0 0 14px",
              }}
            >
              İletişim Formu
            </p>

            {sent ? (
              <div style={{ padding: "16px 0" }}>
                <p
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    color: "#ffffff",
                    margin: "0 0 8px",
                    fontFamily: "var(--font-kode), monospace",
                  }}
                >
                  Mesajın iletildi.
                </p>
                <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, margin: 0 }}>
                  En kısa sürede sana dönüş yapacağız.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                {fields.map((f, i) => (
                  // Ad Soyad tüm satır; e-posta + telefon yan yana
                  <div key={f.name} style={{ gridColumn: i === 0 ? "1 / -1" : "auto" }}>
                    <label htmlFor={f.name} style={labelStyle}>
                      {f.label}
                    </label>
                    <input
                      id={f.name}
                      name={f.name}
                      type={f.type}
                      placeholder={f.placeholder}
                      required
                      style={fieldStyle}
                      onFocus={(e) => {
                        e.currentTarget.style.border = "1px solid rgba(255,255,255,0.55)";
                        e.currentTarget.style.background = "rgba(255,255,255,0.16)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.border = "1px solid rgba(255,255,255,0.22)";
                        e.currentTarget.style.background = "rgba(255,255,255,0.10)";
                      }}
                    />
                  </div>
                ))}

                <div style={{ gridColumn: "1 / -1" }}>
                  <label htmlFor="message" style={labelStyle}>
                    Mesaj
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={2}
                    placeholder="Aklındaki tasarımdan bahset…"
                    required
                    style={{ ...fieldStyle, resize: "none" }}
                    onFocus={(e) => {
                      e.currentTarget.style.border = "1px solid rgba(255,255,255,0.55)";
                      e.currentTarget.style.background = "rgba(255,255,255,0.16)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.border = "1px solid rgba(255,255,255,0.22)";
                      e.currentTarget.style.background = "rgba(255,255,255,0.10)";
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    gridColumn: "1 / -1",
                    marginTop: 4,
                    width: "100%",
                    padding: "13px 18px",
                    borderRadius: 14,
                    background: "rgba(255,255,255,0.92)",
                    border: "1px solid rgba(255,255,255,0.6)",
                    color: "#0a0a0a",
                    fontSize: 12,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    fontFamily: "var(--font-kode), monospace",
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "transform 0.25s cubic-bezier(0.34,1.56,0.64,1), background 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.background = "#ffffff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.92)";
                  }}
                >
                  Gönder
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
