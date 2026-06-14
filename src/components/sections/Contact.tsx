"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 md:py-36 px-8 md:px-16 border-t border-[#1e1e1e]">
      <div className="grid md:grid-cols-2 gap-16 md:gap-24" ref={ref}>
        {/* Left */}
        <div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs tracking-[0.4em] uppercase block mb-4"
            style={{ color: "var(--accent)" }}
          >
            Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95] mb-10"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Book<br />Your Ink
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            <div>
              <p className="text-xs tracking-[0.2em] uppercase mb-1" style={{ color: "var(--accent)" }}>
                Location
              </p>
              <p style={{ color: "#888" }}>Istanbul, Turkey</p>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase mb-1" style={{ color: "var(--accent)" }}>
                Phone
              </p>
              <p style={{ color: "#888" }}>0 551 721 12 70</p>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase mb-1" style={{ color: "var(--accent)" }}>
                Email
              </p>
              <p style={{ color: "#888" }}>thevoidink@gmail.com</p>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase mb-1" style={{ color: "var(--accent)" }}>
                Hours
              </p>
              <p style={{ color: "#888" }}>Tue–Sat · 12:00 – 20:00</p>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase mb-1" style={{ color: "var(--accent)" }}>
                Instagram
              </p>
              <a href="https://www.instagram.com/inkthevoid.tattoo/" target="_blank" rel="noopener noreferrer" style={{ color: "#888" }}>@inkthevoid.tattoo</a>
            </div>
          </motion.div>
        </div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {sent ? (
            <div className="flex flex-col items-start justify-center h-full gap-4">
              <p className="text-3xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                Message Sent.
              </p>
              <p style={{ color: "#888" }}>We&apos;ll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {[
                { name: "name", label: "Your Name", type: "text" },
                { name: "email", label: "Email Address", type: "email" },
                { name: "style", label: "Tattoo Style", type: "text" },
              ].map((f) => (
                <div key={f.name} className="flex flex-col gap-2">
                  <label
                    htmlFor={f.name}
                    className="text-xs tracking-[0.2em] uppercase"
                    style={{ color: "var(--accent)" }}
                  >
                    {f.label}
                  </label>
                  <input
                    id={f.name}
                    type={f.type}
                    required
                    className="bg-transparent border-b border-[#2a2a2a] py-3 text-sm outline-none focus:border-[#c9a96e] transition-colors duration-300"
                    style={{ color: "var(--foreground)" }}
                  />
                </div>
              ))}

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-xs tracking-[0.2em] uppercase"
                  style={{ color: "var(--accent)" }}
                >
                  Tell Us More
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  className="bg-transparent border-b border-[#2a2a2a] py-3 text-sm outline-none focus:border-[#c9a96e] transition-colors duration-300 resize-none"
                  style={{ color: "var(--foreground)" }}
                />
              </div>

              <button
                type="submit"
                className="mt-4 w-full py-4 text-xs tracking-[0.3em] uppercase border border-[#c9a96e] text-[#c9a96e] hover:bg-[#c9a96e] hover:text-[#080808] transition-all duration-300"
              >
                Send Request
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
