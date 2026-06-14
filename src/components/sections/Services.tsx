"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    number: "01",
    title: "Fine Line",
    desc: "Delicate, precise linework. Minimal shading, maximum impact. Designed to age gracefully.",
    tag: "From 2h",
  },
  {
    number: "02",
    title: "Dark Art",
    desc: "Bold blackwork, heavy shadows, and gothic imagery. Statement pieces that demand attention.",
    tag: "From 4h",
  },
  {
    number: "03",
    title: "Geometric",
    desc: "Sacred geometry, mandalas, and architectural precision. Math meets skin.",
    tag: "From 3h",
  },
  {
    number: "04",
    title: "Custom Design",
    desc: "Your vision, our craft. Full collaboration from concept sketch to finished piece.",
    tag: "Consultation",
  },
];

function ServiceCard({ s, i }: { s: (typeof services)[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="group border-b border-[#1e1e1e] py-8 md:py-10 flex flex-col md:flex-row md:items-start md:justify-between gap-4 hover:border-[#c9a96e] transition-colors duration-500 cursor-default"
    >
      <div className="flex items-start gap-8 flex-1">
        <span className="text-xs tracking-[0.2em] mt-1" style={{ color: "var(--accent)" }}>
          {s.number}
        </span>
        <div>
          <h3
            className="text-2xl md:text-3xl font-bold mb-3 group-hover:translate-x-2 transition-transform duration-500"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {s.title}
          </h3>
          <p className="text-sm leading-relaxed max-w-md" style={{ color: "#888" }}>
            {s.desc}
          </p>
        </div>
      </div>
      <span
        className="text-xs tracking-[0.2em] uppercase self-end md:self-start mt-2"
        style={{ color: "#555" }}
      >
        {s.tag}
      </span>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 md:py-36 px-8 md:px-16">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <span
          className="text-xs tracking-[0.4em] uppercase block mb-4"
          style={{ color: "var(--accent)" }}
        >
          What We Do
        </span>
        <h2
          className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Our<br />Services
        </h2>
      </motion.div>

      <div className="border-t border-[#1e1e1e]">
        {services.map((s, i) => (
          <ServiceCard key={s.number} s={s} i={i} />
        ))}
      </div>
    </section>
  );
}
