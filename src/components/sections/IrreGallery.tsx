"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Mozaik düzen — referans collage'a göre 12 sütun × 19 satır grid.
// Her kare bir 3B dikdörtgenler prizması: ön (front) + arka (back) yüz = 18 foto,
// arada 4 yan duvar (kalınlık) → dönerken kübik/prizma gibi görünür.
// axis: dönme ekseni ("x" | "y"), dir: yön (+1 / -1).
const DEPTH = 42; // prizma kalınlığı (px)

// 12 sütun × 15 satır grid. Komşu kareler ortak çizgide → boşluklar eşit.
const TILES = [
  // Üst sıra — 3 kare (sol geniş)
  { front: "/images/mainirre/irre1.jpeg", back: "/images/projeler/IMG_0060.JPG.jpeg", col: "1 / 6", row: "1 / 4", axis: "y", dir: 1 },
  { front: "/images/mainirre/irre2.jpeg", back: "/images/projeler/IMG_0066.JPG.jpeg", col: "6 / 9", row: "1 / 4", axis: "x", dir: -1, badge: "experience" },
  { front: "/images/mainirre/irre3.jpeg", back: "/images/projeler/IMG_0069.JPG.jpeg", col: "9 / 13", row: "1 / 4", axis: "y", dir: -1 },
  // 2. bant — sol dar dikey + merkez dikey + sağ büyük dikey
  { front: "/images/mainirre/irre4.jpeg", back: "/images/projeler/IMG_0594.JPG.jpeg", col: "1 / 4", row: "4 / 7", axis: "x", dir: 1, badge: "guest" },
  { front: "/images/mainirre/irre5.jpeg", back: "/images/projeler/IMG_0595.JPG.jpeg", col: "4 / 8", row: "4 / 9", axis: "y", dir: 1 },
  { front: "/images/projeler/IMG_0031.JPG.jpeg", back: "/images/projeler/IMG_0891.JPG.jpeg", col: "8 / 13", row: "4 / 9", axis: "y", dir: -1 },
  // sol alt uzun dikey
  { front: "/images/projeler/IMG_0606.JPG.jpeg", back: "/images/projeler/IMG_1958.JPG.jpeg", col: "1 / 4", row: "7 / 12", axis: "x", dir: -1 },
  // orta-alt geniş + sağ küçük
  { front: "/images/projeler/IMG_1957.JPG.jpeg", back: "/images/projeler/IMG_1960.JPG.jpeg", col: "4 / 9", row: "9 / 12", axis: "y", dir: 1, badge: "hygiene" },
  { front: "/images/projeler/IMG_1959.JPG.jpeg", back: "/images/projeler/IMG_1961.JPG.jpeg", col: "9 / 13", row: "9 / 12", axis: "x", dir: 1 },
  // Alt sıra — 3 kare (sol + orta dar + sağ geniş)
  { front: "/images/projeler/IMG_2019.JPG.jpeg", back: "/images/projeler/IMG_2029.JPG.jpeg", col: "1 / 5", row: "12 / 16", axis: "y", dir: -1 },
  { front: "/images/projeler/IMG_2023.JPG.jpeg", back: "/images/projeler/IMG_2030.JPG.jpeg", col: "5 / 8", row: "12 / 16", axis: "x", dir: 1 },
  { front: "/images/projeler/IMG_2025.JPG.jpeg", back: "/images/projeler/IMG_2035.JPG.jpeg", col: "8 / 13", row: "12 / 16", axis: "y", dir: 1 },
] as const;

type Tile = (typeof TILES)[number];

// Yan duvar — fotonun "kenar" kalınlığı gibi koyu, hafif degrade.
const wallBase: React.CSSProperties = {
  position: "absolute",
  top: "50%",
  left: "50%",
  background: "linear-gradient(135deg, #2a2a2a 0%, #0a0a0a 60%, #000 100%)",
  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",
};

