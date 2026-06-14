"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const filters = ["All", "Fine Line", "Dark Art", "Geometric", "Custom"];

const works = [
  { id: 1, title: "Serpent", style: "Dark Art", size: "tall" },
  { id: 2, title: "Botanical", style: "Fine Line", size: "normal" },
  { id: 3, title: "Sacred Eye", style: "Geometric", size: "normal" },
  { id: 4, title: "Black Rose", style: "Dark Art", size: "tall" },
  { id: 5, title: "Moth", style: "Fine Line", size: "normal" },
  { id: 6, title: "Mandala", style: "Geometric", size: "normal" },
  { id: 7, title: "Skull", style: "Dark Art", size: "normal" },
  { id: 8, title: "Portrait", style: "Custom", size: "tall" },
  { id: 9, title: "Raven", style: "Dark Art", size: "normal" },
];

function WorkCard({ work, i }: { work: (typeof works)[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  const bg = `hsl(${(work.id * 37) % 360}, 4%, ${10 + (work.id % 4) * 3}%)`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden cursor-pointer ${work.size === "tall" ? "row-span-2" : ""}`}
      style={{ aspectRatio: work.size === "tall" ? "3/4" : "1/1" }}
    >
      <div className="absolute inset-0 transition-transform duration-700" style={{ background: bg, transform: hovered ? "scale(1.05)" : "scale(1)" }} />

      {/* Placeholder pattern */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <circle cx="30" cy="30" r="28" stroke="#c9a96e" strokeWidth="0.5" />
          <circle cx="30" cy="30" r="18" stroke="#c9a96e" strokeWidth="0.5" />
          <line x1="2" y1="30" x2="58" y2="30" stroke="#c9a96e" strokeWidth="0.5" />
          <line x1="30" y1="2" x2="30" y2="58" stroke="#c9a96e" strokeWidth="0.5" />
        </svg>
      </div>

      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 flex flex-col justify-end p-5"
        style={{ background: "linear-gradient(to top, rgba(8,8,8,0.9) 0%, transparent 60%)" }}
      >
        <p className="text-xs tracking-[0.2em] uppercase mb-1" style={{ color: "var(--accent)" }}>
          {work.style}
        </p>
        <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
          {work.title}
        </h3>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const [active, setActive] = useState("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const filtered = works.filter((w) => active === "All" || w.style === active);

  return (
    <section id="gallery" className="py-24 md:py-36 px-8 md:px-16">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12"
      >
        <div>
          <span
            className="text-xs tracking-[0.4em] uppercase block mb-4"
            style={{ color: "var(--accent)" }}
          >
            Portfolio
          </span>
          <h2
            className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Selected<br />Work
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className="text-xs tracking-[0.15em] uppercase px-4 py-2 border transition-all duration-300"
              style={{
                borderColor: active === f ? "var(--accent)" : "var(--border)",
                color: active === f ? "var(--accent)" : "#666",
                background: active === f ? "transparent" : "transparent",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[250px]">
        {filtered.map((w, i) => (
          <WorkCard key={w.id} work={w} i={i} />
        ))}
      </div>
    </section>
  );
}
