"use client";

const clients = [
  {
    name: "OXY",
    logo: (
      <svg viewBox="0 0 89 85" width={56} fill="rgba(255,255,255,0.5)">
        <path d="M 0.482 32.213 L 41.348 32.213 C 41.164 31.71 41.045 31.339 40.896 30.981 C 38.862 25.999 37.156 20.912 36.205 15.603 C 35.618 12.338 35.258 9.048 36.109 5.774 C 37.034 2.217 39.476 0.364 43.167 0.36 C 50.077 0.36 56.276 2.584 61.967 6.36 C 68.236 10.516 73.182 15.961 77.303 22.184 C 81.656 28.761 84.835 35.871 86.786 43.509 C 88.338 49.597 89.07 55.763 88.29 62.03 C 87.549 67.977 85.576 73.409 81.192 77.731 C 77.864 81.008 73.791 82.861 69.253 83.753 C 63.979 84.793 58.687 84.491 53.404 83.788 C 47.236 82.966 41.365 81.175 35.806 78.386 C 27.726 74.335 21.022 68.602 15.419 61.575 C 8.668 53.115 3.827 43.645 0.644 33.319 C 0.566 33.061 0.504 32.803 0.438 32.541 C 0.425 32.493 0.447 32.436 0.478 32.209 Z M 41.554 32.222 C 41.685 32.615 41.738 32.847 41.834 33.056 C 42.759 35.084 43.632 37.138 44.64 39.122 C 48.235 46.193 52.65 52.673 58.67 57.948 C 62.002 60.867 65.663 63.227 70.051 64.284 C 75.685 65.639 80.249 63.048 81.906 57.528 C 83.09 53.591 82.836 49.614 82.196 45.642 C 81.407 40.713 79.881 35.989 78.035 31.37 C 75.26 24.43 71.406 18.181 65.913 13.024 C 63.979 11.211 61.87 9.616 59.249 8.908 C 56.153 8.073 53.268 9.48 53.268 13.072 C 53.268 14.825 53.479 16.612 53.869 18.321 C 54.899 22.844 56.758 27.078 58.766 31.247 C 58.902 31.527 59.021 31.811 59.209 32.222 Z" />
      </svg>
    ),
    subtext: null,
  },
  {
    name: "Wave Studios",
    logo: (
      <div
        style={{
          textAlign: "center",
          color: "rgba(255,255,255,0.5)",
        }}
      >
        <div style={{ fontSize: "28px", marginBottom: "4px" }}>⌘</div>
        <div
          style={{
            fontSize: "11px",
            fontFamily: "var(--font-inter), Inter, sans-serif",
            letterSpacing: "0.05em",
          }}
        >
          Wave
          <br />
          Studios
        </div>
      </div>
    ),
    subtext: null,
  },
  {
    name: "Meridian",
    logo: (
      <div
        style={{
          textAlign: "center",
          color: "rgba(255,255,255,0.5)",
        }}
      >
        <div style={{ fontSize: "36px", marginBottom: "4px" }}>✳</div>
        <div
          style={{
            fontSize: "11px",
            fontFamily: "var(--font-inter), Inter, sans-serif",
            letterSpacing: "0.05em",
          }}
        >
          Meridian.
        </div>
      </div>
    ),
    subtext: null,
  },
  {
    name: "arch.",
    logo: (
      <div
        style={{
          textAlign: "center",
          color: "rgba(255,255,255,0.5)",
        }}
      >
        <div
          style={{
            fontSize: "32px",
            fontFamily: "Georgia, serif",
            marginBottom: "2px",
          }}
        >
          a
        </div>
        <div
          style={{
            fontSize: "11px",
            fontFamily: "var(--font-inter), Inter, sans-serif",
            letterSpacing: "0.1em",
          }}
        >
          arch.®
        </div>
      </div>
    ),
    subtext: null,
  },
  {
    name: "Vertex",
    logo: (
      <div
        style={{
          textAlign: "center",
          color: "rgba(255,255,255,0.5)",
        }}
      >
        <div
          style={{
            fontSize: "28px",
            fontFamily: "var(--font-kode), monospace",
            marginBottom: "4px",
          }}
        >
          VX
        </div>
        <div
          style={{
            fontSize: "11px",
            fontFamily: "var(--font-inter), Inter, sans-serif",
            letterSpacing: "0.05em",
          }}
        >
          Vertex
        </div>
      </div>
    ),
    subtext: null,
  },
];

export default function ClientsSection() {
  return (
    <section
      id="clients"
      style={{
        width: "100%",
        padding: "0 8px 8px",
        background: "#ffffff",
      }}
    >
      <div
        className="section-card"
        style={{
          padding: "60px 60px 60px",
          minHeight: 900,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Header row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "60px",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(64px, 9vw, 120px)",
              fontFamily: "var(--font-kode), monospace",
              fontWeight: 500,
              color: "#ffffff",
              letterSpacing: "-0.04em",
              lineHeight: 1,
              margin: 0,
              textTransform: "uppercase",
            }}
          >
            CLIENTS
          </h2>
          <p
            style={{
              fontSize: "13px",
              fontFamily: "var(--font-inter), Inter, sans-serif",
              color: "rgba(255,255,255,0.6)",
              maxWidth: 340,
              lineHeight: 1.7,
              margin: 0,
              textAlign: "right",
            }}
          >
            At Noir Tattoo, we collaborate with forward-thinking brands, startups,
            and industry leaders who dare to challenge the norm.
          </p>
        </div>

        {/* Client logo boxes */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "8px",
          }}
        >
          {clients.map((client) => (
            <div
              key={client.name}
              style={{
                background: "rgba(99,99,99,0.24)",
                borderRadius: "24px",
                aspectRatio: "1",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                cursor: "pointer",
              }}
            >
              {client.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