function FlipTile({ tile, index, flipped }: { tile: Tile; index: number; flipped: boolean }) {
  const { front, back, col, row, axis, dir } = tile;
  const AX = axis.toUpperCase(); // "X" | "Y"
  const d = DEPTH;

  const [hovered, setHovered] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const outerRef = useRef<HTMLDivElement>(null);

  // Kare boyutunu ölç — prizmanın yan duvar konumları px gerektirir.
  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setSize({ w: el.clientWidth, h: el.clientHeight });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w, h } = size;
  const ready = w > 0 && h > 0;
  const rotate = `rotate${AX}(${flipped ? dir * 180 : 0}deg)`;

  const faceBase: React.CSSProperties = {
    position: "absolute",
    top: "50%",
    left: "50%",
    overflow: "hidden",
    borderRadius: 12,
    background: "#161616",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
  };

  return (
    <div
      ref={outerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        gridColumn: col,
        gridRow: row,
        position: "relative",
        perspective: "1400px",
        zIndex: hovered ? 3 : 1,
        transform: hovered ? "scale(1.03)" : "scale(1)",
        transition: "transform 0.4s ease",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: rotate,
          transition: "transform 2s cubic-bezier(0.45, 0.05, 0.2, 1)",
          willChange: "transform",
        }}
      >
        {/* Ön yüz */}
        <div
          style={{
            ...faceBase,
            width: w || "100%",
            height: h || "100%",
            transform: `translate(-50%, -50%) translateZ(${d / 2}px)`,
          }}
        >
          <Image
            src={front}
            alt={`Noir tattoo ${index + 1} ön`}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            style={{ objectFit: "cover" }}
          />
        </div>

        {ready && (
          <>
            {/* Arka yüz */}
            <div
              style={{
                ...faceBase,
                width: w,
                height: h,
                transform: `translate(-50%, -50%) rotate${AX}(180deg) translateZ(${d / 2}px)`,
              }}
            >
              <Image
                src={back}
                alt={`Noir tattoo ${index + 1} arka`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            {/* Sağ duvar */}
            <div
              style={{
                ...wallBase,
                width: d,
                height: h,
                transform: `translate(-50%, -50%) rotateY(90deg) translateZ(${w / 2}px)`,
              }}
            />
            {/* Sol duvar */}
            <div
              style={{
                ...wallBase,
                width: d,
                height: h,
                transform: `translate(-50%, -50%) rotateY(-90deg) translateZ(${w / 2}px)`,
              }}
            />
            {/* Üst duvar */}
            <div
              style={{
                ...wallBase,
                width: w,
                height: d,
                transform: `translate(-50%, -50%) rotateX(90deg) translateZ(${h / 2}px)`,
              }}
            />
            {/* Alt duvar */}
            <div
              style={{
                ...wallBase,
                width: w,
                height: d,
                transform: `translate(-50%, -50%) rotateX(-90deg) translateZ(${h / 2}px)`,
              }}
            />
          </>
        )}
      </div>
    </div>
  );
}

// Badge kartları — foto yerine sertifika/özellik kartı. Aynı grid boyutu.
const BADGES = {
  experience: { title: "10+ YEARS OF\nEXPERIENCE", icon: "laurel" },
  guest: { title: "GUEST ARTIST\nACROSS EUROPE", icon: "globe" },
  hygiene: { title: "HIGH HYGIENE\nSTANDARDS", icon: "shield" },
} as const;

