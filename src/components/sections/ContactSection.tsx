"use client";

import Image from "next/image";

export default function ContactSection() {
  return (
    <section
      id="contact"
      style={{
        width: "100%",
        padding: "0 8px 8px",
        background: "#000000",
      }}
    >
      <div
        className="section-card"
        style={{
          position: "relative",
          minHeight: 816,
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
        }}
      >
        {/* Background image */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <Image
            src="/images/contact-bg.webp"
            alt=""
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.7) 100%)",
            }}
          />
        </div>

        {/* Left: Heading */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            padding: "60px 40px 60px 60px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(56px, 6vw, 88px)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              color: "#ffffff",
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              margin: "0 0 24px",
              textTransform: "uppercase",
            }}
          >
            GET IN
            <br />
            TOUCH
          </h2>
          <p
            style={{
              fontSize: "13px",
              fontFamily: "var(--font-inter), Inter, sans-serif",
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.75,
              margin: 0,
              maxWidth: 340,
            }}
          >
            Have a project in mind? Whether you&apos;re launching a brand,
            designing a product, or elevating your digital presence, we&apos;re
            here to bring your vision to life.
          </p>
        </div>

        {/* Right: Form */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            padding: "60px 60px 60px 40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {/* Badge */}
          <div style={{ marginBottom: "32px" }}>
            <span
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-kode), monospace",
                color: "rgba(255,255,255,0.4)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              CONTACT US.25
            </span>
          </div>

          <form style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* First/Last name row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <input
                type="text"
                placeholder="First name"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "12px",
                  padding: "18px 20px",
                  color: "#ffffff",
                  fontSize: "13px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  outline: "none",
                }}
              />
              <input
                type="text"
                placeholder="Last name"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "12px",
                  padding: "18px 20px",
                  color: "#ffffff",
                  fontSize: "13px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  outline: "none",
                }}
              />
            </div>

            {/* Email / Phone row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <input
                type="email"
                placeholder="Email"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "12px",
                  padding: "18px 20px",
                  color: "#ffffff",
                  fontSize: "13px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  outline: "none",
                }}
              />
              <input
                type="tel"
                placeholder="Phone no."
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "12px",
                  padding: "18px 20px",
                  color: "#ffffff",
                  fontSize: "13px",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  outline: "none",
                }}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              style={{
                background: "#ffffff",
                color: "#000000",
                border: "none",
                borderRadius: "12px",
                padding: "18px 20px",
                fontSize: "13px",
                fontFamily: "var(--font-kode), monospace",
                fontWeight: 500,
                letterSpacing: "0.06em",
                cursor: "pointer",
                textTransform: "uppercase",
                transition: "opacity 0.2s ease",
              }}
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
