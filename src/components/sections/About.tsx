"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "8+", label: "Years Experience" },
  { value: "1.2K", label: "Pieces Completed" },
  { value: "100%", label: "Custom Designs" },
  { value: "4", label: "Artists" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-36 px-8 md:px-16 border-t border-[#1e1e1e]">
      <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start" ref={ref}>
        {/* Left */}
        <div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs tracking-[0.4em] uppercase block mb-4"
            style={{ color: "var(--accent)" }}
          >
            The Studio
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95] mb-10"
            style={{ fontFamily: "var(--font-display)" }}
          >
            About<br />Noir
          </motion.h2>

          {/* Visual placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-[4/5] bg-[#111] overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: "repeating-linear-gradient(45deg, #c9a96e 0, #c9a96e 1px, transparent 0, transparent 50%)",
                backgroundSize: "12px 12px",
              }}
            />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-xs tracking-[0.2em] uppercase" style={{ color: "var(--accent)" }}>
                Studio Photo
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right */}
        <div className="flex flex-col justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="text-lg leading-relaxed mb-6" style={{ color: "#ccc" }}>
              Noir Tattoo is a private studio dedicated to the craft of fine line and dark art tattooing.
              Founded on the belief that every tattoo should be a wearable work of art.
            </p>
            <p className="text-base leading-relaxed" style={{ color: "#777" }}>
              We work exclusively by appointment, ensuring each client receives our full
              creative attention. No walk-ins. No compromises. Just precision and intention,
              every single time.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-px border border-[#1e1e1e]">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                className="p-6 border-[#1e1e1e]"
                style={{
                  borderRight: i % 2 === 0 ? "1px solid #1e1e1e" : undefined,
                  borderBottom: i < 2 ? "1px solid #1e1e1e" : undefined,
                }}
              >
                <p
                  className="text-4xl font-black mb-1"
                  style={{ fontFamily: "var(--font-display)", color: "var(--accent)" }}
                >
                  {s.value}
                </p>
                <p className="text-xs tracking-[0.15em] uppercase" style={{ color: "#666" }}>
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            href="#contact"
            className="group flex items-center gap-4 text-xs tracking-[0.3em] uppercase self-start"
          >
            <span
              className="w-10 h-px transition-all duration-500 group-hover:w-16"
              style={{ background: "var(--accent)" }}
            />
            Book a Consultation
          </motion.a>
        </div>
      </div>
    </section>
  );
}