function BadgeIcon({ icon }: { icon: "laurel" | "globe" | "shield" }) {
  const common = {
    width: 64,
    height: 64,
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "#111",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (icon === "globe") {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="16" />
        <ellipse cx="24" cy="24" rx="7" ry="16" />
        <line x1="8" y1="24" x2="40" y2="24" />
        <path d="M11 15 Q24 21 37 15" />
        <path d="M11 33 Q24 27 37 33" />
      </svg>
    );
  }
  if (icon === "shield") {
    return (
      <svg {...common}>
        <path d="M24 6 L38 11 V24 C38 33 31 39 24 42 C17 39 10 33 10 24 V11 Z" />
        <path d="M18 24 l4 4 l8 -9" />
      </svg>
    );
  }
  // laurel — iki defne dalı + ortada 10+
  return (
    <svg {...common}>
      <path d="M19 9 C12 13 9 20 11 30 C12 35 15 39 19 41" />
      <path d="M29 9 C36 13 39 20 37 30 C36 35 33 39 29 41" />
      <path d="M13 16 q-3 1 -4 4 M12 22 q-3 1 -4 4 M12 28 q-3 1 -4 4 M13 34 q-3 0 -4 3" />
      <path d="M35 16 q3 1 4 4 M36 22 q3 1 4 4 M36 28 q3 1 4 4 M35 34 q3 0 4 3" />
      <text x="24" y="27" textAnchor="middle" fontSize="11" fontWeight="600" fill="#111" stroke="none">10+</text>
    </svg>
  );
}

function BadgeTile({ tile }: { tile: Tile }) {
  const key = (tile as { badge?: keyof typeof BADGES }).badge!;
  const badge = BADGES[key];
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        gridColumn: tile.col,
        gridRow: tile.row,
        borderRadius: 12,
        background: "#f4f1ec",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        padding: 16,
        textAlign: "center",
        boxShadow: hovered ? "0 14px 40px rgba(0,0,0,0.35)" : "0 6px 20px rgba(0,0,0,0.25)",
        transform: hovered ? "scale(1.03)" : "scale(1)",
        transition: "transform 0.4s ease, box-shadow 0.4s ease",
      }}
    >
      <BadgeIcon icon={badge.icon} />
      <span
        style={{
          whiteSpace: "pre-line",
          color: "#111",
          fontSize: "clamp(12px, 1.1vw, 16px)",
          fontWeight: 600,
          letterSpacing: "0.08em",
          lineHeight: 1.4,
        }}
      >
        {badge.title}
      </span>
    </div>
  );
}

// Fisher–Yates karıştırma
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const FLIP_MS = 2000; // tek kart dönme animasyon süresi (transition ile aynı)
const PAUSE_MS = 6000; // tüm kartlar döndükten sonra bekleme

export default function IrreGallery() {
  const [flipped, setFlipped] = useState<boolean[]>(() => TILES.map(() => false));

  // Orkestrasyon: her tur tüm kartları rastgele sırayla teker teker çevir,
  // hepsi döndükten sonra 6 sn bekle, sonra yeni rastgele turla tekrar çevir.
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    let cancelled = false;

    const flipOne = (idx: number) =>
      setFlipped((prev) => {
        const next = [...prev];
        next[idx] = !next[idx];
        return next;
      });

    const runRound = () => {
      if (cancelled) return;
      const order = shuffle(TILES.map((_, i) => i));
      let acc = 0;
      for (const idx of order) {
        acc += 150 + Math.random() * 350; // kartlar arası rastgele gecikme
        timers.push(setTimeout(() => flipOne(idx), acc));
      }
      // son kart döndü + animasyon bitti + 6 sn bekle → yeni tur
      timers.push(setTimeout(runRound, acc + FLIP_MS + PAUSE_MS));
    };

    runRound();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <section
      id="irre-gallery"
      style={{
        width: "100%",
        padding: "60px clamp(16px, 6vw, 96px)",
        // Transparent — the page-level gradient behind this group paints the
        // gutter, so the fade is continuous with the logo marquee and footer.
        background: "transparent",
      }}
    >
      <div
        className="irre-grid"
        style={{
          display: "grid",
          gap: 44,
          gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
          gridTemplateRows: "repeat(15, minmax(0, 1fr))",
          height: "min(150vh, 1400px)",
        }}
      >
        {TILES.map((tile, i) =>
          "badge" in tile && tile.badge ? (
            <BadgeTile key={tile.front} tile={tile} />
          ) : (
            <FlipTile key={tile.front} tile={tile} index={i} flipped={flipped[i]} />
          )
        )}
      </div>
    </section>
  );
}
