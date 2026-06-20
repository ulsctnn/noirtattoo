"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { LiquidStarButton } from "@/components/ui/liquid-star-button";

// "Photography Mood" board: solda metin, sağda mozaik. Düz (prizmasız) flip
// kartları — iki yüz (ön/arka), yan duvar/derinlik yok. 6 sütun × 12 satır.
const TILES = [
  // Üst bant (row 1–6)
  { front: "/images/projeler/IMG_2035.JPG.jpeg", back: "/images/projeler/IMG_2029.JPG.jpeg", col: "1 / 3", row: "1 / 7", axis: "y", dir: 1 },   // 1 büyük sol
  { front: "/images/projeler/IMG_4744.JPG.jpeg", back: "/images/projeler/IMG_0595.JPG.jpeg", col: "3 / 4", row: "1 / 4", axis: "x", dir: -1 },  // 2 küçük
  { front: "/images/projeler/IMG_0031.JPG.jpeg", back: "/images/projeler/IMG_0891.JPG.jpeg", col: "4 / 5", row: "1 / 4", axis: "y", dir: -1 },  // 3 küçük
  { front: "/images/projeler/IMG_0060.JPG.jpeg", back: "/images/projeler/IMG_1958.JPG.jpeg", col: "3 / 5", row: "4 / 7", axis: "x", dir: 1 },   // 4 geniş alt
  { front: "/images/projeler/IMG_8193.JPG.jpeg", back: "/images/projeler/IMG_3370.JPG.jpeg", col: "5 / 7", row: "1 / 7", axis: "y", dir: -1 },  // 5 büyük sağ
  // Alt bant (row 7–12)
  { front: "/images/projeler/IMG_7966.JPG.jpeg", back: "/images/projeler/IMG_0066.JPG.jpeg", col: "1 / 4", row: "7 / 13", axis: "y", dir: 1 },  // 6 büyük sol
  { front: "/images/projeler/IMG_0606.JPG.jpeg", back: "/images/projeler/IMG_1957.JPG.jpeg", col: "4 / 5", row: "7 / 10", axis: "x", dir: -1 }, // 7 küçük
  { front: "/images/projeler/IMG_3878.JPG.jpeg", back: "/images/projeler/IMG_3879.JPG.jpeg", col: "4 / 5", row: "10 / 13", axis: "x", dir: 1 }, // 8 küçük
  { front: "/images/projeler/IMG_4226.JPG.jpeg", back: "/images/projeler/IMG_4490.JPG.jpeg", col: "5 / 7", row: "7 / 10", axis: "y", dir: 1 },  // 9 geniş sağ
  { front: "/images/projeler/IMG_3884.JPG.jpeg", back: "/images/projeler/IMG_3886.JPG.jpeg", col: "5 / 6", row: "10 / 13", axis: "x", dir: -1 },// 10 küçük
  { front: "/images/projeler/IMG_4567.JPG.jpeg", back: "/images/projeler/IMG_4776.JPG.jpeg", col: "6 / 7", row: "10 / 13", axis: "y", dir: 1 }, // 11 küçük
] as const;

type Tile = (typeof TILES)[number];

function FlipTile({ tile, index, flipped }: { tile: Tile; index: number; flipped: boolean }) {
  const { front, back, col, row, axis, dir } = tile;
  const frontStyle = (tile as { frontStyle?: React.CSSProperties }).frontStyle;
  const backStyle = (tile as { backStyle?: React.CSSProperties }).backStyle;
  const AX = axis.toUpperCase(); // "X" | "Y"
  const [hovered, setHovered] = useState(false);

  const rotate = `rotate${AX}(${flipped ? dir * 180 : 0}deg)`;

  const faceBase: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    borderRadius: 16,
    background: "#161616",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
  };

  return (
    <div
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
          transition: "transform 1.1s cubic-bezier(0.45, 0.05, 0.2, 1)",
          willChange: "transform",
        }}
      >
        {/* Ön yüz */}
        <div style={faceBase}>
          <Image
            src={front}
            alt={`Noir tattoo ${index + 1} ön`}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            style={{ objectFit: "cover", ...frontStyle }}
          />
        </div>
        {/* Arka yüz */}
        <div style={{ ...faceBase, transform: `rotate${AX}(180deg)` }}>
          <Image
            src={back}
            alt={`Noir tattoo ${index + 1} arka`}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            style={{ objectFit: "cover", ...backStyle }}
          />
        </div>
      </div>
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

const FLIP_MS = 1100; // tek kart dönme süresi (transition ile aynı)
const PAUSE_MS = 6000; // tüm kartlar döndükten sonra bekleme

export default function IrreGallery() {
  const [flipped, setFlipped] = useState<boolean[]>(() => TILES.map(() => false));

  // Her tur tüm kartları rastgele sırayla teker teker çevir, hepsi döndükten
  // sonra bekle, yeni rastgele turla tekrar.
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
        acc += 150 + Math.random() * 350;
        timers.push(setTimeout(() => flipOne(idx), acc));
      }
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
      style={{ width: "100%", padding: "60px 8px", background: "transparent" }}
    >
      <div
        className="mood-panel"
        style={{
          background: "#ffffff",
          borderRadius: "var(--section-radius)",
          padding: "clamp(28px, 4vw, 56px)",
          display: "flex",
          gap: "clamp(24px, 4vw, 64px)",
          alignItems: "stretch",
        }}
      >
        {/* Sol — metin sütunu */}
        <div
          className="mood-text"
          style={{
            flex: "0 0 26%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
          }}
        >
          <div>
            <p
              style={{
                margin: "0 0 20px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 12,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 600,
                color: "#9a9a9a",
              }}
            >
              <span
                aria-hidden
                style={{ width: 28, height: 2, background: "#ccff00", display: "inline-block" }}
              />
              Seçilmiş İşler
            </p>
            <h2
              style={{
                margin: 0,
                fontSize: "clamp(40px, 4vw, 64px)",
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
                color: "#111",
              }}
            >
              Dövme
              <br />
              <span style={{ color: "#cfcfcf", display: "inline-block", marginLeft: "1.15em" }}>
                Sanatı.
              </span>
            </h2>
          </div>

          <div
            style={{
              marginTop: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 60,
            }}
          >
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: "#555", maxWidth: "40ch" }}>
              Her dövme, fikrini dinleyip sana özel tasarlanır ve özenle tene
              işlenir. Minimalist çizgilerden detaylı gölgelendirmelere kadar her
              tarzda, estetik ve kalıcılığı önceleyerek çalışıyorum. Antalya'daki
              stüdyomda yüksek hijyen standartları, premium ekipman ve on yılı
              aşkın deneyimle güvenle bırakabileceğin bir süreç sunuyorum.
            </p>
            <LiquidStarButton href="/projects" dark duration={3} ringWidth={2} lightColor="#ccff00">
              TÜM PROJELER
            </LiquidStarButton>
          </div>
        </div>

        {/* Sağ — mozaik */}
        <div
          className="mood-grid"
          style={{
            flex: 1,
            display: "grid",
            gap: 14,
            gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
            gridTemplateRows: "repeat(12, minmax(0, 1fr))",
            aspectRatio: "8 / 5",
          }}
        >
          {TILES.map((tile, i) => (
            <FlipTile key={tile.front} tile={tile} index={i} flipped={flipped[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}
