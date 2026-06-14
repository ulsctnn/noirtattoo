"use client";

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e1e] px-8 md:px-16 py-10">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p
            className="text-xl tracking-[0.3em] uppercase font-black mb-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Noir<span style={{ color: "var(--accent)" }}>.</span>
          </p>
          <p className="text-xs" style={{ color: "#555" }}>
            Fine Line & Dark Art Tattoo Studio — Istanbul
          </p>
        </div>

        <div className="flex items-center gap-8">
          {[
            { label: "Instagram", href: "https://www.instagram.com/inkthevoid.tattoo/" },
            { label: "TikTok", href: "#" },
            { label: "WhatsApp", href: "https://wa.me/905517211270" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-[0.15em] uppercase transition-colors duration-300 hover:text-[#c9a96e]"
              style={{ color: "#555" }}
            >
              {s.label}
            </a>
          ))}
        </div>

        <p className="text-xs" style={{ color: "#333" }}>
          © {new Date().getFullYear()} Noir Tattoo. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
