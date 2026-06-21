"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontSize: "11px",
          fontFamily: "var(--font-kode), monospace",
          color: "rgba(204,255,0,0.6)",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          margin: "0 0 20px",
        }}
      >
        500
      </p>
      <h1
        style={{
          fontSize: "clamp(56px, 10vw, 140px)",
          fontFamily: "var(--font-kode), monospace",
          fontWeight: 700,
          color: "#ffffff",
          letterSpacing: "-0.04em",
          lineHeight: 1,
          margin: "0 0 24px",
        }}
      >
        HATA
      </h1>
      <p
        style={{
          fontSize: "clamp(14px, 1.2vw, 17px)",
          fontFamily: "var(--font-inter), Inter, sans-serif",
          color: "rgba(255,255,255,0.45)",
          lineHeight: 1.7,
          maxWidth: "420px",
          margin: "0 0 40px",
        }}
      >
        Bir şeyler ters gitti. Sayfayı yenilemeyi dene.
      </p>
      <button
        onClick={reset}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          padding: "14px 32px",
          borderRadius: "100px",
          background: "#ccff00",
          color: "#000000",
          fontFamily: "var(--font-kode), monospace",
          fontWeight: 700,
          fontSize: "12px",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          border: "none",
          cursor: "pointer",
        }}
      >
        Tekrar Dene
      </button>
    </main>
  );
}
