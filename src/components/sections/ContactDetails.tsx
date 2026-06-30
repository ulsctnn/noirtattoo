"use client";

import { CSSProperties, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import HCaptcha from "@hcaptcha/react-hcaptcha";

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d797.9437552203173!2d30.631565540517833!3d36.87180361013517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14c3915fe20701c3%3A0x390381da06825746!2sVeys%20Art%20Tattoo%20Studio!5e0!3m2!1str!2str!4v1781516501129!5m2!1str!2str";

const contactItems = [
  { label: "Phone", value: "+90 551 721 12 70", href: "tel:+905517211270" },
  { label: "E-posta", value: "thevoidink@gmail.com", href: "mailto:thevoidink@gmail.com" },
  { label: "Instagram", value: "@inkthevoid.tattoo", href: "https://www.instagram.com/inkthevoid.tattoo/" },
];

const countryCodes = [
  { code: "+90",  flag: "🇹🇷", name: "TR" },
  { code: "+49",  flag: "🇩🇪", name: "DE" },
  { code: "+43",  flag: "🇦🇹", name: "AT" },
  { code: "+41",  flag: "🇨🇭", name: "CH" },
  { code: "+31",  flag: "🇳🇱", name: "NL" },
  { code: "+32",  flag: "🇧🇪", name: "BE" },
  { code: "+44",  flag: "🇬🇧", name: "GB" },
  { code: "+33",  flag: "🇫🇷", name: "FR" },
  { code: "+39",  flag: "🇮🇹", name: "IT" },
  { code: "+34",  flag: "🇪🇸", name: "ES" },
  { code: "+1",   flag: "🇺🇸", name: "US" },
  { code: "+61",  flag: "🇦🇺", name: "AU" },
  { code: "+971", flag: "🇦🇪", name: "AE" },
  { code: "+7",   flag: "🇷🇺", name: "RU" },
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
  padding: "10px 13px",
  color: "#111111",
  fontSize: "13px",
  fontFamily: "var(--font-inter), Inter, sans-serif",
  outline: "none",
  backdropFilter: "blur(8px)",
  WebkitBackdropFilter: "blur(8px)",
  transition: "border 0.25s ease, background 0.25s ease",
};

export default function ContactDetails({
  showMap = true,
  showContactItems = true,
}: {
  showMap?: boolean;
  showContactItems?: boolean;
} = {}) {
  const t = useTranslations("contact");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [hoverBtn, setHoverBtn] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [countryCode, setCountryCode] = useState("+90");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const captchaRef = useRef<HCaptcha>(null);

  const fieldStyle = (name: string): CSSProperties => ({
    ...inputBase,
    border:
      focused === name ? "1px solid rgba(120,160,0,0.65)" : "1px solid rgba(0,0,0,0.12)",
    background: focused === name ? "rgba(204,255,0,0.12)" : "rgba(255,255,255,0.6)",
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Form + Harita yan yana */}
      <div className="contact-form-grid" style={{ display: "grid", gridTemplateColumns: showMap ? "1fr 1fr" : "1fr", gap: "12px", alignItems: "stretch" }}>
        {/* Liquid glass form */}
        <div
          style={{
            position: "relative",
            borderRadius: "20px",
            padding: "18px",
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
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", justifyContent: "center" }}>
              <p
                style={{
                  fontSize: "20px",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 500,
                  color: "#111111",
                  margin: 0,
                  textTransform: "uppercase",
                }}
              >
                {t("successTitle")}
              </p>
              <p style={{ fontSize: "13px", fontFamily: "var(--font-inter), Inter, sans-serif", color: "rgba(0,0,0,0.55)", margin: 0 }}>
                {t("successText")}
              </p>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={async (e) => {
                e.preventDefault();
                if (!captchaToken) {
                  setError("Lütfen robot olmadığınızı doğrulayın.");
                  return;
                }
                setLoading(true);
                setError(null);
                const data = new FormData(e.currentTarget);
                data.set("hcaptcha_token", captchaToken);
                try {
                  const res = await fetch("/api/contact", { method: "POST", body: data });
                  const json = await res.json();
                  if (!res.ok) throw new Error(json.error || "Hata oluştu.");
                  setSent(true);
                  captchaRef.current?.resetCaptcha();
                  setCaptchaToken(null);
                } catch (err) {
                  setError(err instanceof Error ? err.message : "Bir hata oluştu.");
                  captchaRef.current?.resetCaptcha();
                  setCaptchaToken(null);
                } finally {
                  setLoading(false);
                }
              }}
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <div>
                <p style={labelStyle}>{t("nameLabel")}</p>
                <input name="name" type="text" required placeholder={t("namePlaceholder")} style={fieldStyle("name")} onFocus={() => setFocused("name")} onBlur={() => setFocused(null)} />
              </div>

              <div>
                <p style={labelStyle}>{t("emailLabel")}</p>
                <input name="email" type="email" required placeholder={t("emailPlaceholder")} style={fieldStyle("email")} onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} />
              </div>

              <div>
                <p style={labelStyle}>{t("phoneLabel")}</p>
                <div style={{ display: "flex", gap: "6px" }}>
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    style={{
                      ...inputBase,
                      width: "auto",
                      flexShrink: 0,
                      padding: "10px 8px",
                      borderRadius: "14px",
                      border: focused === "phone" ? "1px solid rgba(120,160,0,0.65)" : "1px solid rgba(0,0,0,0.12)",
                      background: focused === "phone" ? "rgba(204,255,0,0.12)" : "rgba(255,255,255,0.6)",
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    {countryCodes.map((c) => (
                      <option key={c.name + c.code} value={c.code}>
                        {c.flag} {c.code}
                      </option>
                    ))}
                  </select>
                  <input
                    name="phone"
                    type="tel"
                    placeholder={t("phonePlaceholder")}
                    style={{ ...fieldStyle("phone"), flex: 1 }}
                    onFocus={() => setFocused("phone")}
                    onBlur={() => setFocused(null)}
                  />
                  <input type="hidden" name="countryCode" value={countryCode} />
                </div>
              </div>

              <div>
                <p style={labelStyle}>{t("messageLabel")}</p>
                <textarea name="message" required rows={3} placeholder={t("messagePlaceholder")} style={{ ...fieldStyle("message"), resize: "none" }} onFocus={() => setFocused("message")} onBlur={() => setFocused(null)} />
              </div>

              <div>
                <p style={labelStyle}>{t("photoLabel")}</p>
                <input
                  ref={fileInputRef}
                  name="photos"
                  type="file"
                  accept="image/*"
                  multiple
                  style={{ display: "none" }}
                  onChange={(e) => {
                    if (e.target.files) setFiles(Array.from(e.target.files));
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    ...fieldStyle("file"),
                    width: "100%",
                    cursor: "pointer",
                    textAlign: "left",
                    border: focused === "file" ? "1px dashed rgba(120,160,0,0.65)" : "1px dashed rgba(0,0,0,0.2)",
                    background: "rgba(255,255,255,0.35)",
                    color: files.length > 0 ? "#111111" : "rgba(0,0,0,0.35)",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "12px",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, opacity: 0.6 }}>
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  {files.length > 0 ? t("photosSelected", { count: files.length }) : t("photoSelect")}
                </button>
                {files.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "8px" }}>
                    {files.map((f, i) => (
                      <div key={i} style={{ position: "relative" }}>
                        <img
                          src={URL.createObjectURL(f)}
                          alt={f.name}
                          style={{ width: 48, height: 48, objectFit: "cover", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.1)" }}
                        />
                        <button
                          type="button"
                          onClick={() => setFiles(files.filter((_, j) => j !== i))}
                          style={{
                            position: "absolute", top: -4, right: -4,
                            width: 16, height: 16, borderRadius: "50%",
                            background: "#111", color: "#fff", border: "none",
                            fontSize: "9px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                          }}
                        >✕</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <HCaptcha
                ref={captchaRef}
                sitekey={process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY!}
                onVerify={(token) => setCaptchaToken(token)}
                onExpire={() => setCaptchaToken(null)}
                theme="light"
                size="normal"
              />

              {error && (
                <p style={{ fontSize: "12px", color: "#ff4444", fontFamily: "var(--font-inter), Inter, sans-serif", margin: "2px 0 0" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                onMouseEnter={() => setHoverBtn(true)}
                onMouseLeave={() => setHoverBtn(false)}
                style={{
                  marginTop: "2px",
                  padding: "12px 16px",
                  borderRadius: "12px",
                  border: "none",
                  background: loading ? "rgba(204,255,0,0.5)" : "#ccff00",
                  color: "#0a0a0a",
                  fontSize: "12px",
                  fontFamily: "var(--font-kode), monospace",
                  fontWeight: 700,
                  letterSpacing: hoverBtn ? "0.22em" : "0.15em",
                  textTransform: "uppercase",
                  cursor: loading ? "not-allowed" : "pointer",
                  boxShadow: hoverBtn && !loading ? "0 6px 28px rgba(204,255,0,0.5)" : "0 4px 18px rgba(0,0,0,0.15)",
                  transform: hoverBtn && !loading ? "translateY(-2px)" : "translateY(0)",
                  transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease, letter-spacing 0.3s ease",
                }}
              >
                {loading ? "..." : t("submit")}
              </button>
            </form>
          )}
        </div>

        {/* Harita */}
        {showMap && (
        <div
          style={{
            position: "relative",
            borderRadius: "20px",
            overflow: "hidden",
            border: "1px solid rgba(0,0,0,0.1)",
            minHeight: 280,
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
        )}
      </div>

      {/* İletişim butonları — haritanın altında, ortalı */}
      {showContactItems && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
          {contactItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              style={{
                textDecoration: "none",
                padding: "12px 18px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.45)",
                backdropFilter: "blur(16px) saturate(160%)",
                WebkitBackdropFilter: "blur(16px) saturate(160%)",
                border: "1px solid rgba(255,255,255,0.7)",
                boxShadow: "inset 1px 1px 1px -0.5px rgba(255,255,255,0.9), 0 4px 16px rgba(0,0,0,0.08)",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                transition: "box-shadow 0.2s ease, transform 0.2s ease",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "inset 1px 1px 1px -0.5px rgba(255,255,255,0.9), 0 8px 24px rgba(0,0,0,0.13)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "inset 1px 1px 1px -0.5px rgba(255,255,255,0.9), 0 4px 16px rgba(0,0,0,0.08)";
              }}
            >
              <p style={labelStyle}>{item.label}</p>
              <p style={{ fontSize: "14px", fontFamily: "var(--font-inter), Inter, sans-serif", color: "#111111", margin: 0 }}>
                {item.value}
              </p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
