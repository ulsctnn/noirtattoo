"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Mozaik düzen — referans collage'a göre 12 sütun × 19 satır grid.
// Her kare bir 3B dikdörtgenler prizması: ön (front) + arka (back) yüz = 18 foto,
// arada 4 yan duvar (kalınlık) → dönerken kübik/prizma gibi görünür.
// axis: dönme ekseni ("x" | "y"), dir: yön (+1 / -1).
const DEPTH = 42; // prizma kalınlığı (px)

// 12 sütun × 11 satır mozaik. Badge'ler: sağ-üst=10 years (1),
// sol-orta=guest (2), sağ-alt=high hygiene (3). Alt 3 kart kaldırıldı.
const TILES = [
  // Üst sıra — 3 kare (sol geniş, sağ-üst = badge 1)
  { front: "/images/projeler/IMG_2035.JPG.jpeg", back: "/images/projeler/IMG_2029.JPG.jpeg", col: "1 / 6", row: "1 / 4", axis: "y", dir: 1 },
  { front: "/images/projeler/IMG_7966.JPG.jpeg", back: "/images/projeler/IMG_0066.JPG.jpeg", col: "6 / 9", row: "1 / 4", axis: "x", dir: -1 },
  { front: "/images/projeler/IMG_5166.JPG.jpeg", back: "/images/projeler/IMG_0069.JPG.jpeg", col: "9 / 13", row: "1 / 4", axis: "y", dir: -1, badge: "experience" },
  // 2. bant — sol dar (badge 2) + merkez dikey + sağ büyük
  { front: "/images/projeler/IMG_6752.JPG.jpeg", back: "/images/projeler/IMG_0594.JPG.jpeg", col: "1 / 4", row: "4 / 7", axis: "x", dir: 1, badge: "guest" },
  { front: "/images/projeler/IMG_4744.JPG.jpeg", back: "/images/projeler/IMG_0595.JPG.jpeg", col: "4 / 8", row: "4 / 9", axis: "y", dir: 1 },
  { front: "/images/projeler/IMG_0031.JPG.jpeg", back: "/images/projeler/IMG_0891.JPG.jpeg", col: "8 / 13", row: "4 / 9", axis: "y", dir: -1 },
  // sol alt uzun dikey
  { front: "/images/projeler/IMG_0060.JPG.jpeg", back: "/images/projeler/IMG_1958.JPG.jpeg", col: "1 / 4", row: "7 / 12", axis: "x", dir: -1 },
  // orta-alt geniş + sağ-alt = badge 3
  { front: "/images/projeler/IMG_8193.JPG.jpeg", back: "/images/projeler/IMG_3370.JPG.jpeg", col: "4 / 9", row: "9 / 12", axis: "y", dir: 1 },
  { front: "/images/projeler/IMG_1959.JPG.jpeg", back: "/images/projeler/IMG_1961.JPG.jpeg", col: "9 / 13", row: "9 / 12", axis: "x", dir: 1, badge: "hygiene" },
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
  // İsteğe bağlı per-yüz ince ayar (kaydırma/zoom) — kodla ayarlanır.
  const frontStyle = (tile as { frontStyle?: React.CSSProperties }).frontStyle;
  const backStyle = (tile as { backStyle?: React.CSSProperties }).backStyle;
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
            style={{ objectFit: "cover", ...frontStyle }}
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
                style={{ objectFit: "cover", ...backStyle }}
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

// Badge slotları — foto yok, yazı + logo direkt koyu background üstünde durur.
const BADGES = {
  experience: { title: "10+ YEARS OF\nEXPERIENCE", icon: "medal" },
  guest: { title: "GUEST ARTIST\nACROSS EUROPE", icon: "globe" },
  hygiene: { title: "HIGH HYGIENE\nSTANDARDS", icon: "shield" },
} as const;

// Lucide-stil temiz ikonlar (viewBox 24, stroke).
function BadgeIcon({ icon }: { icon: "medal" | "globe" | "shield" }) {
  const common = {
    width: 72,
    height: 72,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#f4f1ec",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (icon === "globe") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    );
  }
  if (icon === "shield") {
    return (
      <svg {...common}>
        <path d="M12 2 4 5v6c0 5 3.4 8.5 8 11 4.6-2.5 8-6 8-11V5l-8-3z" />
        <path d="m8.5 12 2.5 2.5 4.5-5" />
      </svg>
    );
  }
  // medal — başarı/deneyim madalyası
  return (
    <svg {...common}>
      <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
      <path d="M11 12 5.12 2.2" />
      <path d="m13 12 5.88-9.8" />
      <path d="M8 7h8" />
      <circle cx="12" cy="17" r="5" />
      <path d="M12 18v-2h-.5" />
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
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: 12,
        textAlign: "center",
        color: "#f4f1ec",
        filter: "drop-shadow(0 2px 10px rgba(0,0,0,0.7))",
        transform: hovered ? "scale(1.06)" : "scale(1)",
        transition: "transform 0.4s ease",
      }}
    >
      <BadgeIcon icon={badge.icon} />
      <span
        style={{
          whiteSpace: "pre-line",
          fontSize: "clamp(13px, 1.15vw, 17px)",
          fontWeight: 600,
          letterSpacing: "0.12em",
          lineHeight: 1.5,
          textShadow: "0 2px 12px rgba(0,0,0,0.8)",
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
          gridTemplateRows: "repeat(11, minmax(0, 1fr))",
          height: "min(115vh, 1040px)",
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
