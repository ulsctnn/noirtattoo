"use client";

import Image from "next/image";
import styles from "./aboutHero.module.css";

export default function AboutHero() {
  return (
    <section style={{ width: "100%", padding: "84px 8px 8px", background: "#ffffff" }}>
      <div className={`section-card ${styles.card}`}>
        {/* Base photo */}
        <Image
          src="/hakkimda.png"
          alt="Hakkında"
          fill
          priority
          className={styles.baseImg}
        />

        {/* Torn-paper sticker cutout (man) — pops out on hover */}
        <div className={styles.sticker} aria-hidden>
          <div className={styles.stickerImg} />
          <div className={styles.stickerRim} />
          <div className={styles.stickerGlitch} />
        </div>

        {/* Neon fracture / crack lines */}
        <svg
          className={styles.cracks}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          {/* --- irregular fractures clustered AROUND the man silhouette --- */}
          {/* above head */}
          <polyline points="69,15 68,10 70,7" strokeWidth={1.7} />
          <polyline points="71,14 73,9 72,5" />
          <polyline points="68,13 64,12 61,14" />
          <polyline points="73,16 76,12 78,14" />
          {/* left head / jaw radiating into wall */}
          <polyline points="65,21 59,19 55,22 51,20" strokeWidth={1.7} />
          <polyline points="66,26 60,28 56,26" />
          <polyline points="64,24 58,23 54,25" />
          {/* left shoulder burst */}
          <polyline points="63,30 56,28 51,31 47,29" strokeWidth={1.8} />
          <polyline points="64,33 57,36 52,34 48,37" />
          <polyline points="63,28 57,25 52,27" />
          {/* left elbow burst */}
          <polyline points="61,38 53,40 48,38 44,41" strokeWidth={1.8} />
          <polyline points="62,42 54,44 49,42 45,45" />
          <polyline points="61,35 55,33 50,35" />
          {/* left waist / leg */}
          <polyline points="63,47 56,49 51,47 46,50" />
          <polyline points="64,60 57,62 52,60 47,63" strokeWidth={1.7} />
          <polyline points="64,75 57,77 52,75 48,78" />
          <polyline points="65,88 58,90 53,88" />
          {/* right head crack */}
          <polyline points="73,17 79,14 84,17 88,14" strokeWidth={1.7} />
          <polyline points="73,22 80,24 85,22" />
          {/* right shoulder burst */}
          <polyline points="78,30 85,28 90,31 94,29" strokeWidth={1.8} />
          <polyline points="77,33 84,35 89,33 93,36" />
          <polyline points="78,28 84,25 89,27" />
          {/* right arm */}
          <polyline points="79,40 86,42 91,40 95,43" strokeWidth={1.7} />
          <polyline points="78,44 86,46 92,44 96,47" />
          {/* right waist / leg */}
          <polyline points="77,50 84,52 90,50" />
          <polyline points="75,63 83,65 89,63 93,66" strokeWidth={1.7} />
          <polyline points="75,78 83,80 89,78 93,81" />
          <polyline points="74,90 82,92 88,90" />
          {/* bottom fractures */}
          <polyline points="70,96 69,99" />
          <polyline points="67,96 66,99" />
          <polyline points="72,95 73,99" />
          {/* tiny scattered fracture ticks */}
          <polyline points="58,33 56,31" />
          <polyline points="50,45 48,43" />
          <polyline points="90,55 92,53" />
          <polyline points="86,82 88,80" />
          <polyline points="60,90 58,92" />
          <polyline points="72,11 71,8" />
        </svg>

        {/* Left → right gradient */}
        <div className={styles.gradient} />

        {/* Text */}
        <div className={styles.contentGrid}>
          <div className={styles.textCol}>
            <h1 className={styles.name}>EREN CAN KAYA</h1>
            <p className={styles.role}>Dövme Sanatçısı</p>
          </div>
          <div />
          <div />
        </div>

        {/* Hover trigger — right region only */}
        <div className={styles.hotzone} />
      </div>
    </section>
  );
}
