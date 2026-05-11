"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

const headline = "Beautiful websites for British tradespeople.";
const words = headline.split(" ");

export default function Hero() {
  return (
    <section className="grain relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(217,83,30,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Eyebrow */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-[11px] tracking-[0.22em] uppercase text-accent font-sans font-medium mb-10"
      >
        Free to build &nbsp;·&nbsp; £29/month &nbsp;·&nbsp; Live in 48 hours
      </motion.p>

      {/* Headline */}
      <h1 className="font-display text-[clamp(52px,8vw,96px)] leading-[1.02] tracking-tight max-w-5xl mb-8">
        {words.map((word, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, filter: "blur(14px)", y: 24 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.55 + i * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block mr-[0.22em]"
          >
            {word}
          </motion.span>
        ))}
      </h1>

      {/* Subhead */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.3 }}
        className="text-[clamp(16px,2vw,20px)] text-text-muted max-w-xl leading-relaxed mb-12 font-sans"
      >
        Your customers are searching Google right now.
        <br />
        Make sure they find you.
      </motion.p>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.5 }}
      >
        <MagneticButton>
          <a
            href="#pricing"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-accent text-white font-sans font-medium text-sm tracking-wide rounded-full hover:bg-accent/90 transition-all duration-300"
          >
            Get your free site
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </MagneticButton>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-gradient-to-b from-text-subtle to-transparent" />
      </motion.div>
    </section>
  );
}
