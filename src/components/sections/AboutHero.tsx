"use client";

import Image from "next/image";
import styles from "./aboutHero.module.css";

export default function AboutHero() {
  return (
    <section style={{ width: "100%", padding: "84px 8px 8px", background: "#ffffff" }}>
      <div className={`section-card ${styles.card}`}>
        {/* Base photo */}
        <Image
          src="/images/hakkimda.png"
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
