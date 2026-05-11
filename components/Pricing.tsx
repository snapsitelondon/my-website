"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import MagneticButton from "./MagneticButton";

const included = [
  "Full custom website — built for your trade",
  "Mobile-optimised, Google-friendly",
  "Contact form and click-to-call button",
  "Hosting, SSL certificate, domain management",
  "Unlimited small edits and updates",
  "Google Maps integration",
  "No contract — cancel any time",
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const cardRef = useRef(null);
  const cardInView = useInView(cardRef, { once: true, margin: "-80px" });

  return (
    <section id="pricing" className="max-w-7xl mx-auto px-6 py-24 md:py-36">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-20 text-center"
      >
        <p className="text-[11px] tracking-[0.22em] uppercase text-accent font-sans font-medium mb-4">
          Pricing
        </p>
        <h2 className="font-display text-[clamp(36px,5vw,64px)] tracking-tight leading-tight text-text mb-4">
          One price. No surprises.
        </h2>
        <p className="text-text-muted text-lg font-sans max-w-md mx-auto">
          Everything your business needs, for less than a round of drinks a week.
        </p>
      </motion.div>

      <div className="flex justify-center">
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 40 }}
          animate={cardInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-lg bg-bg-2 border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Subtle glow */}
          <div
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(217,83,30,0.08) 0%, transparent 70%)",
            }}
          />

          {/* Setup fee callout */}
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-xs tracking-wider uppercase font-sans text-text-muted">
              No setup fee
            </span>
          </div>

          {/* Price */}
          <div className="mb-10">
            <div className="flex items-start gap-1 mb-2">
              <span className="font-display text-2xl text-text-muted mt-3">£</span>
              <span className="font-display text-[80px] md:text-[96px] leading-none tracking-tighter text-text">
                29
              </span>
              <span className="font-sans text-text-muted self-end mb-3 ml-1">
                /month
              </span>
            </div>
            <p className="text-text-muted text-sm font-sans">
              No contract. Cancel any time.
            </p>
          </div>

          {/* Features */}
          <ul className="space-y-4 mb-10">
            {included.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check
                  className="text-accent mt-0.5 flex-shrink-0"
                  size={15}
                  strokeWidth={2.5}
                />
                <span className="text-text-muted text-sm font-sans leading-snug">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <MagneticButton>
            <a
              href="mailto:hello@snapsite.co.uk"
              className="group flex items-center justify-center gap-3 w-full py-4 bg-accent text-white font-sans font-medium text-sm tracking-wide rounded-2xl hover:bg-accent/90 transition-all duration-300"
            >
              Get your free site today
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </MagneticButton>

          <p className="text-center text-text-subtle text-xs font-sans mt-4">
            Your site goes live within 48 hours
          </p>
        </motion.div>
      </div>
    </section>
  );
}
