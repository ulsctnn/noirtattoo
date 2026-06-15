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
          {/* main fracture following the torn edge */}
          <polyline points="47,12 43,20 48,28 42,38 47,48 41,58 47,68 42,78 48,86" />
          {/* radiating cracks into the blurred area */}
          <polyline points="43,20 36,18 30,22" />
          <polyline points="42,38 33,40 27,37" />
          <polyline points="41,58 32,61 25,58 21,62" />
          <polyline points="42,78 34,82 28,80" />
          {/* small fractures around the sticker rim */}
          <polyline points="60,8 58,3" />
          <polyline points="78,8 80,3" />
          <polyline points="92,40 97,38" />
          <polyline points="93,72 98,74" />
          <polyline points="50,90 52,96" />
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
