"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen flex items-end overflow-hidden">
      {/* Background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #111 0%, #080808 50%, #0d0d0d 100%)",
          }}
        />
        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "128px",
          }}
        />
        {/* Gold accent line */}
        <div
          className="absolute top-0 right-[20%] w-px h-full opacity-20"
          style={{ background: "linear-gradient(to bottom, transparent, #c9a96e 40%, transparent)" }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 w-full px-8 md:px-16 pb-20 md:pb-28"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="inline-block text-xs tracking-[0.4em] uppercase mb-8"
          style={{ color: "var(--accent)" }}
        >
          Fine Line · Dark Art · Custom Ink
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(3.5rem,10vw,9rem)] font-black leading-[0.9] tracking-tight mb-8"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Wear the<br />
          <span style={{ color: "var(--accent)" }}>Dark</span><br />
          Art.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
        >
          <a
            href="#gallery"
            className="group flex items-center gap-3 text-xs tracking-[0.3em] uppercase"
            style={{ color: "var(--foreground)" }}
          >
            <span
              className="w-12 h-px transition-all duration-500 group-hover:w-20"
              style={{ background: "var(--accent)" }}
            />
            View Work
          </a>
          <a
            href="#contact"
            className="text-xs tracking-[0.3em] uppercase px-6 py-3 border hover:bg-[#c9a96e] hover:text-[#080808] hover:border-[#c9a96e] transition-all duration-300"
            style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
          >
            Book Session
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 right-8 md:right-16 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: "#666" }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-10"
          style={{ background: "linear-gradient(to bottom, #666, transparent)" }}
        />
      </motion.div>
    </section>
  );
}
